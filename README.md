# Chenglin Pua — Materials Science & Electron Microscopy

[Visit the website](https://puachenglin.github.io/chenglinpua/) · [Research](https://puachenglin.github.io/chenglinpua/research/) · [Gallery](https://puachenglin.github.io/chenglinpua/gallery/) · [Articles](https://puachenglin.github.io/chenglinpua/articles/) · [Travel stories](https://puachenglin.github.io/chenglinpua/personal/)

The official personal website of Chenglin Pua (Pua Chenglin / Cheng Lin Pua), a Malaysian PhD candidate in Materials Science at Tsinghua University. Research interests include scanning transmission electron microscopy (STEM), multi-slice electron ptychography, atomic-resolution imaging, hydrogen, diamond, lunar samples and 2D materials.

The portfolio contains four research projects with papers and datasets, six articles on technology and society, thirteen travel albums, scientific images and three-dimensional atomic visualization videos.

## Research and profiles

- [Google Scholar](https://scholar.google.com/citations?user=OSv_Bm4AAAAJ&hl=en)
- [ResearchGate](https://www.researchgate.net/profile/Pua-Chenglin/)
- [GitHub](https://github.com/puachenglin)
- [YouTube / AtomiMuseum](https://www.youtube.com/@AtomiMuseum/)

## Running and maintaining

Buildless HTML, CSS and JavaScript, compatible with the existing GitHub Pages project URL. Open `index.html` directly, or run `python -m http.server 8000` and visit `http://localhost:8000/`. No npm dependencies or database are required.

Edit each page's HTML for content, `assets/site.css` for appearance, and `assets/site.js` for interactions. All essential content works without JavaScript. Original photographs and scientific images keep their paths in `media/`; smaller display previews are in `assets/previews/`. The sitemap includes 96 currently displayed original images; all 99 original files are preserved.

See [readme.txt](readme.txt) for publication and Google Search Console steps, and [Agent.md](Agent.md) for maintenance notes. Google indexing is not guaranteed. The repository README and source link help discovery, but this repository cannot control Google or GitHub's crawling rules.
- Visual refresh (Dec 2026): assets/site.css is ONE organised file (numbered sections, variables in '1. QUICK EDIT'); assets/site.js is numbered/commented. HTML files are indented with <!-- SECTION --> comments - keep that style when editing. Photo grids use CSS columns (masonry): whole images, natural ratios, no gaps. Only YouTube thumbnails use a 16:9 box. Phone support (dropdown menu, swipe chips, full-screen swipeable viewer) is part of the design: test at 390px. Personal page has album jump links; add one per new album.
- Search and publishing: every <img> needs specific alt text. After changing images/alt/articles run `python tools/update_seo.py` (rebuilds sitemap.xml + JSON-LD blocks id="image-data" / "articles-data"; do not hand-edit those). Publish with publish-to-github.bat (see HOW_TO_PUBLISH.txt); those helper files are not uploaded to the repo. Home research cards are square (diamond uses assets/previews/research/diamond_card.webp).
