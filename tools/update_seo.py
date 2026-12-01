#!/usr/bin/env python3
"""Keep the site's search-engine data in step with the HTML.  (No dependencies; Python 3.8+)

Run from anywhere:   python tools/update_seo.py

It READS the five pages and then rewrites:
  1. sitemap.xml            - every page + every image shown on it (Google image sitemap)
  2. an "image-data" JSON-LD block in each page head (ImageGallery with a name/description
     for each photo, taken from the img alt text)
  3. an "articles-data" JSON-LD block in articles/index.html (list of your articles)
It never touches the visible page content, image files or file names.

Run it after you add/remove photos, change alt text, or add an article, then upload.
"""
import json
import os
import re
import sys
from html import unescape
from xml.sax.saxutils import escape

SITE = 'https://puachenglin.github.io/chenglinpua/'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES = ['index.html', 'research/index.html', 'personal/index.html', 'gallery/index.html', 'articles/index.html']
PERSON_ID = SITE + '#chenglin-pua'
# Images on the home page that are not click-to-enlarge: (full-size original, small version shown, file name to find the alt text).
EXTRA_ORIGINALS = {'index.html': [
    ('media/travel/me.jpeg', 'media/travel/me.jpeg', 'me.jpeg'),
    ('media/research/solar_square.png', 'assets/previews/research/solar_square.png.webp', 'solar_square.png'),
    ('media/research/hea_h.png', 'assets/previews/research/hea_h.png.webp', 'hea_h.png'),
    ('media/research/diamond_long.png', 'assets/previews/research/diamond_card.webp', 'diamond_card.webp'),
]}


def attrs(tag):
    """Attributes of one tag as a dict; bare attributes such as data-lightbox get ''."""
    body = re.sub(r'^<\s*\w+', '', tag).rstrip('/>')
    return {m.group(1).lower(): unescape(m.group(2) or '') for m in re.finditer(r'([\w:-]+)(?:="([^"]*)")?', body)}


def page_url(page):
    return SITE + page.replace('index.html', '')


def resolve(page, ref):
    """Turn a link found in a page into a site-relative path like media/travel/x.jpg."""
    base = os.path.dirname(page)
    return os.path.normpath(os.path.join(base, ref)).replace('\\', '/')


def read(path):
    with open(os.path.join(ROOT, path), 'rb') as fh:
        raw = fh.read().decode('utf-8')
    return raw.replace('\r\n', '\n'), ('\r\n' if '\r\n' in raw else '\n')


def write(path, text, nl):
    with open(os.path.join(ROOT, path), 'wb') as fh:
        fh.write(text.replace('\n', nl).encode('utf-8'))


def collect_images(page, html):
    """Return [(original_path, thumb_path, alt)] for the page, de-duplicated by original."""
    found, seen = [], set()
    for m in re.finditer(r'(<a\b[^>]*>)\s*(<img\b[^>]*>)', html):
        a, img = attrs(m.group(1)), attrs(m.group(2))
        href = a.get('href', '')
        if 'data-lightbox' not in a:
            continue
        original = resolve(page, href)
        if not original.startswith('media/') or original in seen:
            continue
        seen.add(original)
        thumb = resolve(page, img['src']) if img.get('src') and not img['src'].startswith('http') else original
        found.append((original, thumb, img.get('alt', '').strip()))
    for original, thumb, key in EXTRA_ORIGINALS.get(page, []):
        if original not in seen:
            seen.add(original)
            alt = ''
            for im in re.finditer(r'<img\b[^>]*>', html):
                a = attrs(im.group(0))
                if key in a.get('src', ''):
                    alt = a.get('alt', '').strip()
                    break
            found.append((original, thumb, alt))
    return found


def build_sitemap(per_page):
    out = ['<?xml version="1.0" encoding="UTF-8"?>',
           '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">']
    for page in PAGES:
        out.append('  <url>')
        out.append('    <loc>%s</loc>' % escape(page_url(page)))
        for original, _thumb, _alt in per_page[page]:
            out.append('    <image:image><image:loc>%s</image:loc></image:image>' % escape(SITE + original))
        out.append('  </url>')
    out.append('</urlset>')
    return '\n'.join(out) + '\n'


