# THP author identity and APA 7 citation system

This guide explains the central author profile model, publication-specific bylines, and structured citation workflow. See [PUBLISHING-GUIDE.md](PUBLISHING-GUIDE.md) for the editor workflow.

## Author identity

Each contributor has one profile in `_authors/`. Publications select the profile using the Pages CMS **Author profile** reference field. Research Papers, Policy Briefs and Reports display an academic author panel; Commentary and Opinion and other editorial formats display a compact public-facing panel. The full profile page can contain a portrait, short biography, academic biography, public biography, interests, qualifications and verified external links.

## Citation workflow

New research papers use structured `citation_sources` records. Each source has a unique `id`, CSL source `type`, author names, title, publication details, date, DOI and/or URL. In-text markers use `[@citation-key]`; grouped citations use `[@key-one; @key-two]`; page locators use `[@key, p. 24]`. The site uses citeproc-js with the APA CSL style to generate author-date citations and the reference list.

The processor formats the metadata supplied by the author; it does not validate source existence, evidence quality, quotations, metadata accuracy or final compliance in unusual cases. Editors must review every research paper before publication. Formatting requires the public citeproc library and APA CSL style file to load in the reader's browser.
