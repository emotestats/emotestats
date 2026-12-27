---
title: Finding your least used emojis
description: Compare /bottom emotes and /unused emotes in Discord, check reactions and make room for animated or non-animated emojis.
---

Run `/bottom emotes` in Discord to see which custom emojis appear in the fewest messages from people in your server. Emotes with zero messages are left out. For the least used reactions, run [`/bottom reacts`](/reactions/#least-used-reactions).

Use [`/unused emotes`](/unused-emotes/) to find emotes nobody used in a message or as a reaction. Even a reaction from a bot counts as a use.

## Comparing the lists

`/bottom` starts with the longest available time range. `/unused` defaults to **Last 30 days** when available. If you see dropdowns below the lists, choose the same range for both.

In this example, **Sent** counts messages over one week. All the messages and reactions came from people.

| Emote | Sent | Reacts |
| --- | ---: | ---: |
| `:dogConfused:` | 7 | 6 |
| `:doggoWink:` | 0 | 33 |
| `:doge2:` | 0 | 0 |

- `/bottom emotes` shows `:dogConfused:` because it appeared in seven messages. Its six reactions don't affect the ranking.
- Only `:doge2:` qualifies for `/unused emotes`. Check [when it was added](/unused-emotes/#which-emojis-should-i-remove) before replacing it.
- `:doggoWink:` appears on neither list. Nobody sent it in a message, but it was the [second most popular reaction](/most-used-emojis/#comparing-messages-and-reactions).

## On the dashboard

Run `/dashboard` in Discord and select **Open Dashboard**. On **Emotes**, choose **Last 7 days** and select **Bottom** next to **Top**.

![Bottom Emotes for the last seven days shows dogConfused in seven messages, dogeWave in 13 and wut in 19.](../../assets/least-used-emotes.png)

In this [dashboard demo](https://emotestats.gg/demo) example, `:dogConfused:` comes first with seven messages. Switch to **Reacts** and check **Bottom** for the same dates.

![Bottom Reacts for the same week shows six reactions for dogConfused, eight for dogeWave and 11 for wut.](../../assets/dashboard-bottom-reacts.png)

Of the emojis people reacted with, `:dogConfused:` had the fewest reactions. **Bottom** leaves out emojis with zero reactions. Try a longer range to see if it usually ranks near the bottom or just had a quiet week.

To see emotes with no messages, select **Show unused** on **Emotes**. Switch to **Messages + Reacts** to exclude emotes people used as reactions.

## Making room for animated emotes

Start with `/unused emotes type:animated`. If that list is empty, try `/bottom emotes type:animated`. Before replacing one, check `/top reacts type:animated` to see if it's a popular reaction.

For non-animated emojis, start with `/unused emotes type:non-animated`. Use the same `type` with `/bottom emotes` and `/top reacts`.

On the dashboard, open **Filters**. Leave **Animated** on and turn off **Non-animated** for animated emojis, or do the reverse for non-animated emojis. After switching to **Reacts**, set the filter again.
