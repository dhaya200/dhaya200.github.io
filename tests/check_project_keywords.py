"""Enforce the Projects filter contract (no site needed, reads source files).

Every _projects/*.md must declare exactly ONE scalar `keyword:` whose value is an
`id` in _data/project_keywords.yml, and every listed keyword must be used.
Exit 1 lists each failure.

Usage: python tests/check_project_keywords.py
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def read_front_matter(path):
    text = path.read_text(encoding="utf-8")
    match = re.match(r"^---\r?\n(.*?)\r?\n---", text, re.S)
    return match.group(1) if match else ""


def allowed_keyword_ids():
    data = (ROOT / "_data" / "project_keywords.yml").read_text(encoding="utf-8")
    return re.findall(r"^\s*-\s*id:\s*(\S+)\s*$", data, re.M)


def project_keyword_errors(path, allowed):
    lines = re.findall(r"^keyword:\s*(.*?)\s*$", read_front_matter(path), re.M)
    if len(lines) != 1:
        return None, f"{path.name}: expected exactly 1 `keyword:` line, found {len(lines)}"
    value = lines[0]
    if value not in allowed:
        return None, f"{path.name}: keyword {value!r} not in _data/project_keywords.yml {allowed}"
    return value, None


def main():
    allowed = allowed_keyword_ids()
    failures, used = [], set()
    for path in sorted((ROOT / "_projects").glob("*.md")):
        value, error = project_keyword_errors(path, allowed)
        if error:
            failures.append(error)
        else:
            used.add(value)
    failures += [f"keyword {k!r} has no projects" for k in allowed if k not in used]
    for failure in failures:
        print("FAIL", failure)
    print(f"{'FAILED' if failures else 'OK'}: keywords {allowed}")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
