---
date: 2010-01-19 06:44:06
description: Opening and Inside the Lego RCX - specifications, internals, teardown steps and H8 details
tags: [robotics, lego, lego rcx, mindstorms, microcontroller, electronics]
title: Opening and Inside the Lego RCX
layout: post
---
The specifications, internals, teardown steps and microcontroller details for the Lego RCX. These were part of [The Lego RCX, Inside and Out](/2010/01/19/the-lego-rcx-inside-and-out.html), which has the wider guide to programming, buying and using the RCX, and are kept here with the same date.
See also the [RCX mainboard](/wiki/rcx_mainboard.html) close-ups and the general [Lego RCX](/wiki/lego_rcx.html) page.

## The RCX Specifications

### The Lego specifications first

Its part number is 586346. There are two types of version 1- one with, and one without an external DC power input. The DC power input was a useful expansion.

| Specification      | Value                                         |
| -------------      | --------------------------------------------- |
| Max Length         | 12 Studs (Approx 95mm)                        |
| Max Width          | 8 Studs (Approx 63mm)                         |
| Max Height         | 4 Bricks/12 plates/40 mm(including top studs) |
| Weight(with Batts) | Approx 250g                                   |

It uses 6 AA batteries – with a combined voltage output of 9v.

It has three input(sensor) pads, and three output motor pads – all using the Lego stud type connector.

It has an LCD display, capable of displaying 5 digits(with a little walking man between them).

Internally the RCX uses a Hitachi “H8/3292″ MicroController.

The output ports can output 9v, and use PWM techniques to control motors speeds. The RCX motor ports do not adjust the actual voltage output – so take this into account when driving circuits from these ports.

The RCX uses three MLX10402CA motor controller chips(one for each port).

## Inside The RCX

### Photos of The Innards

<!-- TODO: Photo carousel? -->
{% render figure, description:"A close up of the Motor Driver Chip used on the RCX.", url:"/galleries/gallery-1-common-images/121-motor-chip.JPG" %}
{% render figure, description:"The RCX Mainboard", url:"/galleries/gallery-1-common-images/123-rcx-mainboard-with-pointers.gif" %}
{% render figure, description:"Closeup of the Hitachi/Renasys H8 Processor on the Lego RCX mainboard", url:"/galleries/gallery-1-common-images/122-h8.JPG" %}
{% render figure, description:"The H8 Pin Diagram", url:"/galleries/gallery-1-common-images/125-rcxh8pins.gif" %}

## Opening An RCX

![The RCX mainboard and components](/galleries/gallery-1-common-images/123-rcx-mainboard-with-pointers.gif)

If you are very technically minded, as I am, you may be the sort that would like to open an RCX, just see what is inside it. I have provided plenty of information to help you get a lot from the RCX without needing to, but sometimes if you have that itch, you just have to try having a look inside.

I will start by making it clear that this is not something you want to do unless you really know what you are doing. If you do try this – I can offer no warranties for broken or non-working RCX’s as a result.

This said – there may be benefits from this. First – you can get a better idea of the innards of the beast. Secondly – you may wish to wire the RCX to an external power source, or use mindstorms to power other devices, although the better method for this is to make a simple battery box insert with a notch for the first, and use a brick style connector for the latter.

If you are really determined to disassemble your RCX, please read the safety guide and continue. Please note that after doing this you will need to re-flash the firmware and upload your programs again.

### Safety Requirements

You will be prying the plastic case of the RCX open, so please wear goggles as things may ping up at your face while doing this.
Please work in a well lit desk area – this will minimize your chances of breaking something, loosing something, or injuring yourself with a prying tool.
The voltages in the RCX are low, and you will remove the batteries, so there are no special considerations needed there.
That said, you may wish to wear an anti static band to reduce your the low chance that you might fry the circuits on board.

### Tools and Items recommended For Opening The RCX

These items will help you to open up and look inside an RCX. Make sure you don't skimp on the tools, or the safety gear.

{% amazon_media "content/amazon_product_images/81c9LK5TiWL._AC_SX679_.jpg", "iFixit Essential Electronics Toolkit, Basic tool-set with 16 precision bits (4 mm), magnetic screwdriver & opening tools for electronic devices", "https://www.amazon.co.uk/iFixit-Essential-Electronics-Screwdriver-Electronic/dp/B0964G2Y7S" %}
This kit contains a lot of the tools you'll need to get the RCX open.

