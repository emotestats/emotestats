---
title: Checking reactions
description: Find your Discord server's most and least used reactions and see which emotes nobody used as a reaction.
---

Run `/top reacts` in Discord to see which of your server's emotes people use most as reactions. Default emoji and emotes from other servers don't appear in the reaction rankings. [Your server's 2026 Wrapped](/wrapped/#why-do-the-rankings-and-awards-differ) can give them separate awards for use in messages.

Each emote [counts once per person on each message](/usage-counts/#reactions-and-stickers). Use [`/graph reacts`](/usage-graphs/) to see how your top reactions change from day to day.

## Least used reactions

Run `/bottom reacts` to see which emotes had the fewest reactions. Emotes with no reactions are left out.

1. Run `/dashboard` in Discord and select **Open Dashboard**.
2. Choose **Reacts** and [set the same date range](/dashboard/#choosing-a-custom-range).
3. Select **Bottom** to see the least used reactions.

![The Reacts tab lists emotes from fewest to most reactions over the last 7 days. Only the top three rows are shown, with 6 for dogConfused, 8 for dogeWave and 11 for wut.](../../assets/dashboard-bottom-reacts.png)

In this [dashboard demo](https://emotestats.gg/demo) example, `:dogConfused:` comes first with six reactions from December 20 to 26.

## Finding unused reactions

In Discord, [`/unused emotes`](/unused-emotes/) checks both messages and reactions. To find emotes nobody reacted with, open **Reacts** on your dashboard, select **Show unused** and leave **Reactions Only** selected.

![Unused Reacts for December 20 to 26 with Reactions Only selected. The list includes dogeKek, doge2 and iwhen.](../../assets/unused-reacts.png)

For `:doge2:`, **Last used** says **Not seen**. EmoteStats has no record of anyone reacting with it in the available history through December 26. To include reactions from bots, turn on **Bots** under **Filters** → **Activity**.

An emote can appear here even if people sent it in messages. Switch to **Messages + Reacts** to leave out emotes they sent during the same period.

## <span id="which-emojis-are-only-used-as-reactions">Which emotes are only used as reactions?</span>

On the **Emotes** tab, select **Show unused**. An emote that appears under **Messages Only** and disappears under **Messages + Reacts** was used only as a reaction during those dates.

For example, nobody sent `:doggoWink:` that week, but it [ranked second with 33 reactions](/most-used-emojis/#comparing-messages-and-reactions).

:::note
[Importing history](/#importing-history) adds up to seven days of emote and sticker usage. It skips reactions.
:::
