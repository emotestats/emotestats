---
title: Finding unused emojis
description: Free up Discord emoji slots with /unused emotes. Check when emojis were added, when they were last used and which ones people still use as reactions.
---

Run `/unused emotes` in Discord to find custom emojis nobody has used in a message or as a reaction during the selected period. For emotes people still send occasionally, try [`/bottom emotes`](/least-used-emotes/).

`/unused emotes` defaults to **Last 30 days** when available. Otherwise, it uses **All history**. The dropdown below the list only appears when more than one time range is available. With enough history, you can choose longer ranges like **Last 60 days**.

![Four unused emotes with Last 30 days selected. The open dropdown also offers Last 7 days, Last 60 days and All history.](../../assets/discord-unused.webp)

## Free up emoji slots

Check **Added** under each name before you remove unused emojis. An emote added yesterday can already appear on the 30-day list. Start with older emotes and try a longer range to see which ones stay on the list.

Need space for an animated emoji? [Filter by type](/least-used-emotes/#making-room-for-animated-emotes) to check animated and non-animated emojis separately.

### Can EmoteStats delete emojis?

No. You choose which emojis to remove in Discord.

## No unused emotes in this period

Check `type` in Discord or **Filters** on the dashboard. If every matching emote was used, try `/bottom emotes`. Compare [your least used emojis](/least-used-emotes/) with the [reaction rankings](/reactions/) for the same dates.

In Discord, even a bot can keep an emote off the list. To find emojis people didn't use, leave [**Bots** and **Integrations**](#why-do-the-lists-differ) off on the dashboard and check **Messages + Reacts**.

## On the dashboard

1. Run `/dashboard` in Discord and select **Open Dashboard**.
2. On **Emotes**, [choose a date range](/dashboard/#choosing-a-custom-range). For this example, choose **Last 7 days**.
3. Select **Show unused** and leave **Messages Only** selected.

### Which emojis should I remove?

In this [dashboard demo](https://emotestats.gg/demo) example, nobody sent `:doggoWink:` in a message from December 20 to 26. It's in the fifth row below. The demo shuffles the emojis when you reload it.

![Messages Only shows doggoWink in the fifth row. The newest addition, dogeKek, appears first.](../../assets/unused-messages.webp)

Switch to **Messages + Reacts**. `:doggoWink:` disappears because it had [33 reactions that week](/most-used-emojis/#comparing-messages-and-reactions).

![Messages + Reacts leaves out doggoWink. Both dogeKek and doge2 still show Not seen.](../../assets/unused-combined.webp)

The list starts with the newest emojis. Select **Added** to put older ones first.

- `:dogeKek:` was added on December 22, partway through the week. Give it more time.
- `:doge2:` was added on November 15 and still shows **Not seen**. Of the two, it's the better candidate to replace.

### Last used and Not seen

Close the list and [choose just December 20](/dashboard/#choosing-a-custom-range). Open **Show unused** again, select **Messages + Reacts**, then select **Last used** to sort by date.

![Unused Emotes with Messages + Reacts selected. For December 20, the list shows duckKnife last used on December 18 and Not seen for angy and doge2.](../../assets/unused-emotes.png)

Nobody sent `:duckKnife:` or reacted with it that day. **Last used** shows December 18. The [weekly graph](/dashboard/#checking-daily-usage) shows it in 35 messages from December 21 to 26. Check the end date before removing an emoji.

:::note
**Not seen** means there's no matching activity in your available history through the selected end date. People may have used the emote before EmoteStats joined your server or in a [channel the import skipped](/missing-stats/#skipped-channels-and-incomplete-imports).
:::

For [**Reactions Only**](/reactions/#finding-unused-reactions), switch to **Reacts** and open the list there.

## Why do the lists differ?

Say a bot reacts with `:duckKnife:` every day, but nobody else uses it. It can still show up as unused on your dashboard.

In Discord, `/unused emotes` includes activity from bots and integrations. To compare the two lists, choose the same time range, enable [**Bots** and **Integrations**](/usage-counts/#do-bots-and-integrations-count) under **Filters** → **Activity**, then select **Messages + Reacts**.

If more than 250 emojis match, the dashboard lists the 250 newest additions. Sorting only reorders those rows. Filter by type to narrow the list or select **Next** in `/unused emotes` to see more results.
