# Spyridon Katsoudas – personal academic website

Live at **https://spyridonkatsoudas.github.io**

A static site (HTML, CSS and JavaScript, no build step) served by GitHub Pages.

## Updating the site

- **Text and sections:** edit `index.html`.
- **Publications and talks:** edit the `PUBS` list near the top of `script.js`. Each entry has a type (`journal`, `book`, `conf`, `talk`), date, title, authors, venue and an optional DOI link.
- **Figure galleries:** edit the `PROJECTS` list in `script.js`; images live in `assets/images` and animations in `assets/animations`.
- **CV:** replace `assets/CV_Spyridon_Katsoudas.pdf` with a new file of the same name.

Any change committed to the `main` branch goes live within a minute or two.

Fonts (STIX Two Text and Instrument Sans) are self-hosted under the SIL Open Font License; see `assets/fonts`.

## Research network and visual design

- The interactive network is generated automatically from `PUBS` in `script.js`. It includes journal articles, book chapters (including those marked accepted / in press), and conference presentations, with invited talks excluded.
- Graph edges indicate authorship of a specific research output. Author nodes are sized by their number of outputs in the selected view.
- The explicit `aliases` table in `network.js` normalises known abbreviated variants of the same co-author. Add aliases there if a future entry uses a different form. Different first initials are preserved.
- `enhancements.css` contains the visual refresh and network layout. No third-party graph library or external API is required.

## Profile badges

Profile links are maintained in the intro and contact sections of `index.html`. The Web of Science badge links to the confirmed personal ResearcherID RND-5041-2026.

Local vector brand marks in `assets/profiles/` are from [Simple Icons](https://github.com/simple-icons/simple-icons) (Google Scholar, ORCID, Scopus, Clarivate for Web of Science, ResearchGate and GitHub; recolored for identification) and [Font Awesome Free 6.7.2](https://fontawesome.com/license/free) (LinkedIn icon, CC BY 4.0, recolored). The logos are used solely to identify the relevant external services. Brand names and marks belong to their respective owners; use does not imply endorsement.


## Research updates

- `research-updates.js` generates dated news items from `PUBS` and also contains the manually maintained `CAREER` list (research stays, funding, positions and memberships). Undated accepted chapters remain in the publication list rather than being assigned a fictitious date.

## Design skills

The scientific editorial design is documented in `DESIGN.md` and `PRODUCT.md`. Three repository-scoped skills are available under `.agents/skills/`:

- [Hallmark](https://github.com/nutlope/hallmark): editorial composition, real material, and design gates.
- [Anatomy](https://github.com/wheresryan22/anatomy): precise, model-driven technical illustrations.
- [Impeccable](https://github.com/pbakaus/impeccable): typography, hierarchy, accessibility, and responsive verification.

Each contains a project-specific operative `SKILL.md`, the upstream entry for provenance, relevant upstream reference documents, a license, and a pinned source snapshot. These are local instruction editions, not a full installation of upstream packages or their optional scripts. To use the complete CLI suites, follow the upstream repositories' installation instructions in a local Codex environment. None of the third-party toolkits runs on GitHub Pages.

The illustrative vessel cutaway is driven by the existing analytical stream function in `script.js`. It includes playback speed, pause and manual cardiac-cycle phase inspection; the published figures are independent research results.
