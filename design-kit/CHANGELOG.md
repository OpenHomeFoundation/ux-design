# Changelog

One entry per kit version, newest first. The Changelog page in the Figma file has the same text.

## Kit 4, December 2026

Built from the frontend release `20261125.5` (da96e343e7). `@mdi/svg` is still 7.4.47.

### Variables

- Legacy color `state/cover-active-color` is blue in both themes. It was purple.
- Layout has three new variables: `content/width-narrow` (720px), `content/width-wide` (1280px) and `content/gutter` (16px, an alias of `space/4`).

### Layout and content

- The frontend removed `ha-list` and `ha-list-item`. List and List item now follow `ha-list-base` and `ha-list-item-base`, as the same components, so designs that use them get the update.
- List item: 16px padding and gap, 12px block padding, small corners, no ripple. State Activated is now Selected, with the quiet primary fill and primary text. The new State Focus shows the quiet neutral fill and the 2px focus outline.
- List: no padding at the top and bottom.
- Code Connect: the List and List item templates show `ha-list-base`, `ha-list-item-button` and, for a selected row, `ha-list-item-option`.

### Feedback and status

- Toast: the new Layout Two lines adds a Supporting text property. The message turns medium and the supporting text is font size s in neutral 70.
- Toast annotation: the toast stays usable above an open dialog, and screen readers hear the message and the supporting text together.
- Spinner: built on `hac-spinner` from the shared components package. The look is the same. The annotation names the progress bar role and the Loading label.

### Pickers

- Picker: the new State Loading shows a skeleton with small corners over the field.
- Picker annotation: the load error alert with a retry button, and the list announces how many search results it found.

### Examples

- The Settings column is up to 720px wide with a 16px gutter. It was 600px. The Wide and Docked screens, the Settings grid styles and the Layout page follow.
- Home Assistant Cloud is now Home Assistant Link, with the link-variant icon.

### Annotations

- Button, Icon button and Button toggle group report pressed. Icon button lists `--ha-icon-button-background`, `--ha-icon-button-border` and `--ha-icon-button-border-radius`.
- Dialog: the accessible name comes from the header title, and autofocus works inside slotted content.
- Tab bar: tabs can be sorted by dragging or with Alt+Arrow keys in dashboard edit mode.
- Data table: the checkboxes are named Select all and Select followed by the row name.
- Entities card: the title and its icon form the heading, not the whole header row.

### Checked, no change

- Sidebar item end margin, tile icon action area, the media control card pause button and the light card brightness handle: small fixes that the kit does not show.
- Not in the kit: timer card and more-info, the cover more-info redesign, camera player, add device dialog, startup progress, charts and energy, and the alert card.
- Frontend release `20261125.6` (048ba8c7e7), checked on December 14, 2026: entity pictures in map markers are centered, child device lists no longer scroll on their own, and the Matter add device dialog resets when it closes. The kit shows no map markers, tree indicators or Matter dialog, so kit 4 matches this release too.
- Frontend release `20261125.7` (fdda759a62), checked on December 27, 2026: the device filter loads with numeric device names, and the row buttons on the device page are no longer cut off. The kit shows no device page, so kit 4 matches this release too.

## Kit 3, November 2026

Built from the frontend release `20261028.5` (e32bc0696e). No token changes, and `@mdi/svg` is still 7.4.47.

### Pickers

- Target row: the Picture boolean on Type=Entity shows the entity picture, like a person, in a 24px circle instead of the state icon.
- Chip annotation: the focus outline follows the full shape of the chip.

### Forms

- Selector: the new variant Select (multiple) shows the chosen options as chips in a field, with an inline Add button.
- The "All selector types" table maps select to Select (multiple) as well.

### Dashboard cards

- Gauge card annotation: the card needs at least 2 rows, and the dial fits the card height in a sections view.
- Entities card annotation: under a title, a section row at the top keeps its divider.

### Checked, no change

- Device picker, target picker and target exclusions: the frontend changes are refactors or logic in core. The rows look the same.
- Data table group headers, tab bar and tile card: no visible or accessibility change in this release.
- Picker lists: the section filter chips now have an aria-label. The kit lists show no section chips.
- Frontend release `20261028.6` (92bcd97390), checked on November 16, 2026: the only change for the kit files is a Safari scrolling fix for the actions on data table group headers. The kit shows no group headers, so kit 3 matches this release too.
- Frontend releases `20261028.7` and `20261028.8` (1ea5f1ab4f), checked on November 23, 2026: camera streams stop right away when the companion apps hide them, the MQTT settings card is as wide as other cards, and the weather forecast handles 0°. Nothing the kit shows changes, so kit 3 matches these releases too.

## Kit 2, November 2026

Built from the frontend at `dev` 316043960c (`20260930.0-621-g316043960c`), the same as kit 1.

### Input

- Select, time input, duration input, date input with its date picker, button toggle group, labeled slider (plain and color temperature track), color input, code editor (YAML and template, with the codemirror syntax colors), and file upload.

### Pickers

- Picker: the generic picker field, with an icon or a color swatch.
- Icon picker, chip (input and assist), target picker with target rows, and multi-picker list.

### Forms

- The selector set grows from 9 to 24 variants, one per kind of control.
- A table maps all 61 selector types of the frontend to their kit component.

### App shell

- Notification badge: the count on sidebar entries. It is not the same as Badge.
- Sidebar item shows its count with a nested Notification badge. Set the count on that instance; the Badge count property is gone.

### Annotations

- Dev Mode annotations for every new component, and for the tab, tab bar, data table header and row, card header, divider, toast and dialog header.
- Dev Mode annotations for the entity, device and area picker lists and the state icon.

## Kit 1, October 2026

Built from the frontend at `dev` 316043960c (`20260930.0-621-g316043960c`).

### Foundations

- Variables for color (core, semantic, legacy), spacing, radius, typography and layout, with the CSS custom property as code syntax.
- 108 Roboto text styles.
- Color, Typography, Spacing and radius, Layout, and Icons pages.
- Seven grid styles for sections, dashboard views and settings screens.

### Components

- Eight group pages (Actions, Input, Pickers, Forms, Feedback and status, Showing values, Layout and content, Controls) with a section per component. 32 documented components; Button is split into Button and Icon button.
- App shell page: sidebar (with drawer), sidebar item, top bar, tab bar, navigation row, user badge.
- Components the contributor site does not document yet: data table, card header, divider, toast, dialog header.
- Variants for the documented states, variable bindings, descriptions with Docs and Source links, guidelines, and Examples in Light and Dark.

### Icons

- All 7447 Material Design Icons of version 7.4.47, plus the Home Assistant custom icons, as components.

### Dashboard cards

- 14 cards built from the components: tile (with badge), entity, button, entities with entity rows (with divider and section rows), glance, heading, area, gauge, weather forecast, thermostat, light, media control, Markdown, and picture entity.
- Weather state icons from the frontend under Icons / weather.

### Examples

- Screens built from the components, one section per window size class (Wide, Docked, Narrow): the demo dashboard, the Settings overview with the updates card, the Devices table and the climate more-info dialog. Narrow adds the drawer and a toast.

### Not included

- Code Connect: templates are ready in `code-connect/` but not published.
- The "Replaced device" state of the device picker.
- A mobile tab bar: the frontend does not have one.
