@live
Feature: A page URL with a trailing slash redirects to the page

  # With MultiViews on, /x/ reaches the rewrite rules as x.html with PATH_INFO "/".
  Scenario Outline: a trailing slash on an existing page 301s to its .html URL
    When I request "<path>" without following redirects
    Then the response status should be 301
    And the Location header should be "https://orionrobots.co.uk<location>"

    Examples:
      | path                                           | location |
      | /construction_guide/                           | /construction_guide.html |
      | /construction_guide.html/                      | /construction_guide.html |
      | /construction_guide/?a=b                       | /construction_guide.html?a=b |
      | /2023/08/05/raspberry-pi-pico-line-follower/   | /2023/08/05/raspberry-pi-pico-line-follower.html |

  Scenario: a path below a page is not redirected
    When I request "/construction_guide/nonexistent_zzz/" without following redirects
    Then the response status should be 404
