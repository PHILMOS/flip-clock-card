# Flip Clock Card

**English** · [Français](README.fr.md)

A retro flip clock for Home Assistant dashboards.

![Preview](images/preview.png)

- Flip animation on every change
- Optional date above the time, in the format you choose
- Adapts to the available width
- No dependencies, no fonts to load
- Information line below the time: temperature, alarm, weather…
- Night mode based on a schedule, the sun or an entity
- Touch actions: tap, hold, double tap
- One flap per number or per digit
- Five built-in themes
- Visual editor in English and French

## Installation

### With HACS (recommended)

[![Open in HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=PHILMOS&repository=flip-clock-card&category=plugin)

Click the button above, or:

1. Open **HACS → ⋮ → Custom repositories**.
2. Add `https://github.com/PHILMOS/flip-clock-card` with the type **Dashboard**.
3. Search for **Flip Clock Card** and click **Download**.
4. Reload the page with Ctrl+F5.

HACS normally adds the resource for you, unless your resources are managed in YAML (see below).

### Without HACS

1. Copy [`flip-clock-card.js`](flip-clock-card.js) to the `www` folder of your configuration (`/config/www/`). If you have just created this folder, restart Home Assistant.
2. Go to **Settings → Dashboards → ⋮ → Resources → Add resource**. If "Resources" is missing, turn on advanced mode in your profile.
   - URL: `/local/flip-clock-card.js?v=1`
   - Type: **JavaScript module**
3. Reload the page with Ctrl+F5.

### Resources managed in YAML

In `configuration.yaml`:

```yaml
lovelace:
  resources:
    - url: /local/flip-clock-card.js?v=1
      type: module
```

With HACS, the URL is `/hacsfiles/flip-clock-card/flip-clock-card.js`.

### Add the card to a dashboard

1. Open your dashboard and click **Edit → Add card**.
2. Search for **Flip Clock Card**.
3. Set the options in the visual editor, then save.

Or, with a **Manual** card:

```yaml
type: custom:flip-clock-card
```

<img src="images/editeur.png" alt="Visual editor of the card (shown in French)" width="600">

## Options

| Option | Default | Description |
| --- | --- | --- |
| `clock_theme` | `classic` | Color theme (see [Themes](#themes)) |
| `show_date` | `false` | Shows the date above the time |
| `date_format` | `dddd D MMMM YYYY` | Date format (see [Date format](#date-format)) |
| `date_size` | `100` | Date size, in % (`50` = half the size). Limited to the width of the clock |
| `date_font` | theme font | Date font (see [Fonts](#fonts)) |
| `date_color` | theme text color | Date color |
| `show_seconds` | `true` | Shows the seconds |
| `time_format` | `"24"` | `"24"` or `"12"` |
| `leading_zero` | `true` | `09` instead of `9` |
| `animation` | `true` | Flip animation (off when the device asks for reduced motion) |
| `background` | `false` | Shows the theme's card background |
| `split_digits` | `false` | One flap per digit instead of one per number |
| `max_width` | `600` | Maximum width of the clock, in pixels |
| `time_zone` | from your profile | Time zone, for example `Europe/Paris` |
| `card_color` | from the theme | Flap color |
| `seconds_card_color` | same as `card_color` | Color of the seconds flap |
| `digit_font` | built-in digits | Digit font (see [Fonts](#fonts)) |
| `digit_size` | `100` | Digit size, in %. Limited to the size of the flap (about 125% with the built-in digits) |
| `digit_color` | from the theme | Digit color |
| `seconds_digit_color` | same as `digit_color` | Color of the seconds digits |
| `separator_color` | theme text color | Color of the colons |

### Information line

<img src="images/exemple-info.png" alt="Temperature, alarm and sun below the clock" width="400">

| Option | Default | Description |
| --- | --- | --- |
| `info_entities` | | Entities shown below the time |
| `info_names` | `false` | Also shows the entity names |
| `info_size` | `100` | Text size, in % |
| `info_color` | theme text color | Color of the text and icons |

Each entity can be a plain ID, or an object with `name`, `icon` and `attribute`:

```yaml
type: custom:flip-clock-card
info_entities:
  - sensor.outdoor_temperature
  - entity: sensor.phone_next_alarm
    icon: mdi:alarm
  - entity: sun.sun
    name: Sun
    attribute: elevation
```

Tapping an item opens the entity's details.

### Night mode

<img src="images/mode-nuit.png" alt="The clock by day and by night" width="700">

| Option | Default | Description |
| --- | --- | --- |
| `night_mode` | `off` | `off`, `schedule`, `sun` (from sunset to sunrise) or `entity` |
| `night_start` | `"22:00"` | Start of the night, with `schedule` |
| `night_end` | `"07:00"` | End of the night, with `schedule` |
| `night_entity` | | With `entity`: it is night when this entity is `on` |
| `night_brightness` | `40` | Brightness of the clock at night, in % |
| `night_card_color` | unchanged | Flap color at night |
| `night_digit_color` | unchanged | Color of the digits, colons, date and information line at night |

```yaml
type: custom:flip-clock-card
night_mode: schedule
night_start: "22:00"
night_end: "07:00"
night_digit_color: "#ff5a36"
```

Times follow the clock's time zone. The `sun` mode uses the `sun.sun` entity.
Only the clock gets darker: the screen brightness does not change.

### Touch actions

| Option | Trigger |
| --- | --- |
| `tap_action` | Tap (or Enter key) |
| `hold_action` | Hold (half a second) |
| `double_tap_action` | Double tap |
| `entity` | Entity used by `toggle` and `more-info` |

These are the [standard Home Assistant actions](https://www.home-assistant.io/dashboards/actions/):
`navigate`, `url`, `toggle`, `more-info`, `perform-action`, `assist`… By default, touching the clock does nothing.

```yaml
type: custom:flip-clock-card
entity: light.living_room
tap_action:
  action: toggle
hold_action:
  action: navigate
  navigation_path: /lovelace/0
double_tap_action:
  action: perform-action
  perform_action: script.turn_on
  target:
    entity_id: script.good_night
```

### Themes

![Themes](images/themes.png)

| `clock_theme` | Look |
| --- | --- |
| `classic` | Classic black |
| `white` | White |
| `orange` | Retro orange |
| `red` | Airport red |
| `transparent` | Digits only, no flaps |

Colors you set yourself take priority over the theme. In the visual editor, choosing a theme
resets the flap and digit colors, which you can then change again:

```yaml
type: custom:flip-clock-card
clock_theme: red
seconds_card_color: navy
```

### Date format

Day and month names follow the language of your Home Assistant profile.

| Code | Result | | Code | Result |
| --- | --- | --- | --- | --- |
| `dddd` | Saturday | | `MMM` | Dec |
| `ddd` | Sat | | `MM` | 12 |
| `DD` | 05 | | `M` | 12 |
| `D` | 5 | | `YYYY` | 2026 |
| `MMMM` | December | | `YY` | 26 |

Text in square brackets is shown as is: `[Today is] MMMM D` gives "Today is December 5".
The first letter is always capitalized.

### Fonts

`date_font` and `digit_font` accept any CSS `font-family` value:

```yaml
type: custom:flip-clock-card
show_date: true
date_font: "Georgia, serif"
digit_font: "Impact, sans-serif"
```

Digits are shown in bold and fitted to the flaps. Condensed fonts fill them best:
a wide font gives shorter digits.

The font must be installed on the device showing the card, otherwise the next one in the list is used.
To get the same font everywhere, load it as a resource. Example with Oswald, from Google Fonts:

1. **Settings → Dashboards → ⋮ → Resources → Add resource**
   - URL: `https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&display=swap`
   - Type: **Stylesheet**
2. In the card: `date_font: "Oswald, sans-serif"` and/or `digit_font: "Oswald, sans-serif"`

<img src="images/exemple-police.png" alt="Date and digits in Oswald" width="400">

This method needs Internet access and contacts Google's servers.

## Examples

The screenshots come from a Home Assistant set to French.

Date above the time:

```yaml
type: custom:flip-clock-card
show_date: true
date_format: "dddd D MMMM YYYY"   # or "MM/DD/YYYY", "ddd, MMM D"...
date_size: 80
```

<img src="images/exemple-date.png" alt="Date above the time" width="400">

Hours and minutes, in 12-hour format:

```yaml
type: custom:flip-clock-card
show_seconds: false
time_format: "12"
leading_zero: false
```

<img src="images/exemple-12h.png" alt="Hours and minutes in 12-hour format" width="400">

Clock for another time zone, with a title:

```yaml
type: vertical-stack
cards:
  - type: markdown
    content: "## New York"
  - type: custom:flip-clock-card
    time_zone: America/New_York
    show_seconds: false
```

<img src="images/exemple-fuseau.png" alt="New York clock with a title" width="400">

Large clock for a wall tablet, in a **Panel (single card)** view:

```yaml
type: custom:flip-clock-card
show_date: true
max_width: 1200
```

<img src="images/exemple-tablette.png" alt="Large clock in a Panel view" width="600">

Custom colors:

```yaml
type: custom:flip-clock-card
card_color: "#0d3b66"
digit_color: "#faf0ca"
separator_color: "#f4d35e"
```

<img src="images/exemple-couleurs.png" alt="Custom colors" width="400">

One flap per digit, like old station boards:

```yaml
type: custom:flip-clock-card
split_digits: true
```

<img src="images/exemple-volets.png" alt="One flap per digit" width="400">

Seconds in a different color:

```yaml
type: custom:flip-clock-card
seconds_card_color: "#b3261e"
seconds_digit_color: "#ffe08a"
```

<img src="images/exemple-secondes.png" alt="Seconds in a different color" width="400">

## Updating

- **HACS**: install the update when it is offered, then reload the page.
- **Manual**: replace the file and increase the number in the resource URL (`?v=2`) to bypass the cache.

## Troubleshooting

| Problem | Solution |
| --- | --- |
| `Custom element doesn't exist: flip-clock-card` | Check that the resource exists with the type **JavaScript module**, then reload with Ctrl+F5. |
| 404 error on `/local/flip-clock-card.js` | The file must be in `/config/www/`. Restart Home Assistant if `www` has just been created. |
| The old version still shows | Clear the browser cache. In the mobile app, reset the frontend cache in its settings. |
| The time is off | By default, it is the time of the device, or of the server depending on your profile. Set `time_zone` to force it. |
| The flaps do not animate | Check `animation: true` and that the device does not ask for reduced motion. |

## License

Code under the [MIT license](LICENSE). The digits are derived from the
[Anton](https://github.com/googlefonts/AntonFont) font, under the
[SIL Open Font License 1.1](licenses/Anton-OFL.txt).
