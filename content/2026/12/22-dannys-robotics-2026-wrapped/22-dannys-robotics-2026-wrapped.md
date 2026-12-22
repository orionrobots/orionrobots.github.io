---
title: Danny's Robotics 2026 Wrapped
date: 2026-12-22
tags: [robotics, robot building, making robots, learn robotics programming, robotics books, coder dojo, raspberry pi, raspberry pi pico, micropython, 3d printing]
description: A new book, a fleet of Coder Dojo robots, a rebuilt 3D printer enclosure and a few things that broke. Danny Staple looks back on a year of robotics.
thumbnail: 2026-at-a-glance.jpg
---
It's been a busy year in the workshop. I published a book, took a fleet of robots to Coder Dojo, lost an argument with a cat about a 3D printer enclosure, and worked out why a few things had stopped working.

Here's 2026 on a page, with links below if you want to dig into any of it.

{% img_responsive "2026-at-a-glance.jpg", "Summary of 2026, in order: robot localisation video, recording sound on a Pico, a servo post-mortem, Third Edition published, robots at Coder Dojo, printer enclosure rebuilt, taming robot cables, robots over Tailscale, giveaway winners, finding a failed service, and a Pico W red herring." %}

## The big one: a new book

[Learn Robotics Programming, Third Edition](/2026/05/28/28-learn-robotics-programming-3rd-edition-is-published-tomorrow.html) came out in May. I rebuilt the robot project for this one: the parts of the robot now talk over MQTT, voice control runs offline, and the robot works out where it is with Monte Carlo localisation. You can see that last one running in [a short video from January](https://www.youtube.com/watch?v=XbNH0_gABb8).

{% img_responsive "content/2026/08/17-tidying-up-with-hook-and-loop-cable-ties/hook-and-loop-cable-ties-robot.jpg", "The robot from Learn Robotics Programming, Third Edition, with a camera on the front and a Raspberry Pi on top" %}

It also [topped Amazon's US New Releases chart](/2026/07/17/17-learn-robotics-programming-3rd-edition-tops-new-releases-again.html) in Computer Hardware Peripherals. Thank you to everyone who bought a copy, left a review or entered [the giveaway](/2026/10/06/06-lrp3-giveaway-winners-announced.html).

## Robots at Coder Dojo

I mentor robotics at the Coder Dojo at Kingston University, and [bring the robots along](/2026/06/14/14-this-weekend-at-the-coder-dojo-kingston-university.html) for the kids to program in MicroPython.

{% img_responsive "content/2026/06/14-this-weekend-at-the-coder-dojo-kingston-university/coder-dojo-robots-recharging.png", "A row of Coder Dojo robots recharging in the workshop" %}

In a session, some of them get as far as line following with proportional control. If you'd like to build one of these robots yourself, [the parts list](/dojo/parts) is online.

{% img_responsive "robots-avoiding-obstacles-in-the-arena.jpg", "Five small robots driving around a cardboard test arena edged with yellow and black tape" %}

You can watch [the fleet avoiding obstacles](https://www.youtube.com/watch?v=SbfEfmMHzzE), or try [the robot worksheets](/dojo/robots) yourself. There's even one for playing [Christmas music](/dojo/christmas).

One robot came home with a sheared standoff, so I filmed the repair: [the teardown](/2026/05/25/25-tearing-down-a-coder-dojo-kingston-university-robot.html), then [the rebuild](https://www.youtube.com/watch?v=LLSzCdkQZhc).

## Cat 1, printer enclosure 0

The cat likes to jump on my 3D printer enclosure, and the frame's plastic corners [didn't survive it](/2026/07/14/14-rebuilding-a-3d-printer-enclosure-frame.html). I [built a new frame](/2026/07/16/16-assembling-the-new-3d-printer-enclosure-frame.html) from aluminium extrusion and metal corner brackets.

{% img_responsive "content/2026/07/16-assembling-the-new-3d-printer-enclosure-frame/new-frame-fully-assembled.jpg", "The new aluminium extrusion frame, fully assembled on the floor" %}

## Things that broke, and why

- **[The smelly servo](/2026/04/02/02-sg90-servo-motor-failure-analysis.html)** - an SG90 made a strange noise, got hot and died. I took it apart, and a gear jam looks likely.
- **[The five microsecond red herring](/2026/12/02/pico-w-debugging-red-herring.html)** - a robot that kept hanging in a sleep. It's a mystery from 2023 that I finally wrote up, including the convincing wrong answer.

{% img_responsive "content/2026/04/02-sg90-servo-motor-failure-analysis/gearchain-on-servo.jpg", "An opened SG90 servo motor, showing its gear chain" %}

## Know-how for your own robots

- [Find out which service died](/2026/11/24/24-my-robot-stopped-which-service-died.html) when your robot stops.
- [Reach your robot from anywhere](/2026/09/02/02-reach-your-robot-anywhere-tailscale-pyinfra-on-a-raspberry-pi.html) with Tailscale.
- [Record audio on a Raspberry Pi Pico](/2026/03/28/i2s-recording-raspberry-pi-pico.html) with an I2S microphone.
- [Tidy up your cables](/2026/08/17/17-tidying-up-with-hook-and-loop-cable-ties.html) with hook and loop ties.

## Old robots, new life

I've been [rescuing old robot code](/2026/06/18/18-rescuing-old-robot-code-from-the-archives.html) and putting it on GitHub, including Skittlebot and ArmBot. ArmBot is more than code again too: I [woke it up in October](https://www.youtube.com/watch?v=wrrl5OLwLO8) for a new project.

## Build your own in 2027

If you fancy building a robot over the holidays, the Learn Robotics Programming eBook is [$9.99 from Packt](https://www.packtpub.com/en-us/product/learn-robotics-programming-9781803236575) until the end of the year. You'll need a little Python to get started, and there's no soldering.

[{% img_responsive "content/2026/12/20-learn-robotics-programming-ebook-9-99-packt-end-of-year-sale/danny-holding-learn-robotics-programming-3rd-edition.jpg", "Danny Staple in his workshop, holding a copy of Learn Robotics Programming, Third Edition" %}](https://www.packtpub.com/en-us/product/learn-robotics-programming-9781803236575)

What did you build this year? Come and show us on the [Orionrobots Discord server](https://discord.gg/4kcSNf4Npp).

Happy new year, and happy robot building!
