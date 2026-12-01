# Updating the Clear Haze Exchange website

All of the site's words, links, guests and videos are in **one file: `content.js`**.
You don't need to touch the HTML, CSS or JavaScript to keep the site current.

```
website/
├─ content.js        ← edit this
├─ index.html        page skeleton (rarely changes)
├─ UPDATING.md       this guide
└─ assets/
   ├─ styles.css     look & feel (brand colours at the top)
   ├─ site.js        builds the page from content.js
   ├─ img/           photos, logo, trailer thumbnail
   └─ video/         logo animation
```

## The three rules

1. Only change text **inside the quotes**: `title: "Change this part"`.
2. Every `{ ... }` block in a list is followed by a comma, except the last one is optional.
3. Put `*asterisks*` around a word to make it light blue: `"Where's the *evidence?*"`.

If the page goes blank after an edit, a comma or quote is missing. Open the browser's
console (F12) and it will name the line, or undo your last change.

## Common jobs

**Add a YouTube episode** — in `episodes.videos`, paste a new line at the **top**
(the first video is shown large):

```js
{ youtubeId: "AbC123xyz", title: "Episode title here", label: "Season 3 · Ep 1" },
```

The ID is the part after `watch?v=` in the YouTube link. The thumbnail loads automatically.

**Put the Season 3 trailer on the page** — once it's on YouTube, set
`trailer.youtubeId` to its ID. Until then the thumbnail links to the YouTube channel.

**Add a Season 3 guest** — save a portrait photo (4:5, about 640×800) in `assets/img/`,
then copy a block in `season3Guests.guests` and change the name, title, theme, tag and
`photo: "assets/img/your-file.jpg"`. Keep faces centred in the photo; the name sits under it.

**Add a past guest** — add a line to `voices.people`:
`{ name: "Full Name", title: "Their role" },`

**Change a link** (podcast, YouTube, guest form…) — edit `links` at the top. Every
button that says `"LINK:listen"`, `"LINK:guestForm"` etc. uses those, so one change updates them all.

**New season** — update `hero.kicker`, `hero.headline`, add an item to `seasons.items`
and move `current: true` to it, then refresh `framework` and `season3Guests`.

**Re-colour** — change the values at the top of `assets/styles.css` (`--blue`, `--sky`, `--navy`…).
They match the Season 3 trailer.

## Preview your changes

Double-click `index.html` to open it in a browser, or for the exact live behaviour run
this from the `Clear Haze Exchange Intro` folder and open http://localhost:5173:

```
npx http-server website -p 5173
```

## Publishing changes (GitHub Pages)

The live site at **clear-haze.exchange** is served by GitHub Pages from the repository
**https://github.com/HazeEnt/clear-haze-exchange**. Any change saved there goes live
in about a minute.

**Easiest way, in your browser:**
1. Open https://github.com/HazeEnt/clear-haze-exchange/blob/main/content.js
2. Click the pencil icon (Edit), make your change.
3. Click **Commit changes…** → **Commit changes**. Done.

**Adding a photo:** open the `assets/img` folder on GitHub → **Add file → Upload files**,
then refer to it in `content.js` as `assets/img/your-file.jpg`.

**Or ask Claude** to make the change and publish it — it pushes the update for you.

Domain setup (GoDaddy DNS, for reference): four A records for `@` →
185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153, and a CNAME
`www` → `hazeent.github.io`. Don't remove the `CNAME` file in this repository.
