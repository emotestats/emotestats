---
title: Troubleshooting missing stats
description: Check your dashboard filters, channel permissions and history import when stats are missing.
---

Run `/dashboard` in Discord and select **Open Dashboard**. If you see **Reset filters**, use it first. Then [check the date range](/dashboard/#choosing-a-custom-range). The dashboard uses UTC, so the date can differ from the one you see in Discord.

## An emote is missing

Check **Emotes** if someone sent it in a message or **Reacts** if they used it as a reaction. If a bot used the emote, turn on **Bots** under **Filters** → **Activity**.

## An emote or sticker was deleted

Discord commands leave out deleted emotes and stickers. To [see their past usage](/dashboard/#deleted-emotes-and-stickers), open **Filters** on the dashboard and turn on **Deleted**.

If the dashboard says all matches were deleted, select **Show Deleted**.

## Activity is missing from one channel

Ask someone with **Manage Server** to run `/diagnostics` in Discord and find the channel.

- **No access** means EmoteStats can't see the channel. Check its **View Channel** permission.
- With **No history access**, new activity still counts. For imports, check **Read Message History**. Voice channels also require **Connect**.

Select **Refresh** after changing permissions or if the channel shows **Unverified**.

## Stats from before EmoteStats joined

Someone with **Manage Server** can run `/setup` to start or check the server's one-time import. It covers emotes and stickers from the seven days before EmoteStats joined. Reactions aren't included.

You have seven days after EmoteStats joins to start the import.
