# The Human Polity — website

A responsive editorial website for The Human Polity, built with Jekyll and hosted on GitHub Pages. The site includes an editorial homepage, searchable and filterable publication archive, article layouts, research-area pages and a no-code content editor configuration.

## Publishing without writing code

The site is configured for **Pages CMS** (https://pagescms.org), a GitHub-connected editor. Once this version is in the GitHub repository:

1. Open https://app.pagescms.org and choose **Sign in with GitHub**.
2. Install/authorise the Pages CMS GitHub App for the account that owns `the-human-polity`.
3. Open the `the-human-polity` repository.
4. Pages CMS reads `.pages.yml` and displays **Publications** and **Authors and contributors** in its sidebar.
5. Choose **Publications → New publication**.
6. Fill in the title, author, date, publication type, research area and short summary. Write or paste the article into **Article content**. Add a cover image and references if needed.
7. Save. Pages CMS commits the publication to GitHub. GitHub Pages then rebuilds the website automatically.

You do not need to edit HTML, CSS or Markdown. The article editor includes a visual rich-text mode and a Source mode. Use the visual editor for ordinary writing; use Source only for advanced formatting.

### The six publication types

- Research Papers
- Policy Briefs
- Analytical Essays
- Commentary and Opinion
- Interviews and Conversations
- Reports

### Research areas

- Democracy
- Politics
- Governance
- Political Economy
- International Relations
- South Asian Politics

## Important before launch

- The three posts currently in `_posts` are **clearly labelled illustrative samples**. They demonstrate how different publication types will appear. Replace or remove them before treating the site as a live editorial archive.
- The public contact email and social media accounts have intentionally not been invented. Add them after they have been created and verified.
- The current GitHub Pages address is configured as `https://jivichalise.github.io/the-human-polity/` in `_config.yml`. Keep `url` and `baseurl` aligned with the actual hosting address. If a custom domain is connected later, update these two values and add the required `CNAME` file.
- The cover-image library is `assets/images`. Images uploaded in Pages CMS are saved there and referenced using `/assets/images/...` paths.

## Repository structure

- `index.html` — editorial homepage
- `publications/` — publication archive and filters
- `analysis/` — analysis and commentary archive
- `about/` — institutional profile and editorial principles
- `research/` — research areas
- `_posts/` — publications (each dated Markdown file is one publication)
- `_authors/` — contributor profiles
- `_layouts/` — shared page, article, category and author layouts
- `.pages.yml` — no-code Pages CMS configuration
- `styles.css` — visual design and responsive layout
- `script.js` — mobile navigation and publication filters
- `assets/` — logo, favicon and publication images

## Brand system

- Midnight navy: `#172D3D`
- Warm ivory: `#F5F2EB`
- Muted brass: `#B49A70`
- Slate: `#6D7D82`
- Display type: Libre Baskerville
- Interface type: DM Sans

## Technical notes

The website is designed for GitHub Pages' Jekyll build. It uses the supported `jekyll-feed` and `jekyll-seo-tag` plugins. All navigation and publication links use Jekyll's `relative_url` filter so they work under the repository subpath. Search and filters run locally in the browser and do not require a database or third-party search service.
