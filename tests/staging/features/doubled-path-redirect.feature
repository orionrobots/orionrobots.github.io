@live
Feature: Doubled-path and renamed post URLs redirect to the post

  Scenario Outline: a mangled post URL 301s to the real post
    When I request "<path>" without following redirects
    Then the response status should be 301
    And the Location header should be "https://orionrobots.co.uk<location>"

    Examples:
      | path | location |
      | /2007/04/08/{/2007/01/23/nxt-the-ultrasonic-sensor-tutorial | /2007/01/23/nxt-the-ultrasonic-sensor-tutorial.html |
      | /2007/01/13/2007/01/10/orionrobots-gets-our-first-nxt | /2007/01/10/orionrobots-gets-our-first-nxt.html |
      | /2023/08/29/2023/08/05/raspberry-pi-pico-line-follower | /2023/08/05/raspberry-pi-pico-line-follower.html |
      | /2023/10/14/2023/08/05/raspberry-pi-pico-line-follower.html | /2023/08/05/raspberry-pi-pico-line-follower.html |
      | /wiki/{/2005/10/08/more-info-on-the-darpa-grand-challenge-result | /2005/10/08/more-info-on-the-darpa-grand-challenge-result.html |
      | /wiki/_posts/2005-08-02-robotic-toys-and-gadgets.md | /2005/08/02/robotic-toys-and-gadgets.html |
      | /2004/11/05/simple_parallel_port_led.html | /2004/11/05/simple-parallel-port-led.html |
      | /2023/08/15/i2s-playback-with-raspberry-pi-pico | /2023/09/04/i2s-playback.html |
