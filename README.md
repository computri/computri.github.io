# Putri van der Linden — personal website

A Jekyll site for GitHub Pages. The design combines architectural geometry with a light museum-inspired palette. Navigation stays visible while scrolling. The homepage has four sections: introduction, research interests, publications and other interests. Content and navigation work without JavaScript; a small enhancement toggles the hero form study. No frontend build pipeline is required.

## Local preview

Use a current Ruby installation and the Bundler version specified in `Gemfile.lock` (2.5.16):

```sh
bundle install
bundle exec jekyll serve
```

Open http://localhost:4000. To build without serving, run `bundle exec jekyll build`. `_site/` is generated output; edit the source files instead.

## Editing

- `index.html`: introduction, contact links, research interests, publication listing and other interests.
- `_posts/`: publication metadata, automatically listed on the homepage. Each publication also has its own page.
- `_includes/geometry.html`: decorative SVG compositions from the supplied Museum Light reference; the wireframe mesh is pre-rendered.
- `style.scss`: palette, typography, responsive layouts and reduced-motion behavior.
- `_layouts/`: shared page structure and publication/update templates.

Typography uses Libre Caslon Display, Libre Baskerville and Victor Mono Italic via Google Fonts, with local system fallbacks. Victor Mono is the specified alternative to Chainprinter; no licensed Chainprinter font is included. The introduction retains the animated geometric form study. The Other interests section uses `images/personal_pic.jpeg`; the CV is available upon request.

The design follows the supplied `museum-light-refined.html` reference: serif hero, numbered section labels, grey publication band and illustrated research tiles. The reference’s studio controls, personal mark and preview shadow are omitted. Publication metadata remains in the source posts and their detail pages; optional `code` links are displayed when supplied. Deployment is separate and should only be performed on explicit request. Committing or pushing to a configured GitHub Pages branch may trigger publication.

The previous site was adapted from the personal-site templates credited to Alexander Timans, Dharmesh Tailor, Leonid Keselman and Jon Barron. See `LICENSE` for the retained license notice.
