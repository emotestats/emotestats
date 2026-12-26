---
title: How stats are counted
description: Compare Messages and Count, see what happens to edited or deleted messages and learn when bots and integrations count toward your stats.
---

By default, EmoteStats ranks emotes by the number of messages they appear in. On the **Emotes** tab of your dashboard, open **Filters** and switch from **Messages** to **Count** to include repeats.

Say you send `:duckKnife:` three times in one message and `:dogeKek:` once in each of two messages.

| Emote | Messages | Count |
| --- | ---: | ---: |
| `:dogeKek:` | 2 | 2 |
| `:duckKnife:` | 1 | 3 |

In Discord, [`/top emotes`](/most-used-emojis/) puts `:dogeKek:` first because it appears in more messages. With **Count**, `:duckKnife:` comes first because it appears three times.

## Edits and deletions

EmoteStats keeps the highest number of copies of each emote it sees in a message. If you start with one copy, edit it to three, then go back to one, the totals stay at **1 message** and **3 uses**.

Emotes and stickers in deleted messages still count. If you delete the message in this example, both totals stay the same.

If you deleted the emote itself, [check its past usage on the dashboard](/dashboard/#deleted-emotes-and-stickers).

## Reactions and stickers

If three people react to the same message with `:duckKnife:`, that's three reactions in [`/top reacts`](/reactions/). Your reaction counts once, even if you remove it and add it again or use a Super Reaction with the same emoji.

In [`/top stickers`](/stickers/), each sticker counts once per message.

## Do bots and integrations count?

In Discord, `/top`, `/bottom` and `/graph` only count activity from people. [`/unused emotes`](/unused-emotes/#why-do-the-lists-differ) and [`/unused stickers`](/stickers/#why-do-the-lists-differ) also check bots and integrations.

The [dashboard](/dashboard/) shows activity from people by default. To include bot activity or integrations, open **Filters** → **Activity**.

- Turn on **Bots** to count bot messages and reactions. You can do this on all three tabs.
- Turn on **Integrations** to count messages sent through webhooks. This option appears on **Emotes** and **Stickers**.

If three people and a bot react with `:duckKnife:`, **Reacts** shows three reactions by default and four with **Bots** on. You can't exclude activity from people.
