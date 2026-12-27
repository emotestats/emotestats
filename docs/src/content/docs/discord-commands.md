---
title: How to use Discord commands
description: Find EmoteStats slash commands with /help, change the time range, see more results and get the buttons back when they disappear.
---

Type `/help` in a channel on your Discord server, choose **EmoteStats** and send the command. Only you can see the reply. If you have **Manage Server**, you'll also see **Manager Only**.

![The /help reply groups commands by Emotes, Stickers and Reactions. Manager Only lists commands for checking which channels the bot can see and importing the week before it joined.](../../assets/discord-help.png)

## Choosing a command

To see which emotes people send most often, type `/top` and choose **emotes**.

| To find | Run |
| --- | --- |
| Top emotes | [`/top emotes`](/most-used-emojis/) |
| Top reactions | [`/top reacts`](/reactions/) |
| Top stickers | [`/top stickers`](/stickers/) |
| Least used emotes | [`/bottom emotes`](/least-used-emotes/) |
| Unused emotes | [`/unused emotes`](/unused-emotes/) |
| Daily emote usage | [`/graph emotes`](/usage-graphs/) |

You can use `/top`, `/bottom` and `/graph` with **emotes**, **reacts** or **stickers**. `/unused` checks **emotes** or **stickers**. To find [unused reactions](/reactions/#finding-unused-reactions), use the dashboard.

Run `/dashboard` to open [your server's dashboard](/dashboard/). If the reply includes **Open 2026 Wrapped**, select it to [see your recap](/wrapped/).

## Changing the time range

1. Run `/top emotes`. It starts with the longest available time range.
2. Once you have a week of stats, choose **Last 7 days** from the dropdown below the rankings.
3. Select **Next** if there are more than ten results.

![Top Emotes shows ranks 11 to 13 with Last 7 days selected in the time range dropdown. The Previous button is available and Next is disabled.](../../assets/discord-command-controls.png)

In this example, people sent 13 different emotes that week. **Previous** takes you back to the first ten. Changing the time range also takes you back to the first page.

## Showing more results

To see all 13 emotes on one page, choose `/top emotes` and set `amount` to `13` before sending. Select **Last 7 days** again in the new reply.

Set `type` to **Animated** to show only animated emotes. You can use both options together. For example, `/top emotes type:animated amount:25` shows up to 25 animated emotes per page.

For `/top` and `/bottom`, you can choose 10 to 25 emotes or reactions per page, or 1 to 8 stickers. Both commands show up to 100 results across all pages.

For the full list, run `/dashboard`, select **Open Dashboard** and [expand the rankings](/dashboard/#when-was-an-emote-last-used). Check that the dates and filters match.

## Why can't I change the time range?

The dropdown only appears when there's more than one range to choose from. For specific dates, [choose a custom range on the dashboard](/dashboard/#choosing-a-custom-range).

For stats older than 90 days, run `/premium` to [check whether your server has Premium](/premium/).

Only the person who ran the command can change the time range or use **Previous** and **Next**. Those controls disappear after **two minutes**. Run the command yourself to bring them back.

If the reply includes **Open 2026 Wrapped**, anyone who can see the reply can still [open the recap](/wrapped/) after those controls disappear.

## Who can see my commands?

Results from `/top`, `/bottom`, `/unused`, `/graph` and `/dashboard` are public in the channel where you run them. Replies to other EmoteStats commands are private. Only you can see them.

## Why is a command not working?

Run `/ping` to check whether EmoteStats responds. Only you can see the **Pong!** reply. If there's no reply or the original command still fails, [contact support](https://emotestats.gg/support) and mention which command you tried.

If the reply says [**No matching emotes in this period**](/missing-stats/#no-matching-emotes-in-this-period), check the dates and filters. For [activity missing from one channel](/missing-stats/#activity-is-missing-from-one-channel), ask someone with **Manage Server** to run `/diagnostics`. You only need [`/setup`](/#importing-history) to import earlier activity.

[View all commands](https://emotestats.gg/commands)
