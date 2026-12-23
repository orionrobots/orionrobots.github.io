'use strict'
import 'jquery'
import 'bootstrap'

import './bundle.scss'
import './cookiechoices.js'
import { setupChoices } from './cookiechoices.js'
import { setupTheme } from './theme.js'

setupTheme()

export function addPostAdminButton (postSlug) {
  const navbar = document.querySelector('.nav, .navbar-nav')

  // Temporary
  const adminLi = document.createElement('li')
  const adminButton = document.createElement('a')
  adminButton.href = '/admin/#/collections/blog/entries/' + postSlug
  adminButton.rel = 'nofollow'
  adminButton.className = 'active'
  adminButton.textContent = 'Edit'
  adminLi.appendChild(adminButton)
  navbar.appendChild(adminLi)
}

document.addPostAdminButton = addPostAdminButton

window.addEventListener('load', function () {
  setupChoices(window).showCookieConsentBar('Cookies help us deliver our services. By using our services, you agree to our use of cookies.',
    'Got It', 'Learn More', '/privacy_and_cookies.html')
})
