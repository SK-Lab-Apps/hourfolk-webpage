# The six screenshots of the app

The pictures in `src/assets/screenshots/` are whole screens of the app, taken on 2026-12-31 by running
the app itself on a Windows PC, where there is no iPhone simulator. This folder holds what was used, so
that they can be taken again when the app's look changes.

When you have screenshots from a real iPhone or from the simulator (the App Store listing needs those
anyway), they are the better pictures: save them over these under the same names. See "What these are
not" below.

## What they are

The app's own code and art, running as its web build in a headless browser sized as the 6.9-inch iPhone
the App Store asks for: 440 by 956 points at three pixels to the point, which is 1320 by 2868. Nothing
is drawn over a picture and nothing is cut out of one.

The village is one the app's made-up player lived in for a month (`scripts/soak.ts` in the app: real
folk, real sessions, every rule held), then arranged the way a person would arrange it, through the
app's own rule for what may stand where (`arrange.ts` here, which says exactly what was changed and
what was left alone). The app opens that village, checks it as it checks any save, and lives the hours
since on it. Picture 3 is the payday of a real 25-minute session, waited out to its end, and picture 6
the stats screen after it. Picture 2 is the third minute of another one. Pictures 1, 4 and 5 are from
before either, which is why they show 2,698 Glow and payday shows 685 more.

## What these are not

- **Not an iPhone's screen.** There is no status bar (no clock, no battery): that band at the top is
  empty sky. The plain text is in this PC's system typeface (Segoe UI), where an iPhone uses San
  Francisco. The pixel face and all the art are the same.
- **Not usable for the App Store listing**, for the same reasons. Apple wants the device's own screen.

## The rules that matter here

- **The work folder is outside the site and outside the app.** The exported build holds a copy of the
  app's art, which the licence of the art packs does not allow to be passed on. It must never be
  inside either repository (`drive.mjs` refuses a work folder that is), and it is deleted when the
  pictures are done. Only the finished whole screenshots come into the site.
- **The build is made without the analytics key** (`EXPO_NO_DOTENV=1`), so the made-up sessions are not
  reported to PostHog as real ones, and the browser is started so that no name outside this machine
  resolves. Check the build before using it: the `grep` under step 1 must print nothing.
