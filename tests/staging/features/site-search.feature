@search
Feature: Site search

  Scenario: The nav search box finds an article with Pagefind
    Given the Staging site is started
    When I search for "Anker power packs" from the nav search box
    Then the search results should link to "/2025/07/08/08-comparing-anker-power-packs.html"
    And no Google search script should have been requested

  Scenario: Forum threads are left out of the search index
    Given the Staging site is started
    When I open a forum thread page
    Then the page should not be marked for the search index
