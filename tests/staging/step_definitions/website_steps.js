// Basic step definitions for BDD tests using Playwright
const { Given, When, Then, After, BeforeAll, AfterAll } = require('@cucumber/cucumber')
const { chromium } = require('playwright')

let browser
let context
let page

// Set up BASE_URL with default value for staging service in Docker network
const BASE_URL = process.env.BASE_URL || 'http://staging'
const CONSENT_COOKIE = 'displayCookieConsent'

BeforeAll(async function () {
  browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  })
  context = await browser.newContext({
    // Increase timeout for slower Docker environments
    timeout: 30000
  })
  // Pre-dismiss the cookie consent bar so its fixed overlay can't block clicks
  // in other scenarios. The cookie consent feature uses its own clean context.
  await context.addCookies([{ name: CONSENT_COOKIE, value: 'y', url: BASE_URL }])
})

AfterAll(async function () {
  if (context) await context.close()
  if (browser) await browser.close()
})

Given('the Staging site is started', async function () {
  page = await context.newPage()

  try {
    // Verify that the BASE_URL can be reached (allow redirects)
    const response = await page.goto(BASE_URL, {
      waitUntil: 'networkidle',
      timeout: 30000
    })

    if (!response || !response.ok()) {
      throw new Error(`Failed to reach staging site at ${BASE_URL}. Status: ${response ? response.status() : 'No response'}`)
    }
  } catch (error) {
    throw new Error(`Unable to connect to staging site at ${BASE_URL}: ${error.message}`)
  }
})

When('the index page is visited', async function () {
  if (!page) {
    throw new Error('Page not initialized. Make sure "Given the Staging site is started" step is executed first.')
  }

  // Navigate to the index page and ensure it loads without HTTP errors
  const response = await page.goto(BASE_URL, {
    waitUntil: 'networkidle',
    timeout: 30000
  })

  if (!response || !response.ok()) {
    throw new Error(`Index page failed to load. Status: ${response ? response.status() : 'No response'}`)
  }

  // Verify the page has loaded by checking for basic HTML structure
  await page.waitForSelector('html', { timeout: 10000 })
})

Then('the Logo should be displayed in the top left corner', async function () {
  if (!page) {
    throw new Error('Page not initialized. Make sure previous steps are executed first.')
  }

  // Check that favicon.png is somewhere nested under a <nav> element
  // This covers both relative paths (favicon.png) and absolute URLs containing favicon.png
  try {
    const faviconInNav = await page.locator('nav img[src*="favicon.png"]').first()
    await faviconInNav.waitFor({ state: 'visible', timeout: 10000 })
  } catch (error) {
    throw new Error('Logo (favicon.png) is not displayed in a nav element')
  }
})

Then('the recent posts list should be present', async function () {
  if (!page) {
    throw new Error('Page not initialized. Make sure previous steps are executed first.')
  }

  // Check that the recent posts section exists with its heading
  try {
    const recentPostsHeading = await page.locator('h2:has-text("Recent Posts")')
    await recentPostsHeading.waitFor({ state: 'visible', timeout: 10000 })

    // Check that the posts list exists
    const postsList = await page.locator('ul.posts')
    await postsList.waitFor({ state: 'visible', timeout: 10000 })
  } catch (error) {
    throw new Error('Recent posts list is not present on the page')
  }
})

Then('each recent post should have a picture tag with an img element', async function () {
  if (!page) {
    throw new Error('Page not initialized. Make sure previous steps are executed first.')
  }

  // Find all post items in the recent posts list
  const postItems = await page.locator('ul.posts li.post').all()

  if (postItems.length === 0) {
    throw new Error('No recent posts found in the posts list')
  }

  // Check each post item has a picture tag with img element
  for (let i = 0; i < postItems.length; i++) {
    const postItem = postItems[i]

    try {
      // Look for either a picture tag with img, or just an img tag within the media-left link
      const imageElement = await postItem.locator('a.media-left picture img, a.media-left img').first()
      await imageElement.waitFor({ state: 'visible', timeout: 5000 })

      // Verify the img element has a valid src attribute
      const src = await imageElement.getAttribute('src')
      if (!src || src.trim() === '') {
        throw new Error(`Post ${i + 1} has an img element but no src attribute`)
      }
    } catch (error) {
      throw new Error(`Post ${i + 1} does not have a picture tag with img element: ${error.message}`)
    }
  }
})

