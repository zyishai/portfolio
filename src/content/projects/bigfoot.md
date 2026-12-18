---
order: 3
title: "Bigfoot: find out which app is eating your Mac's memory"
summary: A Mac app that tells you when one app takes too much memory.
description: Bigfoot is a free, open-source Mac menu bar app that shows which apps use the most memory and notifies you when one takes too much.
category: UtilitiesApplication
version: "1.2"
updated: December 2026
repository: https://github.com/zyishai/bigfoot
image: ../../assets/bigfoot.png
imageAlt: "The Bigfoot panel: Safari is over the memory limit, with the sites that use the most memory listed under it"
imageFit: cover
---

Bigfoot is a free, open-source Mac app that sits in the menu bar, shows which apps use the most memory, and notifies you when one takes too much.

[Download Bigfoot](https://github.com/zyishai/bigfoot/releases/latest/download/Bigfoot.zip) for macOS 14 or later.

## Why it exists

My 32GB MacBook Pro ran out of memory, and the biggest memory hog was my grammar checker. It was using 24GB and I had no idea. Nobody keeps Activity Monitor open all day, so Bigfoot keeps watch for you.

## What it does

- **Counts the whole app.** Browser tabs, background processes and compressed memory all count toward the app they belong to.
- **Shows what's inside.** Open an app in the list to see where its memory goes. For Safari, you can also see how much each site uses.
- **Alerts without nagging.** You choose the limit. You get one alert when an app goes over it, and never two about the same app within an hour.
- **Keeps a record.** When an app goes over your limit or your Mac runs low on memory, Bigfoot saves the details so you can look into it later.
- **Stays private.** Bigfoot never connects to the internet.

## How it's built

Bigfoot is written in Swift, with SwiftUI for the panel. macOS starts Safari's tabs itself, so they don't look like part of Safari. Bigfoot asks macOS which app is responsible for each process, so every tab counts toward its browser. The [README](https://github.com/zyishai/bigfoot#how-it-works) explains when it checks and what it saves.
