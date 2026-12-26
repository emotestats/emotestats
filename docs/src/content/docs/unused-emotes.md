---
title: Finding unused emotes
description: Find unused emotes in Discord and check their last use on your server's dashboard.
---

Run `/unused emotes` in Discord to find emotes nobody has used in a message or as a reaction. For emotes people still send occasionally, try [`/bottom emotes`](/least-used-emotes/).

EmoteStats looks back up to 30 days by default. The dropdown below the list only appears when more than one time range is available. With enough history, you can choose longer ranges like **Last 60 days**.

![Four unused emotes with the time range dropdown open. Last 30 days is selected, with options for Last 7 days, Last 60 days and All history.](../../assets/discord-unused.webp)

## On the dashboard

1. Run `/dashboard` in Discord and open your server's dashboard.
2. On the **Emotes** tab, choose a time range and select **Show unused**.
3. Switch from **Messages Only** to **Messages + Reacts** to include reactions.
4. Select **Last used** to sort the list by date.

![Unused Emotes with Messages + Reacts selected. The last use of duckKnife was December 17, and the other emotes show Not seen.](../../assets/unused-emotes.png)

In this example from the [dashboard demo](https://emotestats.gg/demo), `:duckKnife:` was last used on December 17. It shows up as unused because we're only looking at December 18.

:::note
**Not seen** means there's no matching activity in your available history through the selected end date. People may have used the emote before EmoteStats joined your server.
:::

## Why do the lists differ?

Say a bot reacts with `:duckKnife:` every day, but nobody else uses it. It can still show up as unused on your dashboard.

In Discord, `/unused emotes` includes activity from bots and integrations. To compare the two lists, choose the same time range, enable **Bots** and **Integrations** under **Filters** → **Activity**, then select **Messages + Reacts**.