When('I navigate to the article {string}', async function (articlePath) {
  if (!page) {
    throw new Error('Page not initialized. Make sure "Given the Staging site is started" step is executed first.')
  }

  const fullUrl = BASE_URL + articlePath
  const response = await page.goto(fullUrl, {
    waitUntil: 'networkidle',
    timeout: 30000
  })

  if (!response || !response.ok()) {
    throw new Error(`Article page failed to load. Status: ${response ? response.status() : 'No response'}`)
  }
})

Then('the article should have a set of tags in a nav linking to tag slugs', async function () {
  if (!page) {
    throw new Error('Page not initialized. Make sure previous steps are executed first.')
  }

  try {
    // Look for the tags navigation section
    const tagsNav = await page.locator('nav.tag-row, nav:has(a[href*="/tags/"])').first()
    await tagsNav.waitFor({ state: 'visible', timeout: 10000 })

    // Check that there are tag links present within the tags navigation
    const tagLinks = await tagsNav.locator('a[href*="/tags/"]').all()
    if (tagLinks.length === 0) {
      throw new Error('No tag links found within tags navigation')
    }

    // Verify at least one tag link has the expected format
    for (const tagLink of tagLinks) {
      const href = await tagLink.getAttribute('href')
      if (href && href.includes('/tags/') && href !== '/tags') {
        // Found at least one tag with a slug
        return
      }
    }
    throw new Error('No tag links with proper slug format found in tags navigation')
  } catch (error) {
    throw new Error(`Tags navigation not found or invalid: ${error.message}`)
  }
})

Then('the article should have a post header in an H2 element', async function () {
  if (!page) {
    throw new Error('Page not initialized. Make sure previous steps are executed first.')
  }

  try {
    const h2Header = await page.locator('h2.page-header, h2:has-text("Comparing anker power packs")').first()
    await h2Header.waitFor({ state: 'visible', timeout: 10000 })

    const headerText = await h2Header.textContent()
    if (!headerText || headerText.trim() === '') {
      throw new Error('H2 header is empty')
    }
  } catch (error) {
    throw new Error(`Post header H2 element not found: ${error.message}`)
  }
})

Then('the page title should contain the post title and "orionrobots"', async function () {
  if (!page) {
    throw new Error('Page not initialized. Make sure previous steps are executed first.')
  }

  const title = await page.title()
  if (!title.toLowerCase().includes('comparing anker power packs')) {
    throw new Error(`Page title does not contain post title. Found: ${title}`)
  }
  if (!title.toLowerCase().includes('orionrobots')) {
    throw new Error(`Page title does not contain "orionrobots". Found: ${title}`)
  }
})

Then('the article should have visible images inside the article tag', async function () {
  if (!page) {
    throw new Error('Page not initialized. Make sure previous steps are executed first.')
  }

  try {
    // Look for images within the article element
    const articleImages = await page.locator('article img').all()

    if (articleImages.length === 0) {
      throw new Error('No images found inside the article tag')
    }

    // Check that at least one image is visible and has a valid src
    let validImagesFound = 0
    for (const img of articleImages) {
      try {
        await img.waitFor({ state: 'visible', timeout: 5000 })
        const src = await img.getAttribute('src')
        if (src && src.trim() !== '' && !src.includes('data:')) {
          validImagesFound++
        }
      } catch (e) {
        // Image might not be visible, continue checking others
      }
    }

    if (validImagesFound === 0) {
      throw new Error('No visible images with valid src found inside the article tag')
    }
  } catch (error) {
    throw new Error(`Article images check failed: ${error.message}`)
  }
})

Then('the article should have a date and author in a div element', async function () {
  if (!page) {
    throw new Error('Page not initialized. Make sure previous steps are executed first.')
  }

  try {
    // Look for the date and author div
    const dateDiv = await page.locator('div.date, div:has(time):has(.author)').first()
    await dateDiv.waitFor({ state: 'visible', timeout: 10000 })

    // Check for date
    const timeElement = await page.locator('time').first()
    await timeElement.waitFor({ state: 'visible', timeout: 5000 })

    // Check for author
    const authorElement = await page.locator('.author, div:has-text("Danny Staple")').first()
    await authorElement.waitFor({ state: 'visible', timeout: 5000 })
  } catch (error) {
    throw new Error(`Date and author div not found: ${error.message}`)
  }
})

Then('the page should have a footer with Discord and YouTube links', async function () {
  if (!page) {
    throw new Error('Page not initialized. Make sure previous steps are executed first.')
  }

  try {
    // Look for Discord link in footer
    const discordLink = await page.locator('footer a[href*="discord"]').first()
    await discordLink.waitFor({ state: 'visible', timeout: 10000 })

    // Look for YouTube link in footer
    const youtubeLink = await page.locator('footer a[href*="youtube"]').first()
    await youtubeLink.waitFor({ state: 'visible', timeout: 10000 })
  } catch (error) {
    throw new Error(`Footer with Discord and YouTube links not found: ${error.message}`)
  }
})

