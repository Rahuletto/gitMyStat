![gitmystat](/assets/gitmystat.png)

# gitMyStat!

~~Get~~ Git my stat! 🎨 Turn your GitHub activity into sleek stats and cool visuals

> Inspired by a great project [github-readme-stats](https://github.com/anuraghazra/github-readme-stats/)

> [!TIP]
> Lazy to read alot just for readme? Me too!
> Thats why I made a [Builder](https://gitmystat.vercel.app#builder) which generates the cards for your parameters. Give it a try!

## Table of Contents

- [Parameters](#parameters)
  - [Customizations](#customizations)
  - [Views Parameters](#views-parameters)

- [Cards](https://gitmystat.vercel.app#config)
  - [User](#user)
  - [Recent repos](#recent-repo)
  - [Repo card](#repo-card)
  - [Top languages](#top-languages)
  - [Wakatime](#wakatime)
  - [Views](#views)
  - [Streak](#streak)
  - [Tenure](#tenure)
  - [Top repos](#top-repos)
  - [Reviews](#reviews)
  - [Heatmap](#heatmap)

- [Themes](https://gitmystat.vercel.app#themes)

---

## Parameters

All cards are built equally. Which means these apply to every card possible

| Parameters | Description                       | Default |
| ---------- | --------------------------------- | ------- |
| `username` | The username to get the data from |         |
| `theme`    | The theme to apply on the cards   | dark    |
| `layout`   | Variant selector on cards that declare layouts (`normal`, `compact`, `bar`); unknown values fall back to `normal` | normal |

### Customizations

> [!IMPORTANT]
> As url encoding messes up the <kbd>#</kbd> tag character, we wanted you to provide a hexadecimal code instead.
>
> ### `What's that?!`
>
> Nothing actually. instead of `#` we use `0x`.
>
> For example
>
> `#000000` is the same as `0x000000` > `#075fff` is the same as `0x075fff`

| Parameters   | Description                                        |
| ------------ | -------------------------------------------------- |
| `color`      | The hexadecimal color of the text color            |
| `accent`     | The hexadecimal color of the accent color          |
| `background` | The hexadecimal color of the background            |
| `border`     | The hexadecimal color of the border                |
| `tip`        | The hexadecimal color of the tertiary (tips) color |
| `radius`     | The radius of the border                           |
| `padding`    | The padding of the border                          |

- Totally decked out example

```
![image](https://gitmystat.vercel.app/recent?username=rahuletto&color=0xaeaeae&accent=0x075fff&background=0x000000&border=0x075fff&tip=0x075fff&radius=12&padding=24)
```

![image](https://gitmystat.vercel.app/recent?username=rahuletto&color=0xaeaeae&accent=0x075fff&background=0x000000&border=0x075fff&tip=0x075fff&radius=12&padding=24)

> [!TIP]
>
> Adding `theme={theme}` in the url would change the theme of any card
>
> For example
>
> - `https://gitmystat.vercel.app/recent?username=rahuletto&theme=gold`
>
> ![recent theme](https://gitmystat.vercel.app/recent?username=rahuletto&theme=gold)

### Views Parameters

Parameters specific to the `/views` badge:

| Parameters | Description                                                    | Default |
| ---------- | -------------------------------------------------------------- | ------- |
| `label`    | Custom prefix text before the view count                       | `views` |
| `size`     | Sizing of badge text & icon (`small`, `medium`, `large`)       | `small` |
| `nobg`     | Transparent background mode without borders (`true`, `false`)  | `false` |
| `samp`     | GitHub `<samp>` code monospace font style with white text      | `false` |
| `icon`     | Toggle eye icon (`true`, `false`)                              | `true` (Normal)<br>`false` (`samp`) |

- Views Badge Examples

```
![views](https://gitmystat.vercel.app/views?username=rahuletto&theme=tokyonight)
```

![views](https://gitmystat.vercel.app/views?username=rahuletto&theme=tokyonight)

> [!TIP]
> You can also showcase profile views inside your **User Stats Card** by adding `showViews=true` to `/user`.
>
> Example: `https://gitmystat.vercel.app/user?username=rahuletto&showViews=true`

### Layout Parameters

The five new cards accept a `layout` parameter. Omit it (or pass any unknown value) for the `normal` variant.

| Endpoint | Card | Supported layouts |
| -------- | ---- | ----------------- |
| `/streak` | Streak | `normal`, `compact` |
| `/tenure` | Tenure | `normal`, `compact` |
| `/top-repos` | Top Repos | `normal`, `compact`, `bar` |
| `/reviews` | Reviews | `normal`, `compact` |
| `/heatmap` | Heatmap | `normal`, `compact` |

---

## Cards
- [User](https://gitmystat.vercel.app#config)
- [Recent repos](https://gitmystat.vercel.app#config)
- [Repo card](https://gitmystat.vercel.app#config)
- [Top languages](https://gitmystat.vercel.app#config)
- [Wakatime](https://gitmystat.vercel.app#config)
- [Views](https://gitmystat.vercel.app#config)
- [Streak](https://gitmystat.vercel.app#config)
- [Tenure](https://gitmystat.vercel.app#config)
- [Top Repos](https://gitmystat.vercel.app#config)
- [Reviews](https://gitmystat.vercel.app#config)
- [Heatmap](https://gitmystat.vercel.app#config)

> [!WARNING]
> For wakatime, We are using WakaTime api, which only displays for profiles that are public. Make sure the `Display code time publicly` and `Display languages, editors, os, categories publicly` are enabled.

### Streak

Current and longest contribution streak, total contributions and active days.

```
![streak](https://gitmystat.vercel.app/streak?username=rahuletto)
![streak compact](https://gitmystat.vercel.app/streak?username=rahuletto&layout=compact)
```

![streak](https://gitmystat.vercel.app/streak?username=rahuletto)

### Tenure

Years on GitHub, join year, public repos and total contributions.

```
![tenure](https://gitmystat.vercel.app/tenure?username=rahuletto)
![tenure compact](https://gitmystat.vercel.app/tenure?username=rahuletto&layout=compact)
```

![tenure](https://gitmystat.vercel.app/tenure?username=rahuletto)

### Top Repos

Up to five most starred repositories, with stars and forks.

```
![top repos](https://gitmystat.vercel.app/top-repos?username=rahuletto)
![top repos compact](https://gitmystat.vercel.app/top-repos?username=rahuletto&layout=compact)
![top repos bar](https://gitmystat.vercel.app/top-repos?username=rahuletto&layout=bar)
```

![top repos](https://gitmystat.vercel.app/top-repos?username=rahuletto)

### Reviews

Pull request reviews, PRs opened, issues and repositories reviewed.

```
![reviews](https://gitmystat.vercel.app/reviews?username=rahuletto)
![reviews compact](https://gitmystat.vercel.app/reviews?username=rahuletto&layout=compact)
```

![reviews](https://gitmystat.vercel.app/reviews?username=rahuletto)

### Heatmap

A theme-colored contribution calendar built from your last year of activity. Canvas: 480x148 (normal) / 480x140 (compact). Its 5-step palette is derived from the theme tokens (`color`/`accent`/`background`/`border`/`tip`) — no fixed GitHub green — and the dark theme defaults `tip` to gold `#F6C655` when no explicit `tip` param is given.

```
![heatmap](https://gitmystat.vercel.app/heatmap?username=rahuletto)
![heatmap compact](https://gitmystat.vercel.app/heatmap?username=rahuletto&layout=compact)
```

![heatmap](https://gitmystat.vercel.app/heatmap?username=rahuletto)

---

## Themes
Visit the [themes page](https://gitmystat.vercel.app#themes)!

> #### You like a theme, but you just don't like that particular color?
>
> It's alright! the parameters can override particular colors of the theme while keeping the other colors the same from the theme.

### Extend it.

These themes are not hard coded. You can add your own!
You have a great color palette? **PLEASE** do a pull request on our repo and make it a reality.

> [!NOTE]
> If you are making a theme, please make a light mode version of it too. This is not mandatory to do, but it's a good thing to have more flavors.

#### `How?`

- Go to `/themes/index.ts`

```ts
themename: {
    color: '#hex',
    accent: '#hex',
    background: '#hex',
    border: '#hex',
    tip: '#hex',
    radius: 24,
    padding: 24,
  },
```

- Change the `themename` to the name you prefer
- Change the color hex codes of the things, localhost would be great to test it
- Push it, Do a pull request.

It's that simple.

---

## Development tooling

Linting and formatting are handled by [Oxlint](https://oxc.rs/docs/guide/usage/linter.html)
and [Oxfmt](https://oxc.rs/docs/guide/usage/formatter.html).

- `npm run lint` — lint with Oxlint
- `npm run lint:fix` — apply Oxlint's safe fixes
- `npm run format` — format with Oxfmt
- `npm run format:check` — check formatting without writing files
- `npm run lint:eslint` — keep the previous Next.js ESLint check available

The existing `.eslintrc.json` and `.prettierrc` are left in place: the legacy
ESLint script still references them. `.oxfmtrc.json` mirrors Prettier's width and
quote settings from `.prettierrc` so the two tools do not fight over style.
