# Your Broker Charges You. GoBull Pays You Back.

[![Competition](https://make.fun/badge/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe.svg)](https://make.fun/competitions/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe)
[![Rank](https://make.fun/badge/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe/walta-exchange/gobull-quote-20261228-akun1/rank.svg)](https://make.fun/competitions/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe)
[![Reward](https://make.fun/badge/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe/walta-exchange/gobull-quote-20261228-akun1/reward.svg)](https://make.fun/competitions/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe)

Entry for the make.fun bounty **"Quote the GoBull.ai Waitlist Post, Win on
Engagement"** ($50 pot, top 15 paid, closes 29 Dec 2026 17:00 WITA),
Account 1 (@walta-exchange).

Bounty: https://make.fun/bounty/u-mihawk-y-quote-the-gobull-ai-waitlist-post-win-on-0d4751fe

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win.

## The post

https://x.com/wantorieta15/status/2137536095873364178

A quote post of GoBull.ai's waitlist announcement
(https://x.com/GoBull_AI/status/2133902438063390896), posted from the public
account @wantorieta15 with its own 1600x900 picture attached — the same
picture is kept in this repository as `gobull-50-gambar-quote.png`. The
post's own text reads:

> Your broker charges you to trade. @GoBull_AI pays you back up to 2% in
> stock. 🐂 Stocks + crypto + prediction markets on one screen, smart money
> visible. Waitlist open, $300K in rewards — grabbing my spot early. You in?
> https://gobull.ai/waitlist/ makefun-gibbon-spoon-parka

The hook is the contrast every trader feels: the old broker takes a cut on
every trade, while GoBull.ai hands up to 2% back in stock, with stocks,
crypto and prediction markets on one screen and smart money visible. The
waitlist at https://gobull.ai/waitlist/ is open with $300K in rewards, so
the post asks the reader the only question that matters — you in?

Places go by likes + reposts + quotes on the post, read by the house after
the deadline. Organic reach only: no bought engagement, no bots, no pods.
The post and the account stay public until the results are out.

## What the program does

`main.ts` (Node 22, standard library only) reads `POST.json` from the bot
directory, checks it is a JSON object naming exactly one X post, and writes
it to `POST.json` in the output directory, unchanged apart from a trailing
newline guaranteed. Deterministic: no network, no clock, nothing outside
the repository.

## Run it locally

    MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then this directory's `POST.json`, with a trailing
newline guaranteed.

## License

MIT — see `LICENSE`.
