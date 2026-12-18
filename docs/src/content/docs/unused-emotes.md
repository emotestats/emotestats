---
title: Finding unused emotes
description: Find unused emotes in Discord and check their last use on your server's dashboard.
---

Run `/unused emotes` in Discord to find emotes nobody has used in a message or as a reaction.

EmoteStats looks back up to 30 days by default. Use the buttons below the list to change the time period. Options like **1 week** and **2 months** appear once you have enough history.

![EmoteStats lists four unused emotes in Discord, with All, 1 week and Open Dashboard buttons below the reply.](../../assets/discord-unused.webp)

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
