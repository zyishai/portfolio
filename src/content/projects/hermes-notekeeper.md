---
order: 1
title: "hermes-notekeeper: shared memory for Hermes Agent"
summary: One memory for all your AI bots, in notes you own.
description: hermes-notekeeper is a free, open-source plugin for Hermes Agent that gives all your AI bots one shared memory, stored as markdown notes in git.
category: DeveloperApplication
version: "0.5.0"
updated: December 2026
repository: https://github.com/zyishai/hermes-notekeeper
image: ../../assets/hermes-notekeeper.svg
imageAlt: "The hermes-notekeeper logo: an owl made from an open notebook"
imageFit: contain
---

hermes-notekeeper is a free, open-source plugin for [Hermes Agent](https://github.com/NousResearch/hermes-agent) that turns a folder of markdown notes kept in git, such as an Obsidian vault, into memory your bots share.
Version 0.5.0 was reviewed and accepted into the [Hermes Agent community plugin catalog](https://github.com/NousResearch/hermes-agent/blob/main/plugin-catalog/hermes-notekeeper.yaml).

## Why it exists

Every AI agent tends to keep its own memory, so you repeat yourself each time you switch. With one shared memory, you can start a subject with one bot and pick it up with another. The notes stay plain text that you can read and correct.

## How it works

- **Recall.** Before every reply, the plugin searches the notes for what you just said and gives the bot a few matching excerpts. The bot doesn't have to think of looking.
- **Search and read.** The bot can look up more and open whole notes.
- **Write, if you allow it.** Every change is one git commit, so you can review it and undo it.

## How well it works

In a test of 20 questions against a real vault of 233 notes, the plugin found the expected notes for 16 of the 17 questions the vault could answer. All 20 replies were correct, and the bot invented nothing for the other 3.

The default settings were tuned on the same questions, so treat this as a sanity check and not a benchmark. The [full results](https://github.com/zyishai/hermes-notekeeper/blob/main/docs/EVAL.md) include the method and the limits.