The spudger and flat blade are perfect for levering the case open to get to screws inside.

There are some very fiddly screws when opening devices like this, nice you've levered off the case. So a small set of screwdriver heads for these is also useful.

The tweezers are helpful for getting screws back in later too. We like the iFixit tool quality, and their mission in helping people fix and maintain their own devices.
{% endamazon_media %}

{% amazon_media "content/amazon_product_images/71dkYvW25kL._SX522_.jpg", "DeWALT Safety Goggles DPG82-11D", "https://www.amazon.co.uk/DeWalt-GOGGLE-Concealer-Goggle-DPG82-11D/dp/B004OTO0OA" %}
As you pull things like this apart, tiny plastic bits can sometimes ping off, and if you are unlucky, you may get one in the eye - ouch! A reasonable pair of goggles is highly recommended when getting into the innards of any gadgets- because for the extra time, money and inconvenience, none of them outweigh the value of your eyes.

These DeWalt goggles come from a well known brand, and are designed to keep your view clear, because foggy goggles end up over you head and not over your eyes! They are scratch resistant and designed for comfort.
{% endamazon_media %}

{% amazon_media "content/amazon_product_images/61+M7Z-G-HS._AC_SX679_.jpg", "A positionable desk lamp", "https://www.amazon.co.uk/SKYLEO-LED-Desk-Lamp-Clamp/dp/B08HV2JNNN" %}
A good lamp makes working with these things far easier - otherwise you find yourself holding it closely to your eyes and angling it to the light just to find something. With a good light - you just wont need that. A good thing too - as poor lighting may lead to you taking of goggles as you pry at the fiddly parts. Get a good desk lamp!
{% endamazon_media %}

{% amazon_media "content/amazon_product_images/71vFRH2IrrL._AC_SX679_.jpg", "An Antistatic Wrist Strap", "https://www.amazon.co.uk/TRIXES-Anti-static-Wristband-Wrist-Discharge/dp/B004TQRFPE" %}

While some recommend this, as your contact may cause some devices to malfunction, I rarely, if ever use a wrist strap. You may be carrying a charge - especially if you are wearing woolly jumpers or other static build clothes. However, instead of a strap, tapping on an earthed device may be just as useful.

{% endamazon_media %}

### Steps

First you will need to remove the battery box, and all batteries.

Then lift one side of the battery holder carefully, and observe two slots, using a fine flat head screwdriver(or jewellers screwdriver) – insert into one of the slots, keeping the cover face down, and click the PCB off the clip holding that PCB to the yellow front cover. Repeat on the other side. These clips connect the PCB to the input/output pads so do not damage these.

Keep the RCX face down – so stuff like the pads and buttons do not fall out. At this point, you should have a PCB clipped to the battery holder. There are clips keeping the two together – which can be undone by rotating the PCB carefully clockwise, and sliding the PCB out from these.

To reassemble – follow the same steps backwards. You may need to lightly bend the power clips down before popping the board back into place.

[More on Disassembling the RCX](https://arcb.csc.ncsu.edu/~mueller/rt/mindstorm/www.crynwr.com/lego-robotics/)

## Details on the Hitachi H8

![H8 Pinout](/galleries/gallery-1-common-images/125-rcxh8pins.gif)

The Hitachi H8 (now Renesas) is the microcontroller serving as the main processor on board the RCX. NQC is one way of compiling code for the H8.

Specifications:

| Spec                 | Value                             |
| -------------------- | --------------------------------- |
| Lego Chip Exact Name | HD6433292VF10                     |
| Clock Speed          | 10Mhz                             |
| ROM                  | Mask ROM (As opposed to a PROM )  |
| Internal ROM         | 16 kb                             |
| Internal RAM         | 512 bytes                         |
| Registers            | 8 16-bit or 16 8-bit              |
| Package              | 64-Pin QFP (FP-64A)               |

The H8 operates in three modes, The three modes are:

| Mode 1 | Expanded Mode with on-chip ROM disabled  |
| Mode 2 | Expanded Mode with on-chip ROM enabled   |
| Mode 3 | Single-chip mode                         |
