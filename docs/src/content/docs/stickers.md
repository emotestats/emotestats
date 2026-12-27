---
title: Checking sticker usage
description: Find your Discord server's most used, least used and unused stickers, filter for animated stickers and check when each sticker was added.
---

Run `/top stickers` in Discord to see which of your server's stickers people send most often. EmoteStats counts each sticker once per message. Stickers from other servers and Discord sticker packs are left out.

The rankings show six stickers per page by default. Use `/top stickers amount:8` to see eight at a time. To compare daily usage, run [`/graph stickers`](/usage-graphs/).

## Least used and unused stickers

Run `/bottom stickers` to see which stickers people sent the least. Stickers with zero messages are left out.

Use `/unused stickers` to find stickers nobody sent. Each result shows when the sticker was added.

`/unused stickers` defaults to **Last 30 days** when available. Otherwise, it uses **All history**. `/bottom stickers` starts with the longest available range. If both lists have dropdowns, choose the same range before comparing them.

## On the dashboard

1. Run `/dashboard` in Discord and select **Open Dashboard**.
2. Choose **Stickers** and [set the date range](/dashboard/#choosing-a-custom-range).
3. Select **Bottom** to see the stickers with the fewest messages.

![With Last 7 days selected, pikanugget appears in the fewest messages at 20, followed by otterhug with 36 and laugh with 46.](../../assets/dashboard-bottom-stickers.png)

In this [dashboard demo](https://emotestats.gg/demo) example, `pikanugget` comes first in **Bottom Stickers**. People sent it in 20 messages from December 20 to 26.

Select **Show unused** to find stickers with zero messages.

![Unused Stickers for December 20 to 26 shows otteryay added on December 22 with Not seen under Last used.](../../assets/unused-stickers.png)

Check **Added** before replacing a sticker. `otteryay` was added on December 22, two days into the week. **Not seen** means EmoteStats has no record of anyone sending it in the available history through December 26.

## Why do the lists differ?

If a bot is the only one sending a sticker, it can appear unused on your dashboard. `/unused stickers` includes bots and integrations. To compare the lists, choose the same dates and turn on [**Bots** and **Integrations**](/usage-counts/#do-bots-and-integrations-count) under **Filters** → **Activity**.

## Animated stickers

Use `/top stickers type:animated` to rank animated stickers. To find ones nobody sent, run `/unused stickers type:animated`.

On the **Stickers** tab of your [dashboard](/dashboard/), open **Filters**. Leave **Animated** on and turn off **Non-animated**. The same filter applies when you select **Show unused**.
