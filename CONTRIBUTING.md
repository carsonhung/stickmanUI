# Contributing

## Stories

A story is one TypeScript file in `stories/` that exports a `Story` (see
[stories/sango/01-peach-garden-oath.ts](stories/sango/01-peach-garden-oath.ts)).

To plan one first, draw it in `demo/storyboard.html`, go through **Check**, and take **Story code** as
the starting file. Its words are in one language; add the other two.

### 三國演義 books

The series lives in `stories/sango`: `cast.ts` holds every character's name, courtesy name, note
and costume; `index.ts` lists the books in story order. To write a book that is on the shelf as
coming soon, add `NN-name.ts` next to the others, take characters from `CAST`, and set `story` on
its entry in `BOOKS`. Each beat is one page: its caption is the page's text, so every beat that
turns the story should have one. It then shows in `demo/sango.html` with no other change.

### 紅樓夢 books

The sister series lives in `stories/hongloumeng` and reads in `demo/hongloumeng.html`, built the
same way: `cast.ts` (each character has an `alias`, the pen name or nickname the household uses,
in place of a courtesy name) and `index.ts` with the shelf of books. It is a story of a great
house, mostly girls and women, so:

- Tell people apart by hairstyle (`updo`, `twinbuns`, `phoenix`, `matron`, `bun`, `circlet`),
  what hangs at the neck (`charm`: `jade`, `lock`) and what is in the hand (`hanky`, `cane`,
  `fan`, `brush`, `needle`, `hoe`). Most of the women wear `robe: 'skirt'`. Children (Daiyu and
  Baoyu in the early books) enter at `scale` 0.84, maids at 0.72.
- Choose gentle moods: `calm`, `warm`, `sad`, `comic` and `mystery` carry most pages; keep
  `march`, `battle` and `heroic` for the rare scene that needs them.
- 繁中 is told as for the 三國演義 books, as a Hong Kong parent at bedtime; 简中 keeps to the
  novel's own words. Make it sound like Hong Kong, not written Chinese with 嘅 swapped in: end
  sentences with particles (喎、囉、㗎嘛、吖、啫、咋), use the words people say (琴晚, 亂噏, 扯晒火,
  蛇王, 包尾, 靜雞雞, 講拜拜, 早唞), and speak to the child (你估吓……, 係咪好犀利呀？).
- A poem the characters write or sing goes on the picture with `verse`: the novel's lines in
  Chinese, read top to bottom, and two short lines of plain English, which run across. Keep the
  English short, or it reaches down to the figures.
- Leave the right third of the stage clear of heads on a page with a `verse`: the poem is set down
  the right side, and on a narrow stage it reaches well down.
- A child's speech bubble starts lower than a grown-up's head, so when it grows sideways it can
  cover that head. Stand children right of centre, where their bubbles grow left.

How the books are told:

- **繁中** is spoken Cantonese, the way a Hong Kong parent tells a story at bedtime: short
  sentences, everyday words (嘅、咗、喺、佢哋), a few asides to the child (你睇吓……). Keep the
  novel's most famous lines as they are in a speech bubble, then explain them plainly on the page.
  Read it aloud with Read aloud on: it should sound natural in Cantonese.
- **简中** follows the novel closely, in written Chinese.
- **English** is a plain retelling for young readers. It is data only: beats, and in each
beat the steps to run, where an array step runs its actions together.

Give every page a `mood` for the background music, chosen for what happens on that page: `calm`, `warm`, `mystery`, `tense`, `march`, `battle`, `heroic`, `sad`, `comic` or `triumph` (or `'silence'`). Give each book its own `music`: a key and a
theme of 16 beats, so books sound apart. End a book on `triumph`, `warm` or `calm`.

- Write every caption and line for `en`, `zh-Hant` and `zh-Hans`.
- Give each character a `costume` so they read apart by line alone, and keep it in a `CAST` table.
- Keep beats short: one moment each, ending in a frame that works as a comic panel.
- Only adapt work you have the right to: your own, or the public domain (三國演義 and 紅樓夢 are).
- Run `npm run demo` and check it in all three languages, reading it page by page and as all
  pages (or Play and Comic, for a story added to `STORIES` in `demo/src/main.ts`), before opening
  a pull request.

A story that needs a new clip, prop or costume piece adds it to `packages/stickmanui-rig` in the
same pull request, with a changelog entry. Make clips in the demo's pose editor and paste its code.

## Versioning

- Each package (`stickmanui-css`, `stickmanui-rig`) is versioned on its own with SemVer. Before 1.0
  a MINOR bump is a new feature; a breaking rename of a class, token, data attribute or export is
  also MINOR but is marked **Breaking** in the changelog. Prefer keeping the old name as an alias
  for one MINOR release.
- `packages/<pkg>/CHANGELOG.md` has a `## X.Y.Z` heading per release, newest first, with bullets
  written for users: the class, token or export and what it now does.
- Bump with `npm version X.Y.Z --no-git-tag-version --workspace=<pkg>` so the lockfile stays in
  sync. The changelog and the version change go in one commit, `release: <pkg> X.Y.Z`.
- `npm test` and `npm run build` pass before a release.
- The Publish workflow puts new versions on npm and tags them `<pkg>@X.Y.Z`: see [docs/RELEASING.md](docs/RELEASING.md).
