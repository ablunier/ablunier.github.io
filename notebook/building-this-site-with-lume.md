---
id: building-this-site-with-lume
lang: en
title: "Why I built my personal site with Lume instead of Astro or Next.js"
date: 2026-04-15
description: "The three rules I set for my personal site, why they point to a static site, and why a small Deno-based generator won over Astro and Next.js."
tags: [notebook]
layout: layouts/post.tsx
---

This site serves about 20 KB of HTML per page and less than 1 KB of JavaScript. It builds in under half a second and costs nothing to host.

None of that was an accident. Before writing any code I set myself three rules: **keep it simple, keep it cheap (in money and in energy), and keep it easy to maintain**. Those rules point straight at a static site. Among static site generators I picked [Lume](https://lume.land), and that choice was the most subjective part of the whole project.

## Why a static site fits a personal website

A static site is a folder of HTML, CSS and assets, generated once at build time and served as plain files. No application server renders the page and no database answers a query when someone visits.

That matches my three rules almost one to one:

- **Simple.** What gets deployed is files. If a page looks wrong, I open the HTML and review it, with no runtime state to reproduce.
- **Cheap.** GitHub Pages, Netlify, Cloudflare Pages and many others host static files for free. Each visit is a file served from a CDN rather than a process rendering a page, and that's also the ecological argument: less compute per visit, and nothing running between visits.
- **Easy to maintain.** There's no server to patch and no database to back up or migrate. If I don't touch the site for a year, it keeps working exactly as it did, and there's very little for an attacker to break.

The cost is that anything dynamic, like comments or forms, needs a third-party service or client-side JavaScript. My content has not many changes, so that's a trade I'm happy to make.

Lume's documentation has a [longer version of why to create a site with an SSG](https://lume.land/docs/overview/why-static-sites/).

## Why Lume over Astro and Next.js

There are [hundreds of generators](https://jamstack.org/generators/), so my first filter was language. I wanted to use TypeScript. That left three finalists, based on usage and previous knowledge: Lume, [Astro](https://astro.build/) and [Next.js](https://nextjs.org/).

Next.js was out first, and precisely because I already know it. It's an application framework that can also export static files, it ties you to [React](https://react.dev/), and it brings far more machinery than a personal site needs. Choosing it would have broken the "simple" rule on day one.

Astro and Lume were closer. I had no experience with either, and both looked approachable and flexible. Honestly, either would have worked.

What tipped it towards Lume were two reasons I won't pretend are objective:

- **I wanted an excuse to use Deno on something real.** I had played with [Deno](https://deno.com/) and [Bun](https://bun.com/), but never past small tests. Lume is built for Deno, so this site became the excuse.
- **Lume is made in Galicia by [Óscar Otero](https://oscarotero.com/).** Óscar is a designer and developer I consider a reference, and I was lucky enough to work with him a few years ago at A Navalla Suíza. Working with tools he designed has always been a pleasure.

## Every later decision was about owning less

Once Lume was in place, the remaining choices followed one rule: don't add anything I'll have to keep up to date.

- **Translations with the built-in plugin.** The site is in Galician and English. Lume's [multilanguage plugin](https://lume.land/plugins/multilanguage/) links the versions of each page and generates their URLs, so I didn't write any translation routing myself.
- **TSX templates, without React.** I started with [Vento](https://vento.js.org/), Lume's default template engine, then switched to TSX with the [JSX plugin](https://lume.land/plugins/jsx/), because learning a new template language was friction I didn't need. Lume renders JSX with [SSX](https://github.com/oscarotero/ssx), a small runtime that turns JSX into HTML strings. I got the syntax I already know without bringing back the React dependency I had just ruled out with Next.js.
- **Plain CSS, no framework.** There's no framework to upgrade. The [LightningCSS plugin](https://lume.land/plugins/lightningcss/) lets me write modern CSS and bundles it into about 10 KB of minified output.
- **GitHub Pages, deployed by GitHub Actions.** The repository already lives on GitHub. A short workflow runs on every push to `main` and publishes the result, so there's no second provider and no second account.

## What Deno does that npm can't

Using Deno, the biggest difference I noticed compared to npm wasn't speed or TypeScript support, although TypeScript working with no extra configuration is nice. It was how dependencies get loaded.

This whole site depends on Lume through a single line in `deno.json`:

```json
"lume/": "https://cdn.jsdelivr.net/gh/lumeland/lume@3.3.1/"
```

That URL is the whole dependency, and there's no install step and no `node_modules` folder. The same line works for any version of Lume: a stable release like this one, a development version if I swap the tag for a commit hash, or a local checkout through a `file://` path. With npm, each of those is a different workflow: a registry version, a git dependency, a link to a local folder.

The second difference is what gets downloaded. Deno fetches only the modules the code actually imports. Lume ships dozens of plugins in one place, and I only download the seven I use.

npm can't do that. The package is what you download, with all its dependencies, before anything runs, including files you'll never touch.

Permissions are the other big difference. Node has a permission model, but it's opt-in: by default, any script you run can read, write and connect to whatever it likes. Deno flips that default and makes each task declare what it may access. A build tool needs a lot, though: the `lume` task has `read`, `run`, `env`, `ffi` and `sys` fully open, plus a list of allowed network hosts. That's more explicit than npm, but it isn't a tight sandbox.

## Would I choose Lume again?

Yes, for small sites with little or no dynamic content. I wouldn't use it for something with logged-in users or a lot of data that changes on its own. That's not a flaw in Lume, it's just not what a static site is for.

The whole configuration of this site is a 30-line `_config.ts`. To try Lume yourself, run `deno run -A https://lume.land/init.ts` in an empty folder.

---

**Update, December 2026.** Deno is sunsetting after [being acquired by Cloudflare](https://deno.com/blog/cloudflare), with only one more year of maintenance planned. Óscar [ported Lume to Node and published it on npm as Lume 4](https://lume.land/blog/posts/lume-4/), and I've since upgraded this site to it. The Deno section above describes the site as it was when I first published it. There's no `deno.json` anymore, Lume and its plugins now come from npm, and the build runs on Node. The `deno run` command in the last section is also for Lume 3, so check [Lume's docs](https://lume.land/docs/) for the current way to start a project.
