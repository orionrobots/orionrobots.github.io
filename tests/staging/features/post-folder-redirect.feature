@live
Feature: Post folder URLs redirect to the post

  Scenario Outline: a post folder URL 301s to the canonical post URL
    When I request "<path>" without following redirects
    Then the response status should be 301
    And the Location header should be "https://orionrobots.co.uk<location>"

    Examples:
      | path                                     | location |
      | /2025/01/04-thanks-to-github/            | /2025/01/04/04-thanks-to-github.html |
      | /2025/01/04-thanks-to-github             | /2025/01/04/04-thanks-to-github.html |
      | /2025/01/04-thanks-to-github.html        | /2025/01/04/04-thanks-to-github.html |
      | /2024/06/01-pi-top-power-supply/         | /2024/06/01/pi-top-power-supply.html |
      | /2024/06/01-pi-top-power-supply.html     | /2024/06/01/pi-top-power-supply.html |
      | /2025/10/18-discovery-magic/             | /2025/09/11/18-discovery-magic.html |

  Scenario Outline: posts and files in post folders are still served
    When I request "<path>" without following redirects
    Then the response status should be 200

    Examples:
      | path                                                |
      | /2025/01/04/04-thanks-to-github.html                |
      | /2025/01/04-thanks-to-github/usb-arm-chip-damage.jpg |

  Scenario: a folder with no matching post is not redirected
    When I request "/2025/01/04-nonexistent_zzz.html" without following redirects
    Then the response status should be 404
