---
title: Using the dashboard
description: See when a Discord emote was last used, read usage percentages and daily trends, and check past stats for deleted emotes and stickers.
---

Run `/dashboard` in your Discord server and select **Open Dashboard**. Anyone with your server's ID can [view its stats](/privacy/).

Choose **Emotes** for messages, **Reacts** for [reactions](/reactions/) or **Stickers** for [sticker usage](/stickers/). Use the calendar next to **Filters** to choose a date range.

If you see a gift on your server dashboard, select [**Open 2026 Wrapped**](/wrapped/) for your recap.

## Reading the rankings

On **Emotes**, choose **Last 7 days** once you have a week of stats. Switch from **List** to **Grid** to see more emotes at once. Both views use the same order.

![The Emotes tab with Last 7 days and Grid selected. Top Emotes shows tiredCat first with 64 messages and duckKnife seventh with 35.](../../assets/dashboard.png)

In this [dashboard demo](https://emotestats.gg/demo) example, `:tiredCat:` led the week with 64 messages. The sample emotes change when you reload the demo.

Choose **Bottom** for the [least used emotes](/least-used-emotes/) people still send.

## <span id="when-was-an-emoji-last-used">When was an emote last used?</span>

In **List** view, select **Expand rankings** (the diagonal arrows next to **Grid**). If **Added**, **Last used** and **Share** don't fit on your phone, try turning it sideways.

![The expanded Top Emotes list shows duckKnife in seventh place, added November 16, 2025 and last used December 26, 2026. Its share is 6.15%.](../../assets/dashboard-rankings.png)

In the rankings, **Last used** shows the latest use within your dates and filters. For `:duckKnife:`, that's December 26, 2026. Check reactions separately on **Reacts**.

If nobody used it then, [**Show unused**](/unused-emotes/#on-the-dashboard) can show an earlier **Last used** date.

Dates and filters still work in expanded panels. Select **Back to Dashboard** (**Back** on phones) or press **Esc** to return.

## What does Share mean?

**Share** is each emote's percentage of the total for your dates and filters. Expand **Top Emotes %** and select an emote in the breakdown to highlight its slice.

![The expanded percentage chart highlights duckKnife with 35 messages and a 6.2% share.](../../assets/dashboard-share.png)

The counts for all 19 emotes add up to 569. A message with both `:duckKnife:` and `:tiredCat:` adds one to each emote's count.

For `:duckKnife:`, 35 out of 569 gives **6.15%** in the list. The chart rounds that to **6.2%**.

The chart groups emotes outside the top 20 under **Other Emotes**. Check the expanded list for their individual shares.

## Checking daily usage

Expand **Top Emote Trends**. Select an emote's name below the graph to pin its line. Drag across the graph or use the left and right arrow keys to see how often it was used each day. Select the name again to unpin it.

![The expanded trends chart shows duckKnife pinned, with 14 messages on December 23.](../../assets/dashboard-trends.png)

From December 20 to 26, `:duckKnife:` appeared in 35 messages, including 14 on December 23 and none on December 20.

When more than ten emotes were used, the graph starts on **Top 10**. Choose **Bottom 10** for the least used or **All** for up to the top 25. Switching to **Bottom** in the rankings doesn't change the graph.

For emotes outside both groups, [check the expanded list](#when-was-an-emote-last-used) for totals and last use.

## <span id="counting-repeated-emojis">Counting repeated emotes</span>

On **Emotes**, open **Filters**. Under **Metric**, switch from **Messages** to **Count** to [include repeats](/usage-counts/).

![The Emotes filters with Count selected under Metric. Both animation types are on and Deleted, Bots and Integrations are off.](../../assets/dashboard-filters.png)

That week, `:duckKnife:` appeared **45 times** in **35 messages**. Counting repeats moves it from seventh to tenth. On wider screens, the expanded list shows **Occurrences**.

Under **Activity**, you can also [include bots and integrations](/usage-counts/#do-bots-and-integrations-count).

## Choosing a custom range

1. Open the calendar next to **Filters** and choose **Custom range**.
2. Set **From (UTC)** and **To (UTC)**. To check a single day, enter the same date in both fields.
3. Select **Apply**. The dashboard includes both the start and end dates.

With December 20 in both fields, you can check [which emotes went unused](/unused-emotes/#on-the-dashboard) that day.

![The time range menu with December 20, 2026 in both date fields and Apply below them.](../../assets/dashboard-dates.png)

Days start at midnight UTC. If you're five hours behind UTC, a message sent at 8 PM on December 19 counts toward December 20.

## Available history

In this example, **Since Added** covers the two weeks since EmoteStats joined. **Last 30 days** and **Last 90 days** are grayed out until there's enough history.

If you [import history](/#importing-history), **Available history** can start up to seven days earlier on **Emotes** and **Stickers**. The import skips reactions, so **Reacts** can still show **Since Added**.

Free servers can view up to 90 days of stats. If your server has [Premium](/premium/) and older stats are available, choose **All history** to see everything EmoteStats has saved.

## Deleted emotes and stickers

Discord commands leave out deleted emotes and stickers. The dashboard shows their stats for dates within your server's [available history](#available-history).

1. Choose **Emotes** for messages or **Reacts** for reactions. For a deleted sticker, choose **Stickers**.
2. [Choose a date range](#choosing-a-custom-range) when people used them.
3. Open **Filters** and turn on **Deleted** to include them in the rankings and charts.

With **Since Added** selected, `:popCat:` ranks first with 125 messages, most recently on December 25.

![The expanded Top Emotes list shows a red Deleted label next to popCat in first place.](../../assets/dashboard-deleted.webp)

If you upload another emote or sticker with the same name, EmoteStats tracks it separately. Look for the **Deleted** label on the original.