def ld_block(script_id, data):
    body = json.dumps(data, indent=2, ensure_ascii=False)
    body = '\n'.join('    ' + line for line in body.split('\n'))
    return '  <script type="application/ld+json" id="%s">\n%s\n  </script>' % (script_id, body)


def put_block(html, script_id, block):
    pattern = re.compile(r'[ \t]*<script type="application/ld\+json" id="%s">.*?</script>' % re.escape(script_id), re.S)
    if pattern.search(html):
        return pattern.sub(lambda _m: block, html, count=1)
    return html.replace('</head>', block + '\n</head>', 1)


def image_gallery(page, html, images):
    title = unescape(re.search(r'<title>(.*?)</title>', html, re.S).group(1)).strip()
    media = []
    for original, thumb, alt in images:
        item = {'@type': 'ImageObject', 'contentUrl': SITE + original}
        if thumb != original:
            item['thumbnailUrl'] = SITE + thumb
        if alt:
            item['name'] = alt
            item['description'] = alt
        media.append(item)
    return {'@context': 'https://schema.org', '@type': 'ImageGallery', '@id': page_url(page) + '#images',
            'url': page_url(page), 'name': title, 'author': {'@id': PERSON_ID}, 'associatedMedia': media}


def articles_list(html):
    items = []
    for m in re.finditer(r'<article class="article-card">(.*?)</article>', html, re.S):
        block = m.group(1)
        publisher = re.search(r'<p class="eyebrow">(.*?)</p>', block, re.S)
        title = re.search(r'<h[23]>(.*?)</h[23]>', block, re.S)
        summary = re.search(r'<p>(.*?)</p>', block.split('</p>', 1)[1] if '</p>' in block else block, re.S)
        link = re.search(r'<a\b[^>]*href="(https?://[^"]+)"', block)
        if not (title and link):
            continue
        clean = lambda s: re.sub(r'\s+', ' ', unescape(re.sub(r'<[^>]+>', '', s))).strip()
        article = {'@type': 'Article', 'headline': clean(title.group(1)), 'url': unescape(link.group(1)),
                   'author': {'@id': PERSON_ID}}
        if summary:
            article['description'] = clean(summary.group(1))
        if publisher:
            article['publisher'] = {'@type': 'Organization', 'name': clean(publisher.group(1))}
        items.append(article)
    return {'@context': 'https://schema.org', '@type': 'ItemList', 'name': 'Articles by Chenglin Pua',
            'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'item': a} for i, a in enumerate(items)]}


def main():
    per_page, pages_html = {}, {}
    for page in PAGES:
        html, nl = read(page)
        pages_html[page] = (html, nl)
        per_page[page] = collect_images(page, html)

    missing = [o for imgs in per_page.values() for o, t, _ in imgs
               if not os.path.exists(os.path.join(ROOT, o)) or not os.path.exists(os.path.join(ROOT, t))]
    if missing:
        print('WARNING: files referenced but not found:', *missing, sep='\n  ')
    noalt = [(p, o) for p, imgs in per_page.items() for o, _t, a in imgs if not a]
    if noalt:
        print('NOTE: images without alt text (add some for Google Images):', *['%s: %s' % x for x in noalt], sep='\n  ')

    write('sitemap.xml', build_sitemap(per_page), '\r\n')
    total = sum(len(v) for v in per_page.values())
    print('sitemap.xml: %d pages, %d image entries' % (len(PAGES), total))

    for page in PAGES:
        html, nl = pages_html[page]
        imgs = [i for i in per_page[page] if i[2]]  # only images that have a description
        if imgs:
            html = put_block(html, 'image-data', ld_block('image-data', image_gallery(page, html, imgs)))
        if page == 'articles/index.html':
            data = articles_list(html)
            html = put_block(html, 'articles-data', ld_block('articles-data', data))
            print('articles/index.html: %d articles listed' % len(data['itemListElement']))
        write(page, html, nl)
        print('%-22s %2d images described' % (page, len(imgs)))


if __name__ == '__main__':
    sys.exit(main())
