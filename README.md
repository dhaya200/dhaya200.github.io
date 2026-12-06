# dhaya200.github.io

Personal academic homepage for **Dhayaanandan Saravanane** — B.Tech Mechatronics
(VIT Chennai), focused on power electronics for EV charging, embedded systems, and
robotics.

Live at **https://dhaya200.github.io/**. Built with Jekyll on the
[AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io) template.

## Run locally

No Ruby is required — preview via Docker (start Docker first):

```bash
docker run --rm -p 4000:4000 -v "$PWD:/srv/jekyll" jekyll/jekyll:4.2.2 \
  jekyll serve --host 0.0.0.0 --no-watch
```

Then open http://localhost:4000 . Edits don't auto-rebuild (`--no-watch` is
required on this image); re-run the container to see changes. See `CLAUDE.md` for
why the image/flags are pinned, and `DEPLOY.md` for deploy/rename steps.

## Layout

- `_pages/about.md` — the single-page content (About, News, Publications,
  Experience, Projects, Education, Skills, Honors).
- `_projects/*.md` — individual project detail pages (`/projects/<slug>/`).
- `_config.yml` — site + author config (links, SEO, collections).
- `_includes/`, `_layouts/`, `_sass/` — template, partials, and styles.
- `files/` — CV / downloadable assets. `images/` — figures and favicons.

## Credits

Based on [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io) by
RayeRen, which draws on
[minimal-mistakes](https://github.com/mmistakes/minimal-mistakes) and
[academicpages](https://github.com/academicpages/academicpages.github.io).
Distributed under the MIT License (see `LICENSE`).