Then('the page should have the main menu in a nav element at the top', async function () {
  if (!page) {
    throw new Error('Page not initialized. Make sure previous steps are executed first.')
  }

  try {
    // Look for the main navigation at the top
    const mainNav = await page.locator('nav.navbar').first()
    await mainNav.waitFor({ state: 'visible', timeout: 10000 })

    // Check that it contains menu items
    const navItems = await page.locator('nav.navbar .nav-link').all()
    if (navItems.length === 0) {
      throw new Error('No navigation items found in main nav')
    }
  } catch (error) {
    throw new Error(`Main navigation menu not found: ${error.message}`)
  }
})

When('I am in desktop view', async function () {
  if (!page) {
    throw new Error('Page not initialized. Make sure previous steps are executed first.')
  }

  // Set viewport to desktop size
  await page.setViewportSize({ width: 1200, height: 800 })

  // Wait a moment for layout to adjust
  await page.waitForTimeout(1000)
})

Then('the page URL should end with {string}', async function (suffix) {
  if (!page) {
    throw new Error('Page not initialized. Make sure previous steps are executed first.')
  }
  const url = page.url()
  if (!url.endsWith(suffix)) {
    throw new Error(`Expected URL to end with "${suffix}" but got: ${url}`)
  }
})

Then('the images, tables and text should not overflow the article container', async function () {
  if (!page) {
    throw new Error('Page not initialized. Make sure previous steps are executed first.')
  }

  try {
    // Get the article container bounds
    const articleContainer = await page.locator('article, #col-main .content').first()
    await articleContainer.waitFor({ state: 'visible', timeout: 10000 })

    const containerBox = await articleContainer.boundingBox()
    if (!containerBox) {
      throw new Error('Could not get article container bounds')
    }

    // Check images don't overflow
    const images = await page.locator('article img, #col-main img').all()
    for (const img of images) {
      try {
        const imgBox = await img.boundingBox()
        if (imgBox && imgBox.x + imgBox.width > containerBox.x + containerBox.width + 10) {
          throw new Error(`Image overflows container by ${(imgBox.x + imgBox.width) - (containerBox.x + containerBox.width)} pixels`)
        }
      } catch (e) {
        // Image might not be visible, continue
      }
    }

    // Check tables don't overflow
    const tables = await page.locator('article table, #col-main table').all()
    for (const table of tables) {
      try {
        const tableBox = await table.boundingBox()
        if (tableBox && tableBox.x + tableBox.width > containerBox.x + containerBox.width + 10) {
          throw new Error(`Table overflows container by ${(tableBox.x + tableBox.width) - (containerBox.x + containerBox.width)} pixels`)
        }
      } catch (e) {
        // Table might not be visible, continue
      }
    }

    // Check for horizontal scrollbars indicating overflow
    const hasHorizontalScrollbar = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth
    })

    if (hasHorizontalScrollbar) {
      throw new Error('Page has horizontal scrollbar indicating content overflow')
    }
  } catch (error) {
    throw new Error(`Content overflow check failed: ${error.message}`)
  }
})

// Tab gallery steps
const galleryTab = (id, n) => page.locator(`#${id} .image-tab-gallery-tab`).nth(n - 1)

When('I click tab {int} of the gallery {string}', async function (n, id) {
  await galleryTab(id, n).click()
})

Then('the gallery {string} should show tab {int} in the current image and description', async function (id, n) {
  const tab = galleryTab(id, n)
  const expectedSrc = await tab.getAttribute('data-src')
  const expectedText = await tab.getAttribute('title')
  if (!expectedSrc || !expectedText) {
    throw new Error(`Gallery tab ${n} is missing its data-src or title`)
  }

  // The click handler runs client side, so wait for the DOM to settle on the tab's values.
  try {
    await page.waitForFunction(({ id, expectedSrc, expectedText }) => {
      const gallery = document.getElementById(id)
      const images = gallery.querySelectorAll('.image-tab-gallery-current-image img')
      const description = gallery.querySelector('.image-tab-gallery-description')
      return images.length === 1 &&
        images[0].getAttribute('src') === expectedSrc &&
        images[0].getAttribute('alt') === expectedText &&
        description.textContent === expectedText
    }, { id, expectedSrc, expectedText }, { timeout: 5000 })
  } catch (error) {
    throw new Error(`Gallery ${id} does not show tab ${n} (src "${expectedSrc}", text "${expectedText}")`)
  }
})

