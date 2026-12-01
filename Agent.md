# Future agent notes

- Static personal portfolio for Chenglin Pua, published at https://puachenglin.github.io/chenglinpua/.
- Keep existing page paths, media filenames and GitHub Pages hosting. Do not rename reconstruction output folders or use random-seed folder names.
- Content is directly in index.html and research/, personal/, gallery/, articles/index.html. Edit these HTML files directly; no generator/build/runtime dependencies are needed.
- Shared styles: assets/site.css. Progressive enhancements: assets/site.js. All content and image links must work without JavaScript.
- Original images in media/ must remain untouched. assets/previews/ contains smaller WebP display copies; original anchors and sitemap URLs point to media/. Preserve actual width descriptors in srcset.
- Preserve the Google verification token and files. Update sitemap.xml when pages/images change. Project-subdirectory robots.txt is not the hostname-root robots file.
- The legacy gallery/viewer.html accepts only same-origin media image URLs and is noindex. Preserve old viewer query links.
- Verify relative links under /chenglinpua/, mobile navigation, image dialogs, filters, no-JS content, JSON-LD and sitemap image coverage.
- Existing Germany travel album has mismatched description/UK photos; do not invent replacement content.
- Keep storage small: no node_modules, duplicate original photos, random folders or unnecessary output artifacts. Update readme.txt with a short explanation of changes.
- This provided folder was not a Git checkout at the time of the refresh. Do not assume local changes are deployed. Never claim Google indexing is guaranteed.

- Image layout preference: entire images, natural aspect ratios, no background panels or crop/zoom. Travel photos have no visible captions; retain useful alt text.
- Personal albums use the existing first image as one full-width lead above the description, then smaller uncropped photos below. Keep the removed More moments, Beijing and Everyday Places, and A closer look sections removed.
- 3D video cards use the existing YouTube video IDs and remote hqdefault.jpg thumbnails; do not download unnecessary copies.
- Visual refresh (Dec 2026): assets/site.css is ONE organised file (numbered sections, variables in '1. QUICK EDIT'); assets/site.js is numbered/commented. HTML files are indented with <!-- SECTION --> comments - keep that style when editing. Photo grids use CSS columns (masonry): whole images, natural ratios, no gaps. Only YouTube thumbnails use a 16:9 box. Phone support (dropdown menu, swipe chips, full-screen swipeable viewer) is part of the design: test at 390px. Personal page has album jump links; add one per new album.
- Search and publishing: every <img> needs specific alt text. After changing images/alt/articles run `python tools/update_seo.py` (rebuilds sitemap.xml + JSON-LD blocks id="image-data" / "articles-data"; do not hand-edit those). Publish with publish-to-github.bat (see HOW_TO_PUBLISH.txt); those helper files are not uploaded to the repo. Home research cards are square (diamond uses assets/previews/research/diamond_card.webp).
