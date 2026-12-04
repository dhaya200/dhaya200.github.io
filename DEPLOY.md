# Deploy & rename guide

This is a **user GitHub Pages site**, so it is served at the root
(`https://USERNAME.github.io/`) with **no path prefix**. Nothing in the content
hardcodes the username, so changing the name later is cheap.

## To change the site name / username
1. Rename this folder to `NEWNAME.github.io`.
2. In `_config.yml`, update the one line: `repository: "NEWNAME/NEWNAME.github.io"`.
   (That field only feeds the optional Google-Scholar stats feature, which is off.)
That's it — no content, links, or layout need to change.

## To publish (on a machine logged into the target GitHub account)
1. Create an **empty** repo named exactly `NEWNAME.github.io` on that account.
2. From this folder:
   ```
   git init
   git add -A
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/NEWNAME/NEWNAME.github.io.git
   git push -u origin main
   ```
3. In the repo's **Settings → Pages**, confirm the source is `main` branch.
   The site builds automatically and appears at `https://NEWNAME.github.io/`.

Current working name: **dhaya200** (`dhaya200` was available; `dhaya2005` was taken).

## Preview locally
- **Docker (no Ruby install needed):**
  ```
  docker run --rm -p 4000:4000 -v "$PWD:/srv/jekyll" jekyll/jekyll:4.2.2 \
    sh -c "bundle install && bundle exec jekyll serve --host 0.0.0.0"
  ```
  Then open http://localhost:4000
- **Native:** install Ruby + `bundle install`, then `bash run_server.sh`.

## Things to personalise
- Replace `images/profile.jpg` with a real photo (square, ~500×500).
- Enable LinkedIn/GitHub/Scholar icons in `_config.yml` once confirmed
  (see `EVIDENCE-CHECKLIST.md`, which is private and not published).

Template: [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io) by
RayeRen (MIT). Attribution retained in `LICENSE` and the page footer.
