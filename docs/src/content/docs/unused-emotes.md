---
title: Finding unused emojis
description: Find unused Discord emojis with /unused emotes. Check the dashboard to see when each was last sent or used as a reaction.
---

Run `/unused emotes` in Discord to find custom emojis nobody has used in a message or as a reaction. For emotes people still send occasionally, try [`/bottom emotes`](/least-used-emotes/).

`/unused emotes` defaults to **Last 30 days** when available. Otherwise, it uses **All history**. The dropdown below the list only appears when more than one time range is available. With enough history, you can choose longer ranges like **Last 60 days**.

![Four unused emotes with the time range dropdown open. Last 30 days is selected, with options for Last 7 days, Last 60 days and All history.](../../assets/discord-unused.webp)

## On the dashboard

1. Run `/dashboard` in Discord and open your server's dashboard.
2. On the **Emotes** tab, [choose a date range](/dashboard/#choosing-a-custom-range) and select **Show unused**.
3. Switch from **Messages Only** to **Messages + Reacts** to include reactions.
4. Select **Last used** to sort the list by date.

![Unused Emotes with Messages + Reacts selected. For December 20, the list shows duckKnife last used on December 18 and Not seen for angy and doge2.](../../assets/unused-emotes.png)

In this [dashboard demo](https://emotestats.gg/demo) example, nobody sent `:duckKnife:` or reacted with it on December 20. **Last used** shows December 18. The [weekly graph](/dashboard/#checking-daily-usage) shows it in 35 messages over the next six days.

:::note
**Not seen** means there's no matching activity in your available history through the selected end date. People may have used the emote before EmoteStats joined your server or in a [channel the import skipped](/missing-stats/#skipped-channels-and-incomplete-imports).
:::

To check just reactions, use [**Reactions Only**](/reactions/#finding-unused-reactions) on the **Reacts** tab.

## Why do the lists differ?

Say a bot reacts with `:duckKnife:` every day, but nobody else uses it. It can still show up as unused on your dashboard.

In Discord, `/unused emotes` includes activity from bots and integrations. To compare the two lists, choose the same time range, enable [**Bots** and **Integrations**](/usage-counts/#do-bots-and-integrations-count) under **Filters** → **Activity**, then select **Messages + Reacts**.
