---
title: Graphing emote usage
description: Graph your Discord server's most used emotes, reactions and stickers. Compare daily counts with cumulative totals and see when an emote took the lead.
---

Run `/graph emotes` in Discord to see how your server's emote usage changes over time. By default, each line shows the daily message count for one of your [top 10 emotes](/most-used-emojis/).

- Use `/graph reacts` to compare your [most used reactions](/reactions/).
- Use `/graph stickers` to track your [most used stickers](/stickers/).

All three commands start with the longest available period. Once you have a week of stats, choose **Last 7 days** from the [dropdown below the graph](/discord-commands/#changing-the-time-range).

## Reading the graph

**Daily** is the default. Read the dots from left to right, one per day. The last dot shows today's activity since midnight UTC.

Match the color around each emote below the graph to its line. In this example, the red line shows `:tiredCat:`. Both graphs use the same week as the [dashboard guide](/dashboard/#reading-the-rankings), December 20 to 26.

![Daily message counts for the last seven days. The red line for tiredCat peaks at 21 messages on December 25 and drops to 5 on December 26.](../../assets/discord-graph.webp)

`:tiredCat:` appeared in **21 messages** on December 25 and **5** the next day. Sending it three times in one message [counts once](/usage-counts/).

## Daily vs. cumulative

Run `/graph emotes mode:cumulative` and choose **Last 7 days** again. **Cumulative** shows a running total for each emote, starting on the first day you selected. You can set `mode` to **Cumulative** for reactions and stickers too.

![Cumulative totals for the same week. The red line for tiredCat overtakes the orange line for angeryDoge and finishes at 64 messages.](../../assets/discord-graph-cumulative.webp)

`:angeryDoge:` led for the first five days. On December 25, `:tiredCat:` went from 38 messages to 59 and took the lead.

| `:tiredCat:` | Daily | Cumulative |
| --- | ---: | ---: |
| December 24 | 4 | 38 |
| December 25 | 21 | 59 |
| December 26 | 5 | 64 |

Even though daily usage fell on December 26, the five new messages brought the total from 59 to 64. The last point matches the total in `/top emotes` for the same dates.

## <span id="why-did-an-emoji-disappear-from-the-graph">Why did an emote disappear from the graph?</span>

EmoteStats picks up to ten emotes based on their totals for the whole period. When you change dates, check the names below the graph again. The top ten and their colors can change.

For example, `:catScream:` ranked seventh with 89 messages over two weeks. It dropped to 15th with 21 messages in the last seven days, so it's missing from both graphs above.

Run `/graph emotes type:animated` and choose **Last 7 days** again. EmoteStats filters for animated emotes before picking the top ten. With that filter, `:catScream:` ranks third.

`/graph` leaves out deleted emotes. To see their past usage, [turn on **Deleted** on the dashboard](/dashboard/#deleted-emotes-and-stickers).

## <span id="can-i-graph-a-specific-emoji">Can I graph a specific emote?</span>

You can't pick an individual emote with `/graph`. To check its daily counts, run `/dashboard` and select **Open Dashboard**.

1. On **Emotes**, choose **Last 7 days** and [expand the graph](/dashboard/#checking-daily-usage).
2. If more than ten emotes were used, choose **All** to see up to the top 25. Select an emote's name to pin its line.
3. Drag across the graph or use the left and right arrow keys to check each day.

![All selected on the dashboard with catScream pinned. The tooltip shows 8 messages on December 20.](../../assets/dashboard-graph.png)

Here, `:catScream:` appeared in eight messages on December 20 and none on December 24 or 25.

For an emote outside the top 25, try **Bottom 10**. If it's in neither group, [check a single day](/dashboard/#choosing-a-custom-range) in the rankings. If nobody sent it during those dates, [check the unused list](/unused-emotes/#on-the-dashboard).
