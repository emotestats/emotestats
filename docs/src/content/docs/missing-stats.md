---
title: Troubleshooting missing stats
description: Check why your Discord dashboard is empty, why an emoji is missing from the rankings or why a history import skipped channels.
---

If it looks like EmoteStats is not tracking emojis, try one uploaded to your server. Standard emojis like 👍 and custom emojis from other servers don't appear in the rankings.

## No matching emotes in this period

Here, `/top emotes` shows no results because nobody has sent a custom emoji since EmoteStats joined. You can also get this reply when nothing matches your dates or filters.

![Top Emotes shows no results for All history, starting December 27. The reply says “No matching emotes in this period.”](../../assets/discord-no-emotes.png)

1. [Send a custom emoji](/#how-do-i-know-if-its-working) and run `/top emotes` again without a `type` filter. Earlier replies won't update on their own.
2. If you used the emoji as a reaction, check [`/top reacts`](/reactions/) instead.
3. Check the dates below the results. If there's a [time range dropdown](/discord-commands/#changing-the-time-range), try a longer period.
4. If the list is still empty, [check channel access](#activity-is-missing-from-one-channel).

## Why is my dashboard empty?

Run `/dashboard` in Discord and select **Open Dashboard**. If you see **It’s quiet in here**, there's no data to show yet. Send one of your server's custom emojis or stickers in Discord.

![The empty dashboard says “It’s quiet in here.” It suggests sending a server emote or sticker and checking channel access with /diagnostics.](../../assets/dashboard-quiet.png)

### How long does it take to see data?

On the **It’s quiet in here** screen, the dashboard checks for your first stats about once a minute and when you return to the tab. If it's still empty after you send an emoji, [check channel access](#activity-is-missing-from-one-channel).

If you see **Looking for your first stats**, EmoteStats is importing history. You can [check progress in Discord](#checking-import-progress).

## An emote is missing

Check **Emotes** for messages and **Reacts** for reactions. You can see **No reaction stats yet** even if people have sent that emoji in messages.

Select **Reset filters** whenever it appears, for example under **No stats match your filters**. Then [check the date range](/dashboard/#choosing-a-custom-range). The dashboard uses UTC, so the date can differ from the one you see in Discord.

Under [**Filters** → **Activity**](/usage-counts/#do-bots-and-integrations-count), turn on **Bots** to include bot messages and reactions. On **Emotes**, turn on **Integrations** for messages sent through webhooks.

## An emote or sticker was deleted

To find [an emoji or sticker you removed](/dashboard/#deleted-emotes-and-stickers), choose dates when people used it. Open **Filters** and turn on **Deleted**. Discord commands leave it out.

If the dashboard says all matches were removed, select **Show Deleted** instead.

## Activity is missing from one channel

Ask someone with **Manage Server** to run `/diagnostics` in Discord and find the channel.

- **No access** means EmoteStats can't see the channel. Check its **View Channel** permission.
- With **No history access**, new activity still counts. For imports, check **Read Message History**. Voice channels also require **Connect**.

Select **Refresh** after changing permissions or if the channel shows **Unverified**. Then send a new message with a custom emoji and run `/top emotes` again.

If you've [opted out of tracking](/privacy/#how-do-i-opt-out-of-tracking), your own messages and reactions won't count.

## Stats from before EmoteStats joined

Someone with **Manage Server** can run `/setup` to [import emote and sticker usage](/#importing-history) from the seven days before EmoteStats joined. Reactions aren't included. You can do this once per server, within seven days of adding EmoteStats.

If you see one of these messages, you haven't used your import yet.

- **No channels ready.** [Check channel permissions](#activity-is-missing-from-one-channel), then select **Refresh**.
- **Channel access changed.** Review the updated list before selecting **Import 7 Days** again.
- **The import couldn't start.** Run `/setup` to try again. If imports are unavailable, try again later.

Selecting **Cancel** closes the review without starting the import.

## Checking import progress

Select **Refresh** while the import is running. If you closed the reply, run `/setup` again to see the progress or the final result.

![Importing History shows 3 / 5 channels and threads, 1,248 emotes and 86 stickers.](../../assets/history-import.png)

The progress bar counts channels and threads separately. Two channels with three threads between them add up to five. The emote and sticker counts can keep going up while the bar stays at **3 / 5**.

If you see **No messages found for that week** and expected to see activity, select **Support Server** in the `/setup` reply.

## Skipped channels and incomplete imports

Only channels marked **Ready to import** are included. For example, if `#pets` had **No history access** when you started, its older messages won't count.

**Access changed in 1 channel** means EmoteStats lost access to a channel or thread during the import. Skipped channels count toward the total, so **Import Complete** can still show **5 / 5**.

Run `/diagnostics` to check which channels EmoteStats can see now. You can fix permissions for new activity, but you can't rerun the import to fill in the gaps.

**Import Cancelled** means EmoteStats was removed during the import. The stats it collected are saved, but the import can't resume.

If the dashboard says **The history import was incomplete**, an emoji can show zero uses even if someone sent it that week. Before you [choose which emojis to remove](/unused-emotes/#which-emojis-should-i-remove), [choose a custom range](/dashboard/#choosing-a-custom-range) starting on the first full UTC day after EmoteStats joined.
