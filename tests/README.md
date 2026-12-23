# BDD Tests

This directory contains BDD tests for validating article content and layout.

## Test Files

### `article-content.feature`
Contains BDD scenarios for testing article content and layout validation.

### `tab-gallery.feature`
Regression tests for the `{% tab_gallery %}` shortcode's client-side script, run against a real gallery page. Tagged `@gallery`: CI runs these as a separate `gallery_test` job, in parallel with the remaining scenarios (`not @gallery`).

## Running Tests

To run the BDD integration tests:
```bash
docker compose run test
```

To run a subset by tag:
```bash
docker compose run test npm run test:bdd -- --tags @gallery
```

### Against the live site

Features tagged `@live` only make HTTP requests, so they are safe to run against the live site. CI runs them there after each deploy (the `live_test` job), as well as on staging before it:
```bash
docker compose run --rm --env BASE_URL=https://orionrobots.co.uk test npm run test:bdd -- --tags @live
```

Tag a feature `@live` if it checks how the host resolves URLs, such as redirects. Leave the tag off if it needs a browser page or a faked `Host` header.

## Prerequisites

- Playwright browsers installed (handled automatically in Docker)
- Site built and served (see project README)
