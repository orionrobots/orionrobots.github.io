@live
Feature: Old category-prefixed post URLs redirect to the post

  Scenario Outline: an old /<category>/yyyy/mm/dd/<slug>.html URL 301s to the current post URL
    When I request "<path>" without following redirects
    Then the response status should be 301
    And the Location header should be "https://orionrobots.co.uk<location>"

    Examples:
      | path                                                                          | location                                                   |
      | /robot%20building/2022/12/18/2022-12-18-trigonometry-mix-ups.html             | /2022/12/18/trigonometry-mix-ups.html                      |
      | /robot%20building/2022/12/18/trigonometry-mix-ups.html                        | /2022/12/18/trigonometry-mix-ups.html                      |
      | /robot-building/2022/12/27/maixsense-a010-day-2-sipeed-support.html           | /2022/12/27/maixsense-a010-day-2-sipeed-support.html       |
      | /robot-programming/2023/01/28/circuitpython-ulab-arrays-and-data-transmission-size.html | /2023/01/28/circuitpython-ulab-arrays-and-data-transmission-size.html |
      | /robotics-at-home/2023/01/26/using-multiple-vl53l-type-sensors.html           | /2023/01/26/using-multiple-vl53l-type-sensors.html         |
      | /robot-books/2023/02/28/interview-with-packt-publishing-on-my-upcoming-book.html | /2023/02/28/interview-with-packt-publishing-on-my-upcoming-book.html |
      | /robots-in-the-news/2023/01/19/smell-detecting-robot-in-the-news.html         | /2023/01/19/smell-detecting-robot-in-the-news.html         |
      | /robot-content/2022/12/27/cheeky-focus-stacking.html                          | /2022/12/27/cheeky-focus-stacking.html                     |

  Scenario Outline: the current post URLs are served
    When I request "<path>" without following redirects
    Then the response status should be 200

    Examples:
      | path                                  |
      | /2022/12/18/trigonometry-mix-ups.html |
      | /2022/12/27/cheeky-focus-stacking.html |

  Scenario Outline: an old category URL with no matching post is not redirected
    When I request "<path>" without following redirects
    Then the response status should be 404

    Examples:
      | path                                                       |
      | /robot%20building/2022/12/18/no-such-post-zzz.html         |
      | /not-a-category/2022/12/18/trigonometry-mix-ups.html       |
