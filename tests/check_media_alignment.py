"""Layout regression check: every side-by-side media group on every project and experience page
(.figure-pair, .ba) must sit in one row with equal boxes and captions on one line,
at desktop and phone widths, with no horizontal page scroll.

Usage (site must be running, e.g. via scripts/dev.ps1 or the docker one-liner):
    python tests/check_media_alignment.py [BASE_URL]      # default http://localhost:3010
Exit code 0 = all pass, 1 = at least one failure (each failure is printed).
"""
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

REPO = Path(__file__).resolve().parent.parent
WIDTHS = (1200, 390)   # desktop, phone
TOLERANCE_PX = 2       # sub-pixel rounding between equal grid cells

# Measures each group in the page: per cell, its media box and caption top.
MEASURE_JS = """() => {
  const box = el => { const r = el.getBoundingClientRect();
    return {top: r.top, width: r.width, height: r.height}; };
  return {
    overflow: document.documentElement.scrollWidth > innerWidth,
    groups: [...document.querySelectorAll('.figure-pair, .ba')].map(g => ({
      name: g.className,
      cells: [...g.children].filter(c => c.matches('figure')).map(c => ({
        media: box(c.querySelector(':scope > .figure__frame, :scope > .figure__stack, .ba__frame')),
        caption: c.querySelector(':scope > figcaption')?.getBoundingClientRect().top ?? null,
      })),
    })),
  };
}"""


def project_urls(base_url):
    """One URL per project, experience and publication entry, derived from the _projects,
    _experience and _publications collections (permalinks /<kind>/:name/)."""
    return [f"{base_url}/{kind}/{p.stem}/"
            for kind, folder in (("projects", "_projects"), ("experience", "_experience"),
                                 ("publications", "_publications"))
            for p in sorted((REPO / folder).glob("*.md"))]


def close(a, b):
    return a is not None and b is not None and abs(a - b) <= TOLERANCE_PX


def group_errors(group):
    """Problems in one group: cells must share top, width, height and caption line."""
    cells = group["cells"]
    if len(cells) < 2:
        return [f"{group['name']}: expected 2+ figures, found {len(cells)}"]
    first = cells[0]
    errors = []
    for i, cell in enumerate(cells[1:], start=2):
        for key in ("top", "width", "height"):
            if not close(cell["media"][key], first["media"][key]):
                errors.append(f"{group['name']}: cell {i} {key} {cell['media'][key]:.0f} != {first['media'][key]:.0f}")
        if (cell["caption"] is None) != (first["caption"] is None) or (
            cell["caption"] is not None and not close(cell["caption"], first["caption"])
        ):
            errors.append(f"{group['name']}: cell {i} caption not on the same line as cell 1")
    return errors


def measure_page(page, url, width):
    """Load one page at one width and return its measurements (raises if the page fails to load)."""
    page.set_viewport_size({"width": width, "height": 900})
    response = page.goto(url, wait_until="load")
    if response is None or not response.ok:
        raise RuntimeError(f"HTTP {response.status if response else 'no response'}")
    return page.evaluate(MEASURE_JS)


def layout_errors(result):
    """Layout problems in one page's measurements."""
    errors = ["page scrolls horizontally"] if result["overflow"] else []
    for group in result["groups"]:
        errors += group_errors(group)
    return errors


def page_errors(page, url, width):
    try:
        return layout_errors(measure_page(page, url, width))
    except RuntimeError as exc:
        return [str(exc)]


# Homepage popups (publications, experience): open each <dialog> and measure the
# media groups inside it, plus horizontal overflow of the popup itself.
MODAL_JS = """async (id) => {
  const d = document.getElementById(id);
  d.showModal();
  await new Promise(r => setTimeout(r, 300));
  const box = el => { const r = el.getBoundingClientRect();
    return {top: r.top, width: r.width, height: r.height}; };
  const out = {
    overflow: d.scrollWidth > d.clientWidth + 2,
    groups: [...d.querySelectorAll('.figure-pair, .ba')].map(g => ({
      name: id + ' ' + g.className,
      cells: [...g.children].filter(c => c.matches('figure')).map(c => ({
        media: box(c.querySelector(':scope > .figure__frame, :scope > .figure__stack, .ba__frame')),
        caption: c.querySelector(':scope > figcaption')?.getBoundingClientRect().top ?? null,
      })),
    })),
  };
  d.close();
  return out;
}"""


def modal_errors(page, base_url, width):
    """Open every homepage popup at one width; return its layout problems."""
    page.set_viewport_size({"width": width, "height": 900})
    response = page.goto(f"{base_url}/", wait_until="load")
    if response is None or not response.ok:
        return [f"homepage HTTP {response.status if response else 'no response'}"]
    errors = []
    for dialog_id in page.eval_on_selector_all("dialog.project-modal[id]", "ds => ds.map(d => d.id)"):
        result = page.evaluate(MODAL_JS, dialog_id)
        errors += [f"{dialog_id}: {e}" for e in layout_errors(result)]
    return errors


def main():
    base_url = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3010").rstrip("/")
    failures = 0
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        page = browser.new_page()
        for url in project_urls(base_url):
            for width in WIDTHS:
                for error in page_errors(page, url, width):
                    print(f"FAIL {width}px {url}: {error}")
                    failures += 1
        for width in WIDTHS:
            for error in modal_errors(page, base_url, width):
                print(f"FAIL {width}px popup {error}")
                failures += 1
        browser.close()
    print(f"{failures} failure(s)" if failures else "PASS: all media groups aligned")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
