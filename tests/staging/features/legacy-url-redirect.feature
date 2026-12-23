@live
Feature: Legacy URLs redirect to the current page

  Scenario Outline: a legacy URL 301s to the current page
    When I request "<path>" without following redirects
    Then the response status should be 301
    And the Location header should be "https://orionrobots.co.uk<location>"

    Examples:
      | path                                                                           | location |
      | /Leonardo+Da+Vincis+Tank                                                       | /wiki/leonardo_da_vincis_tank.html |
      | /Leonardo+Da+Vincis+Helicopter                                                 | /wiki/leonardo_da_vinci.html |
      | /Fixing+A+Broken+Wire                                                          | /2004/11/14/fixing-a-broken-wire.html |
      | /i-Cybie+Robot+Dog                                                             | /2004/11/14/i-cybie-robot-dog.html |
      | /William+Grey+Walter                                                           | /wiki/william_grey_walter.html |
      | /Choosing+A+Glue                                                               | /wiki/choosing_a_glue.html |
      | /Tri+Star+Wheels                                                               | /wiki/tri_star_wheels.html |
      | /2023/06/12/mearm-robot-two-arms-pass-the-parcel                               | /2023/06/07/mearm-robot-two-arms-pass-the-parcel.html |
      | /2023/06/12/mearm-robot-two-arms-pass-the-parcel.html                          | /2023/06/07/mearm-robot-two-arms-pass-the-parcel.html |
      | /2023/11/22/coder-dojo-robot-wall-avoiding                                     | /2023/11/12/coder-dojo-robot-wall-avoiding.html |
      | /2023/11/20/coder-dojo-robot-wall-avoiding.html                                | /2023/11/12/coder-dojo-robot-wall-avoiding.html |
      | /wiki/furby.md                                                                 | /wiki/furby.html |
      | /2024/02/25/piwars-attachment-plate-in-freecad.htm                             | /2024/02/25/piwars-attachment-plate-in-freecad.html |
      | /forums/lego_discussion/is_serial_communication_with_rcx_ports_possible.html   | /forums/lego_discussion/is_serial_communication_with_rcx_ports_possible/ |

  Scenario Outline: the redirect targets are served
    When I request "<path>" without following redirects
    Then the response status should be 200

    Examples:
      | path                                                                       |
      | /wiki/leonardo_da_vincis_tank.html                                         |
      | /2023/06/07/mearm-robot-two-arms-pass-the-parcel.html                      |
      | /2023/11/12/coder-dojo-robot-wall-avoiding.html                            |
      | /forums/lego_discussion/is_serial_communication_with_rcx_ports_possible/   |

  Scenario Outline: near-miss URLs with no matching page are not redirected
    When I request "<path>" without following redirects
    Then the response status should be 404

    Examples:
      | path                                    |
      | /wiki/no_such_page_zzz.md               |
      | /2024/02/25/no-such-post-zzz.htm        |
      | /forums/lego_discussion/no_such_zzz.html |
