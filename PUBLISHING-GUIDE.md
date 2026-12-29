# Publishing on The Human Polity — no coding required

THP is configured for Pages CMS, a visual editor that can save publications directly to the GitHub repository. You write articles in a form; you do not edit website code.

## First-time setup

1. Open [Pages CMS](https://app.pagescms.org).
2. Choose **Sign in with GitHub**.
3. Authorise the Pages CMS GitHub App for the GitHub account that owns `the-human-polity`.
4. Select the `the-human-polity` repository.
5. Pages CMS reads the `.pages.yml` file and shows the configured publication and author collections.

## Publish a new article

1. Open **Publications** and select **New publication**.
2. Enter the title, subtitle, author and publication date.
3. Select one of the six publication types and one or more research areas.
4. Write a short summary for the archive and homepage.
5. Add the article in **Article content**. Use the editor for paragraphs, headings, lists, links and quotations.
6. Add a cover image and image description if needed.
7. Add references and bibliography entries where relevant.
8. Leave **Feature on homepage** off unless this is the lead publication.
10. Save. Pages CMS commits the article to GitHub; GitHub Pages then rebuilds the website.

## Publication types

- Research Papers
- Policy Briefs
- Analytical Essays
- Commentary and Opinion
- Interviews and Conversations
- Reports

## Research areas

- Democracy
- Politics
- Governance
- Political Economy
- International Relations
- South Asian Politics

## Before public launch

The publication archive is currently empty. Only add work that has completed the appropriate research, fact-checking and editorial review. The email address and social media links are intentionally omitted until official accounts are created.


## Visual image policy

Every editorial photograph must be relevant to the specific story and have a traceable source. Do not reuse a cover photograph in the article body merely to fill space. Use original, commissioned, licensed, public-domain or permission-cleared material only; a photograph being visible online does not make it free to reuse.

For each informative cover image, provide:
- **Alt text:** concise, factual description of what is visibly present and why the scene matters. Avoid “image of”, generic descriptions and repeating the headline. Use empty alt text only for genuinely decorative images.
- **Caption:** identify the people, place, event or context when reliably known. Do not infer identities or facts from the photograph.
- **Credit:** name the photographer, agency or rights holder exactly as stated by the source.
- **Source/licence:** retain a direct source or licence URL and record the applicable licence or written permission. If the credit, source or reuse permission cannot be verified, do not publish the image.

For images inside article content, use a semantic figure and caption. Keep the credit and source in the caption, for example:

```html
<figure>
  <img src="/assets/images/example.jpg"
       alt="A factual description of the scene and relevant context">
  <figcaption>
    A concise caption. Photograph: Photographer Name /
    Agency Name. Used under the verified licence or with permission.
    <a href="https://example.org/source" rel="noopener noreferrer">Source</a>
  </figcaption>
</figure>
```

The example URL and wording above are placeholders, not a real source or credit. Keep a copy of the source page or permission record with the publication's editorial files.

## Accessibility and mobile checklist

Before publication, check the page using a keyboard only (Tab, Shift+Tab, Enter, Space and Escape), confirm a visible focus indicator, test the skip link and mobile menu, and verify that search results announce the number of matches. Check the page at narrow mobile widths and browser zoom of 200%; headings, captions, references and links must remain readable without horizontal scrolling. Use meaningful heading order, descriptive link text, sufficient colour contrast, and alt text for informative images. Respect reduced-motion preferences. Automated checks are useful but do not replace a keyboard and screen-reader review.


## Author identities and bylines

Create each contributor under **Authors and contributors** before assigning them to an article. Give each profile a permanent **Author ID** using lowercase letters and hyphens (for example, `jane-smith`); never change it after publications are assigned. The article editor's **Author profile** field selects the central profile. Do not create duplicate author records for the same person.

Complete only the details that are accurate and appropriate:
- Portrait and factual portrait description.
- Professional position and institutional affiliation, where applicable.
- Short biography for compact bylines.
- Commentary biography for opinion and public-facing writing.
- Academic biography, research interests, qualifications and verified ORCID / Google Scholar links for research authors.

The article page automatically uses an academic author panel for Research Papers, Policy Briefs and Reports. Commentary, opinion and other editorial formats use a shorter public-facing author panel. The full profile page brings the contributor's information and THP publications together. Never invent a title, affiliation, degree, ORCID or institutional connection.

## APA 7 citations for research papers

For new research papers, add each source under **Research sources (APA 7)** in the publication editor. Enter a unique citation key (for example, `smith-2024`), select the source type, add the author name(s), title, publication details and date, and provide a DOI or URL where available.

In the article text, cite the source using `[@smith-2024]`. For multiple sources in one citation use `[@smith-2024; @jones-2022]`. Page locators are supported, for example `[@smith-2024, p. 24]`. The website uses the APA CSL style and citeproc-js to render in-text citations and the reference list. The citation engine, APA style and locale are stored in the THP repository. The reference list is generated from the same source records, reducing mismatches between citations and bibliography.

Important editorial checks:
- Citation keys must be unique and match exactly.
- Check every author name, publication date, title, DOI, page range and URL against the original source.
- Add every source cited in the text to the structured source list; remove unused sources.
- Review the rendered citations and bibliography before publication. The tool formats metadata; it cannot verify that a source exists, that a quotation is accurate, or that a claim is supported.
- APA rules have exceptions and source-specific details. The author and editor remain responsible for final APA 7 compliance.
- The citation processor, APA 7 style and English locale are stored with the THP website. Formatting does not depend on a third-party citation CDN. If the local files fail to load, the article displays a clear notice rather than silently presenting an incorrect reference list.

For Commentary and Opinion, use source links and concise attribution where appropriate. Apply formal APA 7 where the editorial or research method requires it; the system does not force a research-paper bibliography onto every article.
