@live
Feature: Old wiki short names redirect to the renamed pages

  Scenario Outline: an old wiki name 301s to the current page
    When I request "<path>" without following redirects
    Then the response status should be 301
    And the Location header should be "https://orionrobots.co.uk<location>"

    Examples:
      | path             | location                         |
      | /wiki/rcx.html   | /wiki/lego_rcx.html              |
      | /wiki/ir.html    | /wiki/infra_red.html             |
      | /wiki/usb.html   | /wiki/universal_serial_bus.html  |

  Scenario Outline: the redirect targets are served
    When I request "<path>" without following redirects
    Then the response status should be 200

    Examples:
      | path                            |
      | /wiki/lego_rcx.html             |
      | /wiki/infra_red.html            |
      | /wiki/universal_serial_bus.html |