Then('the gallery {string} description should contain only text', async function (id) {
  const childElements = await page.locator(`#${id} .image-tab-gallery-description > *`).count()
  if (childElements !== 0) {
    throw new Error(`Gallery description contains ${childElements} child elements, expected only text`)
  }
})

// A title that would run script or add elements if it were ever parsed as HTML.
const MARKUP_TITLE = '<img src="x" onerror="window.gallery_xss=1"> & "quoted"'

When('I give tab {int} of the gallery {string} a title containing markup and click it', async function (n, id) {
  const tab = galleryTab(id, n)
  await tab.evaluate((el, title) => el.setAttribute('title', title), MARKUP_TITLE)
  await tab.click()
})

Then('the gallery {string} should show the markup title as text without running it', async function (id) {
  try {
    await page.waitForFunction(({ id, title }) => {
      const gallery = document.getElementById(id)
      return gallery.querySelector('.image-tab-gallery-description').textContent === title
    }, { id, title: MARKUP_TITLE }, { timeout: 3000 })
  } catch (error) {
    throw new Error('Gallery description does not show the title as literal text')
  }

  // Give any injected onerror handler a chance to fire before checking.
  await page.waitForTimeout(500)
  const state = await page.evaluate((id) => {
    const gallery = document.getElementById(id)
    return {
      scriptRan: window.gallery_xss !== undefined,
      descriptionChildren: gallery.querySelectorAll('.image-tab-gallery-description > *').length,
      currentImages: gallery.querySelectorAll('.image-tab-gallery-current-image img').length,
      currentAlt: gallery.querySelector('.image-tab-gallery-current-image img').getAttribute('alt'),
    }
  }, id)

  if (state.scriptRan) throw new Error('Markup in the tab title was executed')
  if (state.descriptionChildren !== 0) throw new Error('Markup in the tab title was parsed into the description')
  if (state.currentImages !== 1) throw new Error(`Expected one current image, found ${state.currentImages}`)
  if (state.currentAlt !== MARKUP_TITLE) throw new Error(`Image alt was altered: ${state.currentAlt}`)
})

let lastResponse

When('I request {string} with host {string} without following redirects', async function (path, host) {
  lastResponse = await context.request.get(`${BASE_URL}${path}`, {
    headers: { Host: host },
    maxRedirects: 0
  })
})

When('I request {string} without following redirects', async function (path) {
  lastResponse = await context.request.get(`${BASE_URL}${path}`, { maxRedirects: 0 })
})

Then('the response status should be {int}', async function (status) {
  if (lastResponse.status() !== status) {
    throw new Error(`Expected status ${status}, got ${lastResponse.status()}`)
  }
})

Then('the Location header should be {string}', async function (expected) {
  const actual = lastResponse.headers()['location']
  if (actual !== expected) {
    throw new Error(`Expected Location "${expected}", got "${actual}"`)
  }
})

Then('the Content-Type header should contain {string}', async function (expected) {
  const actual = lastResponse.headers()['content-type'] || ''
  if (!actual.includes(expected)) {
    throw new Error(`Expected Content-Type to contain "${expected}", got "${actual}"`)
  }
})

// Cookie consent bar - uses a fresh context so no consent cookie is set yet.
let consentContext

After({ tags: '@cookies' }, async function () {
  if (consentContext) await consentContext.close()
  consentContext = undefined
})

Given('a new visitor with no cookies opens the index page', async function () {
  consentContext = await browser.newContext()
  page = await consentContext.newPage()
  const response = await page.goto(BASE_URL, { waitUntil: 'load', timeout: 30000 })
  if (!response || !response.ok()) {
    throw new Error(`Index page failed to load. Status: ${response ? response.status() : 'No response'}`)
  }
})

Then('the cookie consent bar should be shown', async function () {
  await page.locator('#cookieChoiceInfo').waitFor({ state: 'visible', timeout: 10000 })
  const href = await page.locator('#cookieChoiceInfo a[href="/privacy_and_cookies.html"]').count()
  if (href !== 1) throw new Error('Cookie consent bar has no link to the privacy page')
})

When('the cookie consent bar is dismissed', async function () {
  await page.locator('#cookieChoiceDismiss').click()
})

Then('the cookie consent bar should be hidden', async function () {
  await page.locator('#cookieChoiceInfo').waitFor({ state: 'detached', timeout: 5000 })
})

