---
title: Privacy and tracking
description: Find out who can see your Discord server's stats, what EmoteStats records and how to opt out of tracking across all servers.
---

Anyone with your Discord server's ID can view its [dashboard](/dashboard/) without joining the server or signing in. You can [opt out of tracking](#how-do-i-opt-out-of-tracking) in Discord.

## <span id="can-i-see-who-used-an-emoji">Can I see who used an emote?</span>

No. [`/top emotes`](/most-used-emojis/), the dashboard and the public API show server totals. In the [dashboard example](/dashboard/#checking-daily-usage), `:duckKnife:` appeared in 35 messages from December 20 to 26. You can't see who sent it. The regular rankings don't break down those 35 messages by channel.

## Does EmoteStats store my messages?

EmoteStats reads messages and edits in channels it can access. It doesn't store message content or attachments for analytics. Direct messages don't count toward server stats.

EmoteStats records when and where you use emotes, stickers and reactions, along with the associated Discord user and message IDs. [How long EmoteStats keeps stats](/premium/#free-vs-premium) depends on your server's plan.

## Do private channels count?

Yes. If EmoteStats can see a private channel, activity there can count toward public server totals. To exclude future activity from a channel, turn off **View Channel** for EmoteStats there.

Someone with **Manage Server** can run `/diagnostics` to check. In the [channel access example](/#checking-channel-access), `#mods` shows **No access**, so it's excluded. `#pets` shows **No history access**, so new activity still counts.

## How do I opt out of tracking?

Run `/opt-out` once in any Discord server with EmoteStats. Only you can see the reply. The setting applies to your account across **all servers**, including Premium servers.

When you see **Tracking OFF**, EmoteStats stops recording your emote, sticker, reaction and personal command activity. Earlier counts stay in the totals.

![Tracking OFF confirms that future activity won't be recorded and previously counted activity stays in statistics.](../../assets/tracking-off.png)

**Don't run `/opt-out` just to check.** Each use switches tracking on or off. If EmoteStats can't confirm whether your setting changed, email [support@emotestats.gg](mailto:support@emotestats.gg) before trying again.

## How do I turn tracking back on?

Run `/opt-out` again. **Tracking ON** means EmoteStats counts new activity from then on. It won't add activity from the time tracking was off.

![Tracking ON confirms that tracking has resumed and skipped activity won't be added later.](../../assets/tracking-on.png)

Say you were the only person who used `:duckKnife:` on Monday and your tracking was off. It can still show up as [unused on Monday](/unused-emotes/#on-the-dashboard) after you turn tracking back on.

## How do I delete my data?

Opting out or leaving a server doesn't erase past activity. To request deletion, email [support@emotestats.gg](mailto:support@emotestats.gg). You don't need to be a server admin or join the support server. See the [Privacy Policy](https://emotestats.gg/privacy-policy#section-5) for details.
