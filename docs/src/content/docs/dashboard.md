---
title: Using the dashboard
description: Check daily usage, choose a custom date range and find past stats for deleted emojis and stickers on your Discord server.
---

Run `/dashboard` in your Discord server and select **Open Dashboard**. Anyone with your server's ID can [view its stats](/privacy/).

You can also try the [dashboard demo](https://emotestats.gg/demo). The sample emotes change each time you load it.

Choose **Emotes**, **Reacts** or **Stickers**, then use the calendar next to **Filters** to set the date range for the rankings and charts.

## Checking daily usage

On the **Emotes** tab, choose **Last 7 days** once you have a week of stats. Select an emote's name below **Top Emote Trends** to highlight its line. Drag across the graph to see how many messages included it each day.

![The weekly rankings show duckKnife in seventh place with 35 messages. The graph highlights 14 messages on December 23.](../../assets/dashboard.png)

People sent `:duckKnife:` in 35 messages from December 20 to 26. It appeared in 14 messages on December 23 and none on December 20.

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

Free servers can view up to 90 days of stats. If your server has Premium and older stats are available, choose **All history** to see everything EmoteStats has saved.

## Deleted emotes and stickers

Discord commands leave out deleted emojis and stickers. The dashboard shows their stats for dates within your server's [available history](#available-history).

1. Choose **Emotes** for emojis sent in chat, **Reacts** for reactions or **Stickers** for stickers.
2. [Choose a date range](#choosing-a-custom-range) when people used them.
3. Open **Filters** and turn on **Deleted** to include them in the rankings and charts.

With **Since Added** selected, `:popCat:` ranks first with 125 messages, most recently on December 25.

![The expanded Top Emotes list shows a red Deleted label next to popCat in first place.](../../assets/dashboard-deleted.webp)

If you upload another emoji or sticker with the same name, EmoteStats tracks it separately. Look for the **Deleted** label on the original.
