CHENGLIN PUA WEBSITE - QUICK GUIDE
Updated: 20 November 2026

EASY EDITING GUIDE (read this first)
All pages are plain, indented HTML with "<!-- SECTION: ... -->" comments. No build step.
- Change text: open the page's index.html, find the section comment, edit the words.
    Home = index.html | Research = research/index.html | Personal = personal/index.html
    Gallery = gallery/index.html | Articles = articles/index.html
- Change colours / fonts / roundness: top of assets/site.css, block "1. QUICK EDIT".
- Everything else in assets/site.css is grouped by page area (numbered headings, Ctrl+F).
- Add a photo to a Personal album: copy an existing <figure class="photo-card"> block in
  that album, change the file name/alt text, and put the picture in media/travel/.
- Add a new album: copy a whole <section class="album" id="..."> block, give it a new id,
  then add a matching link line in the "JUMP LINKS" row at the top of personal/index.html.
- Add an article: copy one <article class="article-card"> in articles/index.html.
- Add a research project: copy one <section class="project" ...> in research/index.html.
- Behaviour (menu, photo viewer, filters, back-to-top): assets/site.js, commented by number.
- Preview locally: python -m http.server 8000   then open http://localhost:8000/

PUBLISH + SEARCH (new)
- Put it online: read HOW_TO_PUBLISH.txt, or just double-click publish-to-github.bat
  (it shows what will change and only uploads after you type YES).
- After adding/changing photos, alt text or articles run:  python tools\update_seo.py
  It rebuilds sitemap.xml and the search data (JSON-LD) in each page, and lists any image
  that has no alt text. Alt text = what Google Images reads, so describe each photo.
- All 99 displayed images now have specific alt text (location + what is visible).
- Home research cards use one square size (diamond uses assets/previews/research/diamond_card.webp,
  a square crop of media/research/diamond_long.png; the original is untouched).

VISUAL REFRESH (Dec 2026)
- Frosted sticky header, pill nav, progress bar, back-to-top button, gradient headings.
- Phone-friendly: dropdown menu, swipeable filter/jump chips, full-screen photo viewer
  with previous/next + swipe, 2-column photo walls, no stuck hover effects.
- Photo grids are masonry columns: pictures stay whole at natural proportions, no gaps.
- Only YouTube video thumbnails are shown in a 16:9 box (hides their black bars).
- HTML was re-indented only (verified: same tags, attributes and text). Images, file names
  and sitemap are unchanged. Album jump links were added to the Personal page.

LATEST LAYOUT UPDATE
- Gallery and research figures show the entire image at its natural proportions.
- Removed image background panels, cropping and hover zoom.
- Personal photos have no visible captions; descriptive alt text remains.
- Personal albums: original lead image above description, smaller photos below.
- Removed More moments, Beijing and Everyday Places, and A closer look.
- Added clickable YouTube thumbnails for the four 3D atomic object videos.
- Original media files remain untouched.

WHAT CHANGED
- Cleaner navy/teal design, larger portrait, consistent spacing and mobile menu.
- All content and photos are now in real HTML, readable without JavaScript.
- Preserved 4 research projects, 6 articles, 13 travel albums and 4 video links.
- Preserved all 99 original image files and their existing names/paths.
- Image sitemap covers 96 displayed originals; all 99 files are retained.
- Added alt text, scientific captions, metadata and original-image links.
- Small WebP display previews speed up browsing. Originals remain unchanged.
- Removed unused Firebase initialization, CDN Tailwind and external fonts.
  No npm install, framework, database or build step is required.

PREVIEW / EDIT
Open index.html in your browser, or run from this folder:
  python -m http.server 8000
Then visit http://localhost:8000/
Edit text in the relevant index.html. Shared design: assets/site.css.
Mobile menu, gallery filters and image viewer: assets/site.js.
After adding images, update captions, dimensions and sitemap.xml as well.

PUBLISH THE CHANGES
These are LOCAL edits. The live GitHub website has not been updated by this task.
This supplied folder has no .git directory, so it cannot simply be git-pushed.
Upload the changed HTML files, assets folder, sitemap.xml, robots.txt,
.nojekyll, README.md, readme.txt and Agent.md into the existing repository:
  https://github.com/puachenglin/chenglinpua
Keep the current GitHub Pages publishing branch/folder configuration.
Keep media/ and the existing Google verification files in the repository.
Check the Pages deployment succeeds, then check the live site and sitemap.
Do not upload temporary work files or the recovery ZIP to the repository.

GOOGLE SEARCH: ONE-TIME STEPS AFTER PUBLICATION
1. Open https://search.google.com/search-console/
2. Select/add the URL-prefix property:
   https://puachenglin.github.io/chenglinpua/
   The existing verification token/files were preserved. Complete verification
   if your account is not already verified.
3. In Sitemaps, submit:
   https://puachenglin.github.io/chenglinpua/sitemap.xml
4. Use URL Inspection > Test live URL > Request indexing for the homepage,
   research/, personal/, gallery/ and articles/ pages.
5. Monitor Page indexing and Performance (including Image search).

Google chooses what to index; neither code nor a sitemap can guarantee that
every page, photograph or GitHub source file will appear. Crawling may take days
to weeks. Article summaries link to the original publishers; their full articles
remain on those publishers' sites.

The repository is already public. Its descriptive README and website-source link
help discovery. In GitHub About, set the website URL above and consider:
  Description: Chenglin Pua - electron microscopy, ptychography and materials
               science research, writing and photography.
  Topics: personal-website, electron-microscopy, ptychography, materials-science
The website cannot control Google's indexing of github.com or every source file.

IMPORTANT: Google reads robots.txt ONLY at the hostname root:
  https://puachenglin.github.io/robots.txt
The file inside /chenglinpua/ is not authoritative for crawler access. Submit
the sitemap directly as above. If you manage the separate hostname-root site,
ensure its robots.txt does not block /chenglinpua/ or /chenglinpua/media/.
gallery/viewer.html is a noindex utility page; the gallery, photographs and
original images are still discoverable. llms.txt is not a Google indexing switch.

CONTENT TO REVIEW
The existing 'Germany Frankfurt, Aachen' album has a Zhangjiajie description
and repeats the UK photographs. Retained the album; image alt text identifies
the UK photos. Replace its description/photos when you have the correct
material. No scientific claims, publication dates or awards were invented.

OFFICIAL GOOGLE REFERENCES
https://developers.google.com/search/docs/appearance/google-images
https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps
https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl
https://developers.google.com/crawling/docs/robots-txt/create-robots-txt
