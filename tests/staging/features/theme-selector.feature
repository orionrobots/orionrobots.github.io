@theme
Feature: Colour theme selector

  Scenario Outline: A new visitor gets the theme their system asks for
    Given a new visitor whose system prefers <system> opens the index page
    Then the page should be shown in <system> mode
    And the "auto" theme should be selected

    Examples:
      | system |
      | light  |
      | dark   |

  Scenario Outline: A chosen theme overrides the system and is remembered
    Given a new visitor whose system prefers <system> opens the index page
    When the "<choice>" theme is chosen
    Then the page should be shown in <choice> mode
    When the page is reloaded
    Then the page should be shown in <choice> mode
    And the "<choice>" theme should be selected

    Examples:
      | system | choice |
      | light  | dark   |
      | dark   | light  |

  Scenario: Follow system tracks changes while the page is open
    Given a new visitor whose system prefers light opens the index page
    When the system preference changes to dark
    Then the page should be shown in dark mode
    When the "light" theme is chosen
    And the "auto" theme is chosen
    Then the page should be shown in dark mode
