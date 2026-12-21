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
