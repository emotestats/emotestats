---
title: How stats are counted
description: See how EmoteStats counts repeated emotes, edited messages, reactions and stickers.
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

Deleting the message doesn't undo those uses.

## Reactions and stickers

If three people react to the same message with `:duckKnife:`, that's three reactions in [`/top reacts`](/reactions/). Your reaction counts once, even if you remove it and add it again or use a Super Reaction with the same emoji.

Run [`/top stickers`](/stickers/) to see your server's most popular stickers. Each sticker counts once per message.

:::note
The dashboard shows activity from people by default. Under **Filters** → **Activity**, you can include bots on all three tabs and integrations on **Emotes** and **Stickers**.
:::
