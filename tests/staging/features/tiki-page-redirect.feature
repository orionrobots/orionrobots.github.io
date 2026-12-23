@live
Feature: Old TikiWiki page URLs redirect to the wiki page

  Scenario Outline: a tiki-index.php page URL 301s to the wiki page
    When I request "<path>" without following redirects
    Then the response status should be 301
    And the Location header should be "https://orionrobots.co.uk<location>"

    Examples:
      | path | location |
      | /tiki-index.php?page=Adder+Subtractor+Drive                    | /wiki/adder_subtractor_drive.html |
      | /tiki-index.php?page=Diode+Bridge                              | /wiki/diode_bridge.html |
      | /tiki-index.php?page=Leonardo+Da+Vinci                         | /wiki/leonardo_da_vinci.html |
      | /tiki-index.php?page=Pino                                      | /wiki/pino.html |
      | /tiki-index.php?page=Robot+Kits                                | /wiki/robot_kits.html |
      | /tiki-index.php?page=Robot+Wars                                | /wiki/robot_wars.html |
      | /tiki-index.php?page=Salvage+Tips                              | /wiki/salvage_tips.html |
      | /tiki-index.php?page=Skid+Steering                             | /wiki/skid_steering.html |
      | /tiki-index.php?page=rodney+brooks                             | /wiki/rodney_brooks.html |
      | /tiki-index.php?page=Adder%20Subtractor%20Drive                | /wiki/adder_subtractor_drive.html |
      | /tiki-index.php?page=Apache+Monitor+With+Python+And+An+LED                    | /2004/11/14/apache-monitor-with-python-and-led.html |
      | /tiki-index.php?page=Interfacing%20an%20LED%20to%20an%20RCX%20Port             | /2006/07/12/interfacing_an_led_to_an_rcx_port.html |
      | /tiki-index.php?page=Al+Jazari                                                 | /tags/al-jazari/ |
      | /tiki-index.php?page:Al+jazari                                                 | /tags/al-jazari/ |

  Scenario: the Al Jazari tag page lists the pages that mention him
    When I request "/tags/al-jazari/" without following redirects
    Then the response status should be 200
