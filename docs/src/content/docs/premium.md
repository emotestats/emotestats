---
title: Premium and history retention
description: See Discord emote stats older than 90 days, activate EmoteStats Premium on up to three servers and find out what happens to your history if you cancel.
---

EmoteStats Premium lets you see stats older than **90 days** on up to **three servers** per subscription. Run `/premium` in Discord to check whether your server has Premium. Only you can see the reply.

## Free vs. Premium

How far back can you look, and how long does EmoteStats keep your stats?

- **Free** shows the last **90 days** of emote, sticker and reaction stats. EmoteStats keeps up to **12 months** of stats.
- **Premium** shows all saved history. EmoteStats keeps stats older than 12 months while Premium is active. Anyone with [access to the dashboard](/privacy/) can see them.

**Can I see stats from before I subscribed?** Yes. If EmoteStats started tracking your server in June and you activate Premium in December, you can see June's stats again even though they're more than 90 days old.

Premium can't recover deleted stats or fill gaps in tracking. To add emote and sticker usage from the week before EmoteStats joined, [run `/setup`](/#importing-history) within seven days of adding it. You can do this once per server. It skips reactions.

## How do I activate Premium?

If EmoteStats hasn't joined yet, [add it to your server](/#adding-emotestats) first.

1. Run `/premium` in the server you want to cover. If you see **EmoteStats Premium Active**, choose **Open Dashboard**. You don't need another subscription.
2. If you see **Buy on Discord** and haven't subscribed yet, [get Premium](https://emotestats.gg/premium). You'll see your monthly price at checkout. Run `/premium` again with the Discord account connected to your subscription.
3. Choose **Activate Premium** to use an open slot. Each slot covers one server.

![The private /premium reply in the Demo server shows 1/3 slots used. Activate Premium and 1. Dog Park are separate buttons.](../../assets/premium-activate.png)

Here, **Dog Park** already has Premium. Choosing **Activate Premium** adds **Demo** and keeps Dog Park covered. The reply changes to **EmoteStats Premium Unlocked** and shows **2/3 slots used**.

![EmoteStats Premium Unlocked confirms Demo has Premium. Open Dashboard, Support Server and Remove Premium are below the reply.](../../assets/premium-unlocked.png)

Repeat these steps in each server you want to cover.

## How do I see stats older than 90 days?

Select **Open Dashboard** in the reply. Open the calendar next to **Filters** and choose **All history**.

![Demo's dashboard with All history selected. The dates run from June 1 to December 26 and tiredCat leads with 64 messages.](../../assets/dashboard-premium.webp)

On the **Demo** server, `:tiredCat:` appeared in 32 messages over the **Last 90 days**. With **All history** selected, the count rises to **64**. To check June alone, [choose a custom range](/dashboard/#choosing-a-custom-range).

In Discord, run `/top emotes` to see the rankings for the longest period you can view. With enough history, the [time range dropdown](/discord-commands/#changing-the-time-range) also offers **Last 6 months**, **Last 12 months** and **Last 2 years**. [`/unused emotes`](/unused-emotes/) still starts with **Last 30 days** when possible.

## Moving Premium to another server

Run `/premium` in the **new server**. Select the server you want to move a slot from. If all your slots are in use, you'll see the server names without an **Activate Premium** button.

In the first example, choosing **1. Dog Park** instead of **Activate Premium** brings up this confirmation.

![Move Premium shows Dog Park to Demo, the source server ID and a warning about permanently deleting stats older than 12 months.](../../assets/premium-move.png)

:::caution
Moving or removing a slot immediately returns the previous server to the 90-day viewing limit. Stats older than 12 months will be permanently deleted. Stats don't move between servers.
:::

Check the server names and the source server ID before selecting **Move Premium**. Choose **Go Back** to keep the slot on Dog Park.

## How do I remove Premium or cancel my subscription?

**To free up a slot**, run `/premium` in the server you want to remove it from. Select **Remove Premium**, then review the history warning. Choose **Remove now** to reuse the slot immediately or **Keep Premium** to back out.

**To stop renewal**, cancel your subscription where you bought it. Discord and Patreon bill separately. Moving a slot, freeing it up or removing EmoteStats from your server doesn't cancel billing.

Premium normally stays active through the end of the [paid period](https://emotestats.gg/terms-of-service#section-5). If your server lost Premium, only the last 90 days are visible. EmoteStats permanently deletes stats older than 12 months.

## Why isn't Premium working?

- **Already subscribed?** If you see **Buy on Discord**, check your Discord account before buying again. Patreon subscribers need to link their Discord account. If **Link Discord and Patreon** is missing from the [Premium page](https://emotestats.gg/premium), [contact support](https://emotestats.gg/support).
- **Buttons disappeared?** Run `/premium` again. The controls expire after two minutes.
- **EmoteStats Premium Active** without **Remove Premium**? Only the subscriber can manage that slot. If a Patreon renewal failed, you can't change servers during the payment grace period.
- **EmoteStats Premium Updating** means a previous slot is still being freed. Try again in a few minutes.
- **EmoteStats Premium Unavailable** means EmoteStats couldn't verify your subscription. Your slots haven't changed. Try again in a moment.
- **No All history option?** The dashboard only offers it when you have older [saved stats](/dashboard/#available-history). Keep EmoteStats installed to view history beyond 90 days.
