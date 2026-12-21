# orionrobots.github.io

Orionrobots website source

CC BY SA 3.0 - <http://creativecommons.org/licenses/by-sa/3.0/>
Creative Commons By Attribution Share-Alike v3.0

## Creating a new blog post

The canonical way to scaffold a new dated blog post is with the helper script:

```bash
.github/scripts/new_post.sh "Your Post Title"
```

This will:

- Slugify the title and today's date into a filename
- Create the folder `content/YYYY/MM/` if it doesn't exist
- Write a markdown file with frontmatter (title, date, thumbnail placeholder)
- Open the new file in VS Code

To use a specific date instead of today:

```bash
.github/scripts/new_post.sh --date 2026-06-01 "Your Post Title"
```

See [.github/scripts/README.md](.github/scripts/README.md) for further script details.

## Project tooling strategy

This project takes a docker compose first strategy. This is to ensure that the environment things are built in is consistent, and the commands used to build, test and verify in are consistent docker compose variations too.

Some of the tooling is in python, but the majority is in JS with Node. Since the front end is mostly JS, tooling should aim to be written with this.

## Preparing to contribute

This project uses the following tools for development:

- Docker compose to run the development environment
- pre-commit to run checks before committing changes
    - You will need to install pre-commit on your local machine with pip/pipx in a python environment.

You should create a named branch for your changes, before committing, as using PR's to contribute is preferred.

```bash
git checkout -b my-feature-branch
```

### Recommended: Using Docker Compose

Build the dist and serve:
```bash
docker compose up --build --remove-orphans
```

Get a bash prompt in the serve container:
```bash
docker compose run shell
```

**Note:** `node_modules` are managed inside the container. You do not need to run `npm install` on your host.

### Running locally

You may need to determine dependencies - the docker method is preferred. Direct `npm` usage on the host is discouraged to avoid version mismatches.

## Running Tests

This project uses BDD (Behavior-Driven Development) tests with Gherkin syntax powered by Cucumber.js.
See [tests/README.md](tests/README.md) for details on running the BDD integration tests.

## Project structure

Note - the goal is to arrive at a better structure, that is a work in progress.

- .github/ -> github workflows, linter configurations, utility scripts (including desk ones - not ideal)
- _data -> json file for eleventy data
- _drafts -> WIP posts, old content that should be completed, or pulled and should be on another blog. It has some utility scripts and tools that should not be here.
- _image_sources -> SVG files, high resolution images before processing, XMP or image process data files. Should not be uploaded to the site. Candidate for LFS.
- _includes -> liquid include files carried from jekyll into 11ty. They are still very much in use - templates, layouts, render components and utilities.
- _posts -> json data for the list of blog posts. Might be redundant, the state of that json file needs checking and moving/removal if it's not in use.
- admin -> netlify admin tools, intended for an easy way to add/edit posts without being directly in github. Not currently working, but has worked before.
- assets -> a mixutre of style assets (logos and tools), downloadable file assets, and images for posts or wiki pages. Ideally - it should only be the style assets with the other parts in galleries.
- content -> Currently all blog posts, wiki and pages are here, with some exceptions. Eventaully, all site rendered markdown and images should be in this structure and not the root folder.
- error_pages -> Landing pages for 404's and similar
- galleries -> Where pictures to be served on the site, and files for downloads should be. Should be under the content folder.
- navigation and indexes -> archive, rss feeds, sitemap pages. Should also be under content. Has site build js which should be in the src folder?
- products -> content for the old shop. Still in some wiki page references, and device specifications - which should go to the wiki. Anything relating to price, shipping should be removed. This folder should be removed.
- src -> Eleventy etensions in JS, scss style stuff. All used in site generation
- / - config scripts for eleventy, tools, linters, readmes. Dockerfiles for serving, some utility tools. It has the main content index and favicon, which should not be there.

## Posts with their own folder

For a post with images, use `content/yyyy/mm/dd-name/dd-name.md`, with a front matter `date` matching the folder.
`htaccess` then redirects `/yyyy/mm/dd-name/` to the post (`/yyyy/mm/dd/dd-name.html`).
The site smoke test fails for a post folder with no redirect.

Old wiki short names (`/wiki/rcx.html`, `/wiki/ir.html`, `/wiki/usb.html`) are redirected to their renamed pages in `htaccess`, covered by `tests/staging/features/wiki-redirect.feature`.

Old Jekyll URLs that began with a post category (`/robot%20building/2022/12/18/...`, 7 categories, posts from 2022-05 to 2023-02) are redirected to `/yyyy/mm/dd/<slug>.html` in `htaccess` when the post exists, covered by `tests/staging/features/old-category-redirect.feature`.

Other legacy URLs still requested (old TikiWiki names, mistyped post dates, `.md`/`.htm` for `.html`, forum thread `.html`) are redirected near the end of `htaccess`, covered by `tests/staging/features/legacy-url-redirect.feature`. Give every redirect `L`: later rules rewrite the target and leave an empty `Location`.

Old `tiki-index.php?page=Name` URLs for existing wiki pages have one explicit rule each (tests: `tiki-page-redirect.feature`); add one when a new old-site page turns up in Search Console.

Doubled post paths (`/yyyy/mm/dd/yyyy/mm/dd/slug`, from old broken relative links), `/wiki/_posts/*.md` and a few renamed posts redirect to the real post (tests: `doubled-path-redirect.feature`).

## If you make changes to htaccess

For an experience closer to hosting, use docker compose:

```bash
docker compose up web
[+] Running 1/0
⠿ Container orionrobotsgithubio-web-1 Created       0.0s
Attaching to orionrobotsgithubio-web-1
orionrobotsgithubio-web-1  | ruby 3.1.1p18 (2022-02-18 revision 53f5fc4236) [x86_64-linux-musl]
```

## Staging Test Environment

The staging test environment uses Docker Compose to run the built site with Apache configuration that mirrors the hosting environment. This environment:

- Tests the site with Apache configuration that mirrors the hosting environment
- Validates that htaccess rules work correctly
- Ensures the site serves properly before deployment

### Running the Staging Environment

To run the staging environment locally using Docker Compose:

```bash
# Build the site first (a few minutes; `dist` alone only runs webpack)
docker compose up --build build

# Start the staging service (serves ./_site, mounted, with the staging Apache config)
docker compose up -d --build --wait staging
```

Then e.g. `curl -I localhost:8080/dojo/led`. Stop with `docker compose down`.

The staging service will be available at http://localhost:8080

The staging environment uses the `httpd_serve` Docker stage from the main Dockerfile (Apache + `.github/scripts/staging/default.conf`) with `_site/` mounted as the docroot, so local and CI/CD behave the same and the image does not change when the site does.

The staging tests run automatically in CI/CD workflows when changes are pushed to the master branch or in pull requests.
