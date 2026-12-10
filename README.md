# West Prairie Net

Static site built with [Eleventy](https://www.11ty.dev/) (11ty) and hosted on Cloudflare Pages.
You edit small source files; Eleventy stitches them into plain HTML in `_site/`; Cloudflare serves that.

## How it works

    src/                     <- everything you edit
      _data/
        site.json            site name, URL, phone, default description (used in every page's <head>)
        nav.json             menu links (add a page here to add it to the navbar)
        build.js             gives templates the current year for the footer
      _includes/
        base.njk             the page shell: <html>, head, nav, {{ content }}, footer, scripts
        head.njk             ALL the SEO tags (title, description, canonical, social, schema)
        nav.njk              navbar, built from nav.json, highlights the current page
        footer.njk           footer
      css/styles.css         Bootstrap theme (leave alone)
      css/custom.css         YOUR css tweaks (loads last, so it wins)
      js/scripts.js
      assets/                images
      index.njk about.njk blog.njk 404.njk    the pages (content only)
      sitemap.njk            generates /sitemap.xml automatically
    public/                  copied to the site root untouched
      robots.txt  _headers  favicon.ico
    eleventy.config.js       build settings
    package.json             dependencies and the build command

Each page is only its content plus a few lines of "front matter" at the top:

    ---
    layout: base.njk          # wrap it in base.njk
    title: About              # becomes "About | West Prairie Net"
    description: One or two sentences, ~150 characters, unique per page.
    permalink: /about/        # the URL
    ---
    ...your HTML here...

`head.njk` turns that into the title, meta description, canonical URL, Open Graph tags,
and robots tag. You never copy a `<head>` again.

Optional front matter:
- `noindex: true`  adds a noindex tag AND removes the page from the sitemap
  (used on the 404 and on the blog while it is empty)

### Common jobs

Add a page:  create `src/services.njk` with front matter (copy `about.njk`), then add
`{ "text": "Services", "url": "/services/" }` to `src/_data/nav.json`. It is added to the
sitemap automatically.

Change the navbar, footer, or anything shared:  edit the file in `src/_includes/`.
Every page updates.

Change the phone number / site description / name:  `src/_data/site.json`
(the about page buttons still have the number typed in; search for `tel:` and `sms:`).

Add a social share image:  put a 1200x630 image in `src/assets/`, then set
`"ogImage": "/assets/your-image.png"` in `site.json`.

Your own CSS:  `src/css/custom.css`.

## Run it on your computer

Needs Node.js 18 or newer (https://nodejs.org).

    npm install       # once
    npm start         # live preview at http://localhost:8080, reloads as you save
    npm run build     # writes the finished site to _site/ (never edit _site)

## Deploy (Cloudflare Pages)

Settings for the Pages project (Settings > Builds):

    Build command:           npm run build
    Build output directory:  _site

The `.node-version` file tells Cloudflare which Node to use. After this, every push to `main`
publishes the live site, and every other branch gets its own preview URL.

Before launch, open `public/_headers` and replace `westprairienet` with your real Pages
project name (this keeps the *.pages.dev copy out of Google).

## Push to GitHub

See the steps in the chat message, or:

    git init -b main
    git add .
    git commit -m "Convert site to Eleventy"
    git remote add origin https://github.com/YOUR-USERNAME/westprairienet.git
    git push -u origin main

Day to day:

    git switch -c my-change      # work on a branch
    git add . && git commit -m "Describe the change"
    git push -u origin my-change # Cloudflare builds a preview URL
    # happy? merge the pull request on GitHub and the live site updates

## Known placeholders to replace

- `src/index.njk`: "SKU: BST-498" and the whole "Related products" section are leftovers from the
  Bootstrap shop template; the "Personal Website" card still uses a grey dummyimage.com image and
  a price that reads "$100.00 + $5.00 - $10.00/month"; "View Offer" buttons go nowhere.
- `src/about.njk`: the photo is a grey placeholder.
- The business is called "West Prairie Net" in the nav/footer and "Border City Sites" /
  "Border City Website" in the content. Pick one so search results and branding match.