- **No debug controls in a picture.** An exported build has none (the app's `src/ui/debug/tools.ts`).
  The development server has, in a corner of lantern mode: do not take pictures from it.
- **Nothing in the app's folder is edited.** Building and running it leaves only what its own
  `.gitignore` already covers. `git status --porcelain` there prints nothing before and after.
- **Mute.** The app's driver starts the browser muted. Anything else that drives a browser here must too.

## Taking them again

In Git Bash, from the site's folder. `APP` and `SITE` are the two repositories; `WORK` is a new folder
outside both.

```sh
SITE="$(pwd)"
APP="$(cd ../hourfolk && pwd)"
WORK="$TEMP/hourfolk-app-screens"

# 1. The app's web build, without the analytics key. About a minute.
(cd "$APP" && EXPO_NO_DOTENV=1 npx expo export --platform web --output-dir "$WORK/app-web")
grep -l "phc_" "$WORK"/app-web/_expo/static/js/web/*.js   # must print nothing

# 2. The village: a month lived by made-up player 36, then arranged. About two minutes.
(cd "$APP" && npx tsx scripts/soak.ts --from 36 --players 1 --days 30 --keep "$WORK/lived.json")
(cd "$APP" && npx tsx "$SITE/scripts/app-screens/arrange.ts" "$WORK/lived.json" "$WORK/village.json")

# 3. Serve the build to this machine only (leave it running; stop it by its process number when done).
node "$SITE/scripts/app-screens/serve.mjs" "$WORK/app-web" 8123 &

# 4. Home, a villager's card and the shop. Under a minute.
node "$SITE/scripts/app-screens/drive.mjs" "$WORK" --size=440x956 --scale=3 --patient=8000 \
  goto:http://localhost:8123/ wait:3000 storage:village.json reload "click:Back to the village" wait:6000 \
  shot:out/1-home.png \
  click:Shop wait:1500 click:Fun wait:3500 shot:out/5-shop.png click:Close wait:1000 \
  background wait:300 foreground \
  "tapat:(()=>{const s=JSON.parse(localStorage['hourfolk.snapshot']);const v=s.sim.villagers.find(v=>v.name==='Barley');return {x:-206.67+v.x*21.333,y:51.33+(v.y-0.5)*21.333}})()" \
  wait:3500 shot:out/4-villager.png

# 5. A 25-minute session, waited out: lantern mode a few minutes in, payday as the motes fly, then Stats.
node "$SITE/scripts/app-screens/drive.mjs" "$WORK" --size=440x956 --scale=3 --patient=8000 \
  goto:http://localhost:8123/ wait:3000 storage:village.json reload "click:Back to the village" wait:3000 \
  click:Shop wait:2500 click:Close wait:800 \
  "click:Light the lantern" wait:1500 click:Begin \
  wait:150000 shot:out/2-lantern.png \
  "until:1500000:The lantern burned bright today" \
  shot:out/3-payday-a.png shot:out/3-payday-b.png shot:out/3-payday-c.png shot:out/3-payday-d.png shot:out/3-payday-e.png \
  wait:4000 shot:out/3-payday-card.png \
  "click:Back to the village" wait:5000 click:Menu wait:1200 click:Stats wait:3000 shot:out/6-stats.png
```

Then look at every picture in `$WORK/out/` before taking it. Bring each of the six into the site with

```sh
cd "$SITE" && bun scripts/app-screens/take-in.ts "$WORK/out/1-home.png" 1    # and so on, 1 to 6
```

which saves it under the name `src/content/screens.ts` gives that number, packed small, and checks
that the copy has the very pixels of the picture it came from. Write in `screens.ts` what each one
shows, run `bun run check` and `bun run build` (`check-art` holds them to 1320 by 2868), stop the
server, and delete `$WORK`.

Of the payday pictures: the first five are the two seconds in which the motes fly, with the card
still empty below; `3-payday-card.png` is the moment after, with what was earned written out. The
site uses the card.

## What the steps are for

- `storage:` then `reload` opens the app on the arranged village. It opens on the "While you were
  away" card, because the made-up month ended some hours ago; `Back to the village` closes it.
- The shop is opened once before the session so that the small-picture code is already loaded when
  payday needs it for the lantern.
- A villager is tapped where the app's own save says they are standing: `background` makes it save.
  The two numbers in that line are where the map's corner falls on a 440 by 956 screen at the zoom the
  village opens at (64 pixels to a tile).
- Lantern mode is taken two and a half minutes in, not later: every three minutes the app moves the
  whole picture six points one way or another, against burn-in on a phone left lit (`driftPoints` and
  `driftEveryMinutes` in its `balance.ts`). After the first move the timer no longer sits over the
  middle of the button below it, which reads as a mistake in a phone frame.
- Payday lasts about two seconds from the moment the screen says "The lantern burned bright today":
  fourteen motes, the first leaving 0.4 s in, the last landing 2.35 s in. Five pictures in a row,
  taken as fast as the browser gives them, catch it.

## What went wrong on the way, so it does not again

- With the graphics card off (the driver's default) the shop's small pictures and payday's lantern stay
  blank. `drive.mjs` turns it on.
- In a browser the app is told its safe areas are zero, and its controls sit against the top edge.
  `serve.mjs` gives it an iPhone's.
- The made-up player's village as it comes is a heap, with a village name and a player's name made to
  test odd letters. `arrange.ts`.
- A villager's card and the shop need a few seconds for their pictures: the waits above are not padding.
- The made-up month is lived again each time, and is not the same month twice: it ends a few hours
  before the moment it is run, and some of what happens in it goes by the season and by the app's
  version. If a bed has changed hands, `arrange.ts` stops and names the bed that has no place in its
  plan: give the beds in `BEDS` the numbers it names. If the valley itself has changed (the pond and
  the orchard elsewhere), the plan wants redrawing; `arrange.ts` says what it was drawn for.
