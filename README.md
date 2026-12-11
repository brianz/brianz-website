# brianz.bz

Personal site for Brian Zambrano. Astro (static output) + Svelte 5 islands, laid out like an EventStorming wall.

## Develop

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # type-checks, then builds to dist/
npm run preview    # serves dist/
```

Requires Node 22.23.4+ (`.nvmrc` pins 24).

## Edit content

Almost everything lives in `src/data/site.ts`:

| What | Export |
| --- | --- |
| Hero problem stickies (pink) | `hotspots` |
| Timeline events (orange), by year and lane | `timeline` |
| "How I think" rows (policy, body, outcomes, proof links) | `practices` |
| Talks (add `youtube` ID to make one playable) | `talks` |
| Book and blog links | `writing` |
| RoastLog / PickleCraft cards, incl. dashed placeholders | `products` |

For a new playable talk, also drop its thumbnail at `src/assets/talks/<youtubeId>.jpg`
(e.g. `curl -o src/assets/talks/ID.jpg https://i.ytimg.com/vi/ID/maxresdefault.jpg`).

Photos live in `src/assets/photos/`. Strip location metadata before adding new ones:
`ffmpeg -i in.jpeg -map_metadata -1 -q:v 2 out.jpg`.

The email address is never written into the HTML: `src/lib/contact.ts` assembles it in the browser at click time.

## Deploy (AWS Amplify Hosting)

1. Push this repo to GitHub.
2. Amplify console → *Create new app* → GitHub → pick the repo and branch. `amplify.yml` is picked up automatically.
3. *Hosting → Custom domains → Add domain* → `brianz.bz`. With the zone in Route 53, Amplify creates the records and the certificate for you. Add `www` as a redirect to the apex.
4. Every push to the branch redeploys. Other branches can be connected for previews.

Optional analytics: create a free Cloudflare Web Analytics site, then set `PUBLIC_CF_ANALYTICS_TOKEN` in Amplify → *Environment variables* and redeploy.

GitHub Pages also works (the output is plain static files): use the official `withastro/action` workflow and point the apex A/AAAA records at GitHub.

## Design records

- `PRODUCT.md`: positioning, audience, evidence, constraints.
- `DESIGN.md` and `.impeccable/`: the visual system and direction (EventStorming notation: orange = what happened, blue = what you can do, yellow = who, lilac = how I think, green = proof, pink = hard problems).
