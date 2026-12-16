# codercor.com

Source for [Mustafa Çor's portfolio](https://codercor.com). Cloudflare Workers serves the contents of [site/](site/) as static assets. The site has no build step.

## Preview a change

Edit [site/index.html](site/index.html), then serve the same directory that Cloudflare publishes.

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory site
```

Open [localhost:4173](http://localhost:4173) to review the page and its project links.

## Publishing

[wrangler.jsonc](wrangler.jsonc) sets the asset directory and Worker name. The maintainer can publish from the repository root with `npx wrangler deploy` after confirming the target account.

[GitHub profile](https://github.com/codercor) · [Portfolio](https://codercor.com)