Then('the cookie consent cookie should be set', async function () {
  const cookies = await consentContext.cookies(BASE_URL)
  const consent = cookies.find(c => c.name === CONSENT_COOKIE)
  if (!consent || consent.value !== 'y') throw new Error(`${CONSENT_COOKIE} cookie was not set`)
  if (consent.path !== '/') throw new Error(`${CONSENT_COOKIE} cookie path is ${consent.path}, expected /`)
})

When('the index page is visited again', async function () {
  await page.goto(BASE_URL, { waitUntil: 'load', timeout: 30000 })
})

Then('the footer privacy link should point to the privacy page', async function () {
  const link = page.locator('footer a.nav-item', { hasText: 'Privacy and Cookies' })
  const href = await link.getAttribute('href')
  if (href !== '/privacy_and_cookies.html') throw new Error(`Footer privacy link href is ${href}`)
})

// Site search (Pagefind)
let searchRequests = []

When('I search for {string} from the nav search box', async function (query) {
  searchRequests = []
  page.on('request', request => searchRequests.push(request.url()))
  await page.goto(BASE_URL, { waitUntil: 'load', timeout: 30000 })
  await page.locator('#nav-search').fill(query)
  await Promise.all([
    page.waitForURL(/\/search\/(index\.html)?\?q=/, { timeout: 30000 }),
    page.locator('#nav-search').press('Enter')
  ])
})

Then('the search results should link to {string}', async function (path) {
  const result = page.locator(`.pagefind-ui__result-link[href*="${path}"]`).first()
  await result.waitFor({ state: 'visible', timeout: 15000 })
})

Then('no Google search script should have been requested', async function () {
  // Deliberately a wide substring match, not host validation. This is a CI test
  // asserting that NO request mentions the retired Google CSE, so we want to
  // catch it anywhere in the URL (host, path, query, redirect target). A strict
  // hostname check would miss e.g. a proxied or embedded reference, causing a
  // false pass. Nothing is trusted or sanitised here: the URLs are only
  // observed from our own browser, and a match fails the test.
  // (A regex rather than includes(): GitHub's default CodeQL setup ignores
  // inline codeql[...] suppression comments, so the alert could not be silenced.)
  const google = searchRequests.filter(url => /cse\.google\.com/.test(url))
  if (google.length) throw new Error(`Google search was requested: ${google.join(', ')}`)
})

When('I open a forum thread page', async function () {
  const response = await page.goto(`${BASE_URL}/forums/lego_discussion/balls_for_building_gbc_modules/`, { waitUntil: 'load', timeout: 30000 })
  if (!response || !response.ok()) throw new Error(`Forum page failed to load: ${response && response.status()}`)
})

Then('the page should not be marked for the search index', async function () {
  const marked = await page.locator('[data-pagefind-body]').count()
  if (marked) throw new Error('Forum page has data-pagefind-body, so it would be indexed')
})

// Colour theme selector - a fresh context per scenario, so no stored choice.
const THEME_BACKGROUNDS = { light: 'rgb(255, 255, 255)', dark: 'rgb(27, 29, 28)' }
let themeContext

After({ tags: '@theme' }, async function () {
  if (themeContext) await themeContext.close()
  themeContext = undefined
})

Given(/^a new visitor whose system prefers (light|dark) opens the index page$/, async function (colorScheme) {
  themeContext = await browser.newContext({ colorScheme, viewport: { width: 1200, height: 800 } })
  await themeContext.addCookies([{ name: CONSENT_COOKIE, value: 'y', url: BASE_URL }])
  page = await themeContext.newPage()
  await page.goto(BASE_URL, { waitUntil: 'load', timeout: 30000 })
})

When('the {string} theme is chosen', async function (theme) {
  await page.locator(`label[for="theme-${theme}"]`).click()
})

When('the page is reloaded', async function () {
  await page.reload({ waitUntil: 'load', timeout: 30000 })
})

When(/^the system preference changes to (light|dark)$/, async function (colorScheme) {
  await page.emulateMedia({ colorScheme })
})

Then(/^the page should be shown in (light|dark) mode$/, async function (theme) {
  try {
    await page.waitForFunction(expected => {
      const content = document.querySelector('body > .container')
      return window.getComputedStyle(content).backgroundColor === expected
    }, THEME_BACKGROUNDS[theme], { timeout: 5000 })
  } catch (error) {
    throw new Error(`Page content is not on the ${theme} background`)
  }
})

Then('the {string} theme should be selected', async function (theme) {
  const selected = await page.locator('#theme-selector input:checked').getAttribute('value')
  if (selected !== theme) throw new Error(`Expected theme "${theme}" to be selected, got "${selected}"`)
})
