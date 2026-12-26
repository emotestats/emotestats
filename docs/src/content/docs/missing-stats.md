---
title: Troubleshooting missing stats
description: Find missing emojis and stickers, check channel permissions and see why a Discord history import skipped channels or stopped early.
---

Run `/dashboard` in Discord and select **Open Dashboard**. If you see **Reset filters**, use it first. Then [check the date range](/dashboard/#choosing-a-custom-range). The dashboard uses UTC, so the date can differ from the one you see in Discord.

## An emote is missing

Check **Emotes** if someone sent it in a message or **Reacts** if they used it as a reaction.

Under [**Filters** → **Activity**](/usage-counts/#do-bots-and-integrations-count), turn on **Bots** to include bot messages and reactions. On **Emotes**, turn on **Integrations** for messages sent through webhooks.

## An emote or sticker was deleted

To find [an emoji or sticker you removed](/dashboard/#deleted-emotes-and-stickers), choose dates when people used it. Open **Filters** and turn on **Deleted**. Discord commands leave it out.

If the dashboard says all matches were removed, select **Show Deleted** instead.

## Activity is missing from one channel

Ask someone with **Manage Server** to run `/diagnostics` in Discord and find the channel.

- **No access** means EmoteStats can't see the channel. Check its **View Channel** permission.
- With **No history access**, new activity still counts. For imports, check **Read Message History**. Voice channels also require **Connect**.

Select **Refresh** after changing permissions or if the channel shows **Unverified**.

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

If the dashboard says **The history import was incomplete**, an emote may look unused even if someone sent it that week. To [check unused emotes](/unused-emotes/#on-the-dashboard) without the imported week, [choose a custom range](/dashboard/#choosing-a-custom-range) starting on the first full UTC day after EmoteStats joined.
