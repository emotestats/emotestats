---
title: Finding your least used emojis
description: Compare /bottom emotes and /unused emotes in Discord and check reactions before replacing an emote.
---

Run `/bottom emotes` in Discord to see which custom emojis appear in the fewest messages from people in your server. Emotes with zero messages are left out. For the least used reactions, run [`/bottom reacts`](/reactions/#least-used-reactions).

Use [`/unused emotes`](/unused-emotes/) to find emotes nobody used in a message or as a reaction. Even a reaction from a bot counts as a use.

## Comparing the lists

`/bottom` starts with the longest available time range. `/unused` defaults to **Last 30 days** when available. If you see dropdowns below the lists, choose the same range for both.

Say your server has three emotes and you check the last 30 days.

| Emote | Messages | Reactions |
| --- | ---: | ---: |
| `:wave:` | 1 | 42 |
| `:gg:` | 0 | 8 |
| `:hype:` | 0 | 0 |

`/bottom emotes` shows `:wave:` because it appeared in one message. Its 42 reactions don't affect the ranking.

`/unused emotes` shows only `:hype:`.

`:gg:` appears on neither list. Nobody sent it in a message, but people used it as a reaction eight times.

## Making room for animated emotes

Start with `/unused emotes type:animated`. If that list is empty, try `/bottom emotes type:animated`. Before replacing one, check `/top reacts type:animated` to see if it's a [popular reaction](/most-used-emojis/#comparing-messages-and-reactions).

## On the dashboard

Run `/dashboard` in Discord, open the **Emotes** tab and select **Bottom** next to **Top**.

![Bottom Emotes with Bottom selected and mlem first with 35 messages.](../../assets/least-used-emotes.png)

In this example from the [dashboard demo](https://emotestats.gg/demo), `:mlem:` comes first with 35 messages.

To see emotes with no messages, select **Show unused**. Switch to **Messages + Reacts** to exclude emotes people used as reactions.

To see only animated emotes, open **Filters** on the **Emotes** tab. Leave **Animated** on and turn off **Non-animated**.
