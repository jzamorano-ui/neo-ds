# CHANGELOG — `@neo-design/foundations` and `@neo-design/mui`

> **This changelog is the DELIVERABLE's, not the one of the repository that produces it.** They are two
> different numbers and they move for different reasons: only what changes for whoever consumes the
> system appears here. The number at the top is compared against the content of
> this tree, so it cannot stay describing something else.
>
> Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · versioning [SemVer](https://semver.org/).
> **What each level means here:**
> **MAJOR** = breaks your code (a token, a class, a prop or an icon you could name is gone).
> **MINOR** = adds without breaking (a new token, component or icon).
> **PATCH** = fixes without changing anything you can name.

---

## 2.1.0 — 2026-11-27

> The healthcare providers' logos ship in `@neo-design/foundations`. `NeoSidebar` keeps its menu under its own control when the app passes `ModalProps`, each option keeps its identity when the list changes, and its menu moves as the master's prototype. The fields and controls stop warning about a name they already have, and the cleanup of a ref on the trigger of `NeoMenu` runs with React 19. The drawer, the bottom sheet and the full-screen modal no longer take the props that change their shape. The spinner's arc keeps the length the master draws and only turns, and a `CircularProgress` takes the `color` you pass. Overriding a Neo color role from your theme warns in development. The empty panel of `NeoCombobox` says and draws what the master draws. The three icon sizes of `CircularProgress` are no longer deprecated. The text field's master has a `value` property, and so do the combobox, the select and the text area; the text field's contract promises the silent counter it already drew. Below 992, a sub-option of `NeoSidebar` is as tall as an option. The keyboard focus of the four fields and the file input draws its gap inside, as the master does, and a field the browser autofills looks filled.

**Fixed: the keyboard focus of `NeoTextField`, the text area, `NeoCombobox` and `NeoSelect` is the master's.** In `focus` the master replaces the field's border with an inner stroke in `--focus--gap--default`, as wide as the ring, and draws the ring in `--focus--ring--default` right outside it. The theme and the plain sheet kept the border, grey or dark, and drew the gap and the ring both outside. Now they draw the master's. A field in `error` keeps its red border with the gap and the ring around it, as before: the master has no focused error. Your theme needs no change. `NeoInputFile` and the plain CSS file field turn on the same `.field--focus`, so their focus changes with them.

**Fixed: a field the browser autofills looks filled.** Chrome painted an autofilled input with its own blue background and text color. The theme and the plain sheet now keep the field's background and the value's color, as in `filled`.

**Added: the healthcare providers' logos, in `@neo-design/foundations`.** Esencial's own logo (`esencial`, `esencial-isotype`, `esencial-logotype-slogan` and their `-inverse`, with `"house": true` and no network) and each clinic, hospital and medical center logo of the Logotype page in Figma ship as `@neo-design/foundations/logos/<id>.svg`, or `.png` at 3x when Figma only has it as an image, and `@neo-design/foundations/logos.json` lists them with their network, site, format and size. They are drawn 28 px tall, and the stacked one (`clinica-uandes`) 40, as each one's `height` in the index says; set the height only. The marks belong to the companies that hold them and are not under this package's license, as the README of the `logos` folder says. Nothing else changes.

**Changed: the text field's master writes its value with a `value` property.** In Figma, `writing`, `filled`, `error` and
`read-only` draw the text of the new `value` property, and the other four states still draw `placeholder`; Code Connect
maps it to the `value` prop of `NeoTextField`. Its contract adds a commitment the component already kept: the character
counter carries `aria-hidden="true"`. Nothing drawn in code changes.

**Changed: the combobox, select and text area masters write their value with a `value` property.** The same
property as the text field's. In Figma it writes the field in the states that show a value: `writing`, `no-results`,
`filled`, `error` and `read-only` in the combobox; `filled` and `read-only` in the select, whose `error` draws the
field empty; and `writing`, `filled`, `error` and `read-only` in the text area. Code Connect maps it to `inputValue`
in `NeoCombobox` and to `value` in `NeoSelect` and `NeoTextArea`. Nothing drawn in code changes.

**Fixed: below 992, a sub-option of `NeoSidebar` is as tall as an option.** In the card, on tablet and mobile, the options grew
to 48 for the finger and the sub-options stayed at 36. The master draws both at 48, with 12 of padding; the theme and
`sidebar.css` now give the sub-options the same block padding and minimum height as the options. Nothing changes from
992 up.

**Changed: the brand of the folded `NeoSidebar` is centered and rounded, as the master.** In the rail, the box that holds the
logo and the expand button takes the master's layout: centered, no gap, and the radius of `--neo-radius-sm`. It paints
no background and holds a single child, so nothing drawn changes.

**Fixed: a tooltip of the folded `NeoSidebar` no longer opens on its own.** Expanding the sidebar with a tooltip open
left an empty bubble fading out next to it, and folding it again reopened the expand button's tooltip, even with the
pointer far away. Now expanding or folding closes the rail's tooltips at once, and they open again only on hover, focus
or touch. They still stay open while the pointer moves onto the bubble, and `Escape` still closes them.

**Fixed: a `CircularProgress` takes the `color` you pass.** The theme wrote the icon color
(`var(--icon--base--default)`) on the root, and it won over every value of Material UI's `color` prop, `inherit`
included, so a spinner could not take the color of the text around it. That color is now the default only: without
`color`, or with `color="primary"`, the spinner keeps the icon role, and `inherit`, `error`, `success`, `info`,
`warning` and `secondary` give what Material UI gives. In Neo's palette `secondary` is a fill color, `#E2E9EE`, so it
barely shows on white. The spinner inside a loading button still takes the role of the button's label.

**Fixed: the spinner's arc no longer grows and shrinks.** The master draws an arc of 233.6° that only turns; the theme
and the plain CSS used Material UI's indeterminate animation, whose stroke shrinks to a dot every 1.4 s, so at 20 px the
spinner could look empty. `MuiCircularProgress` now comes out with `disableShrink: true` and an arc of `82.36px` (the
master's 233.6° of the ring), and `.spinner` draws that same arc with no animation of its own: only the box turns, in
1.4 s, and with `prefers-reduced-motion: reduce` it stays still. A `CircularProgress` you render with
`disableShrink={false}` shrinks again, and a `determinate` one is not touched.

**Fixed: `ModalProps.open` and `ModalProps.onClose` no longer open or close the menu of `NeoSidebar`.** Below 992
the menu is a temporary `Drawer`, opened by `expanded` and closed by the sidebar, and Material UI 5.18 spreads
`ModalProps` after the `open` and `onClose` it gives the `Modal`, so the ones in your `ModalProps` won: the card
opened or closed outside `expanded`. The sidebar now drops those two from `ModalProps` at every width; the rest of
`ModalProps` still reaches the `Drawer`. Use `expanded` with `onExpandedChange` to open and close the menu.

**Changed: the menu of `NeoSidebar` moves as the master's prototype, and its bell is off while it is open.** Below
992 the card enters in 300 ms and leaves in 250 ms, both with `cubic-bezier(0, 0, 0.58, 1)`, the EASE_OUT of the
master; it took the 225 and 195 ms of Material UI's `Drawer`. A `transitionDuration` or a `SlideProps.easing` you
pass still wins. With the menu open, the `notifications` slot carries `inert`, so the bell no longer answers the
pointer or the keyboard while the card covers the page; its look does not change. Below 992 the card, the scrim and
the ✕ of the open menu are fixed to the window: keep the sidebar at the edge of the window, not inside a box with
its own margin or padding.

**Fixed: each option of `NeoSidebar` is known by what it is, not by where it is.** The React `key` of an option, and
the key under which an open submenu is stored, came from its `key`, or its `href`, or its label together with its
position. Two options with the same `href` repeated the `key`, and a parent option without `href` that changed place in
its group closed its open submenu. Now they follow the rule the groups already followed: its `key`, or its `href`, or
its label when it is text, or its position, and a repeated one adds `#n` in order of appearance. Nothing changes on
screen.

**Fixed: the focus ring of ☰ in `NeoSidebar` has square corners in the theme too.** Below 992, the ring of ☰ and of
the ✕ inside the open card took the 7 px radius of the ring inside the menu panel, while the plain CSS sheet drew it
square. Both buttons are a square box with no radius, so the ring now follows that box in the theme as it already did
in the sheet.

**Fixed: a disabled option of `NeoSidebar` without `href` stays a button.** An option with `onClick` and no `href`
is a `<button>`, and when it carried `disabled: true` it became the link without a destination, with `role="link"`
and `aria-disabled="true"`: the same action was announced as a button and, disabled, as a link. It is now a
`<button disabled>`, like the parent of a disabled submenu, and still leaves the Tab order. An option with `href`
keeps its disabled link.

**Fixed: the focus ring of ☰ in `NeoSidebar` is only Neo's.** Below 992, ☰ and the ✕ inside the open card are plain
`button` elements, not Material UI's `ButtonBase`, and the theme gave them Neo's inset ring without turning the
`outline` off, so Chrome drew its own focus outline (`outline-style: auto`, `rgb(0, 95, 204)`) around Neo's ring. The
theme now sets `outline: none` on both, as the plain CSS already did. The ring itself does not change.

**Fixed: no more false warning that a control has no accessible name.** `NeoCheckbox`, `NeoRadioButton` and
`NeoToggle` warned in development when the `aria-label` came through `inputProps`, and `NeoTextField`, `NeoTextArea`,
`NeoInputFile` and `NeoSelect` when it came through `inputProps` or `slotProps.input`, although that name reaches the
control and a screen reader reads it. They now look there too. The warning still shows when no way names the control.

**Fixed: with React 19, the cleanup of a ref on the trigger of `NeoMenu` runs.** In React 19 a callback ref can
return a cleanup function, which React calls when the node goes away instead of calling the ref with `null`. `NeoMenu`
puts its own ref on the trigger and called yours, but did not hand your cleanup back to React: on unmount your cleanup
did not run and your ref got `null`. It now runs. Older versions of React are not affected: the ref still gets `null`.

**Fixed: `NeoDrawer`, `NeoBottomSheet` and `NeoModalFullscreen` keep the shape they are.** They inherited from
Material UI the props that decide that shape, and yours won over theirs: the theme dresses the drawer by its right
anchor and the sheet by its bottom one, so another `anchor` left the panel unstyled, another `variant` left it without
scrim and without focus trap, and `fullScreen={false}` turned the full-screen modal into the `xs` dialog, which is
`NeoModalDialog`. The drawer and the sheet no longer take `anchor` or `variant`, and the full-screen modal no longer
takes `fullScreen`: the types do not offer them, and a value passed anyway does not reach Material UI. A TypeScript app
that passed one of them now gets a compile error instead of a broken panel; drop the prop.

**Fixed: what `NeoSpinner` says about its size inside a button.** The description of `size` said a spinner inside a
button is always `medium`, and `NeoButton` draws it `small` in a small button, as the master does. It now says the
spinner follows the button: `medium` in a large or medium button, `small` in a small one. Nothing changes in what
is drawn.

**Fixed: overriding a Neo color role from your theme now warns in development.** Since 2.0.0, a theme that extends
Neo's with an object adds to its globals instead of replacing them, so a color role written in `':root'` inside
`MuiCssBaseline.styleOverrides` wins over Neo's, and nothing said so. Neo has one brand, and overriding a role is not
supported: the theme now writes one `console.warn` per `':root'` object that changes a role, naming the roles. It does
not warn in production and does not stop the override. A variable of your own needs a name of your own; if a color is
missing, ask for a role. Nothing changes in what is drawn.

**Fixed: the empty panel of `NeoCombobox` says and draws what the master draws.** When nothing matches, the panel
said Material UI's «Sin opciones» in the secondary grey with 14/16 padding. It now says «Sin coincidencias, intenta
con otras palabras claves.» in a row like an option at rest: 8/16 padding, 40 minimum height, `--fill--tertiary--default`
and `--text--base--default`, wrapping to a second line when it does not fit. The theme sets it for every
`Autocomplete`, and passing `noOptionsText` still replaces the text. The plain CSS layer draws it as `.menu-list__empty`.

**Changed: `size="sm" | "md" | "lg"` on the Material UI `CircularProgress` is no longer deprecated.** 2.0.0
deprecated the three names, and they stay: they draw Neo's icon sizes, 20, 24 and 32 px, as they did, and a length in
`size` still wins over them. They type-check, because Material UI types `size` as `number | string`, but your editor does
not suggest them: Material UI has no way to add names to `size`, in v5, v6 or v7. Nothing changes in what is drawn.

**Fixed: the component sheets of banner and sidebar name the variant each measure belongs to.** In their grouped
measures, a row said `full-photo=undefined` or `expanded=undefined`, and two `padding-inline` rows of the banner said
`device=mobile` with two different values. A measure that a more specific variant corrects now names the axis it
depends on: the sidebar is 256 px wide with `device=desktop, expanded=true`, 92 px with `expanded=false` and 360 px on
tablet. An axis that does not apply to a variant is left out, as `full-photo` on desktop. The HTML example of the
sidebar closes its code block, so the text after it is no longer inside. Nothing drawn changes.

**Changed: the component sheet of chips names the ✕ as its own part, `delete-icon`.** The sheet gave `icon` both the
glyph on the left and the ✕ of a removable chip. The ✕ is now `delete-icon`, the name of Material UI's `deleteIcon`
slot: 16 px, `--neo-icon-size-xs`, with the same color per state as `icon`. The theme draws it when the chip receives
`onDelete`, as before; `NeoChips` gains no prop. Nothing drawn changes.

**Changed: the rule for buttons that go together adds two sentences.** In `llms.txt` and in the README of
`@neo-design/mui`: with more than three actions, the less frequent go to an overflow menu; an action that deletes or
commits data goes in secondary or tertiary, with a label that says what it does. Both were in the usage guide of
`button-group` in Figma and did not travel.

**Fixed: inside a `<fieldset disabled>`, a native control looks disabled.** The browser disables the controls of a
disabled fieldset, but the theme drew the disabled look only from Material UI's `.Mui-disabled` class, which the
fieldset does not set: `NeoButton`, `NeoButtonIcon`, `NeoCheckbox`, `NeoRadioButton`, `NeoToggle`, `NeoPagination`,
`NeoTabs`, `NeoTextField`, `NeoTextArea`, `NeoCombobox` and `NeoInputFile` stopped responding but looked enabled. The
theme now draws the same disabled look from the control's own `:disabled`, and a label follows the control it wraps.
`NeoSelect` and `NeoChips` are not native controls: the fieldset leaves them operable and drawn as enabled, so pass
them `disabled`. A fieldset never disables a link. The plain CSS sheets are unchanged.

What is delivered, re-measured on this release:

- **34 components** with their `Neo*` wrappers, generated from their contract.
- **The Material UI theme** (v5 and v6), which dresses 41 MUI components.
- **The plain CSS layer**, for those who do not use React: 35 sheets with 1231 uses of `var()` and no
  unresolved variable.
- **169 icons** as a sprite module (`import { sprite } from '@neo-design/foundations/sprite'`), with
  their index.

## 2.0.0 — 2026-11-18

> The sidebar enters as `NeoSidebar`; the drawer and the bottom sheet require `onClose` in their types and say what calls it; the full-screen modal says when Esc closes it; `disabled` leaves the root of the tabs and the menu, where it did nothing; `required` no longer draws an asterisk next to the label of the fields, in React or in plain CSS, `mark` says it in words, and the theme also hides the asterisk Material UI adds to its own labels and next to a required checkbox or radio button; in the plain CSS layer the ✕ of the alert and the two modals is a tertiary button-icon, with its hover, pressed and focus states; the spinner of the file input sits in the slot of the remove button, as the master draws it; the spinner sends its size as a CSS length and the theme no longer forces 24 px on every `CircularProgress`; extending the theme with an object adds to Neo's global styles instead of deleting them; a link drawn as a button answers to the click; `onClose` of the drawer, the bottom sheet and the announcement bar has a real signature; `inputRef` takes the type of the Material UI base, and leaves the radio group, where it reached nothing; a disabled link stays off whatever its root is; the tabs pick the first tab when the stored one is not among them, and their ids no longer carry the value of the tab; the status region of the file input is in the box before its message; the snackbar announces through a region that is on the page before its message, and `action`, `ContentProps` and `children` leave its types, where they did nothing; the landmark of the breadcrumb is named in Spanish, «Ruta de navegación».

**Added: `NeoSidebar`, the main navigation of a product.** Titled groups that open and close (`type="group"`) or one
flat list (`type="list"`), with the profile and its menu at the bottom. The current option takes `aria-current="page"`
from `currentPath`, and each group and submenu is a button with `aria-expanded`. An option with `onClick` and no `href`,
such as signing out, is a button too, so it is reached with Tab and answers to Enter. The viewport width decides the layout:
from 992 it is a column on the left that folds into a rail of 92, where each option keeps its name in a tooltip; below
992 it is a bar with ☰ and a menu that opens over the page, a card of 360 on tablet and as wide as the screen below
720, closed with Esc, a press outside or its ✕. With the menu open the bar is left outside the modal, so the card
starts with its own ✕, named «Cerrar menú» and unpainted over the one in the bar: it is exposed to assistive
technology inside the menu, and it is the first Tab stop. `linkComponent` takes your router's link. The root is a `<nav>` named by
`aria-label`. It dresses MUI `Drawer` and takes its props, except `variant`, `anchor`, `open` and `onClose`, which the
sidebar sets itself; `expanded` with `onExpandedChange` folds it into the rail or opens its menu. Each group keeps its
open state by its `key`, or by its title when the title is text, so groups that change order or arrive later keep what
was open, and two groups with the same title no longer share a key; give a group a `key` when its title is not text.
The plain CSS layer has it as `.sidebar`, and the card of its menu starts with that ✕, `.sidebar__menu-close`.

**Breaking: `onClose` is required in `NeoDrawerProps` and `NeoBottomSheetProps`.** It was optional in the types,
although both components already needed it and warned in development without it. A `NeoDrawer` or a
`NeoBottomSheet` without `onClose` now fails type checking. **Migration:** pass the handler that sets your `open`
state to `false`. Code that already passed `onClose` does not change, and nothing changes at run time.

**Fixed: what `NeoModalFullscreen` says about closing with Esc.** Its documentation said Esc closes the modal,
with no condition, and `onClose` only said its presence draws the ✕. It shares its base with `NeoModalDialog`:
Esc closes it when it has `onClose`, and does nothing without it or with `disableEscapeKeyDown`, which reaches
Material UI untouched. `onClose` now says that with it Esc closes the modal and the ✕ is drawn, and that without it
an action has to let the person leave; the keyboard row of its doc says the same. The types, the component doc and
Storybook carry the new text; the component does not change.

**Fixed: what `NeoDrawer` and `NeoBottomSheet` say about `onClose`.** Its description only said that its presence
draws the ✕. Both need it, and warn in development when it is missing: without it there is no way out. `onClose`
now says so, and names what calls it: the ✕, Esc and a touch on the scrim, and in the bottom sheet also dragging
the handle down. Since it is required, their keyboard rows keep saying that Esc closes them. The component docs
and Storybook carry the new text; the components do not change.

**Breaking (plain CSS): the ✕ of the alert, the dialog and the full-screen modal, and the ← of the full-screen
modal, are written with the button-icon classes.** In the plain CSS layer they were a bare `<button>` that the
component sheet painted by itself, and they had no hover, no pressed state and only their own focus ring. They
are now a tertiary button-icon, like the ✕ of the drawer and the bottom sheet, and take its colors and its three
states from `button.css`; the component sheet only places them and sizes them. **Migration:** add the button-icon
classes to the existing element: `btn btn--tertiary btn--small btn--icon-only` before `alert__close`,
`btn btn--tertiary btn--medium btn--icon-only` before `modal-dialog__close`, and
`btn btn--tertiary btn--large btn--icon-only` before `modal-full__close` and `modal-full__back`. Without them the
button keeps the browser's default look. The component docs show the new markup. The `Neo*` components already
drew a tertiary button-icon and do not change; the contract of the dialog now says its ✕ is tertiary, as every
variant of the master draws it.

**Fixed: where the spinner of the file input sits while it loads.** The master draws it centered in the 32 px slot
of the remove button, and both layers drew it alone, 20 px wide against the end of the row, 6 px further out on
each side. It now has 6 px of inline margin in `NeoInputFile` and in `.field__file-spinner`, so it sits where the
master draws it and the loading text ends where it does in Figma. Nothing you can name changes.

**Documented: the color of each part in the states the master draws.** Twelve component docs (the bottom sheet, the drawer, the dialog, the full-screen modal, the menu, the checkbox, the radio button, the combobox, the select, the file input, the text area and the text field) now name the token a part keeps in a state where it had none, such as the value of a field in `error` or the ✕ of a drawer in `focus`: the token it keeps at rest, or the disabled one where the master greys it out. Nothing drawn changes.

**Documented: the color of the states the master does not draw.** The checkbox in `indeterminate`, the value of the combobox, the text area and the text field in `focus` (and of the combobox in `active`), and the panel of the combobox and the select in `focus` now name a token: the one of the state next to them in the master, which is what they already painted. The placeholder of the file input in `error` names the one the master binds. Nothing drawn changes.

**Documented: the icons of the button in `focus` and the placeholder of the text fields.** The left and right icons of the button now name their color in `focus`, the same one the master binds at rest. The placeholder of the text field and the text area names its color in `focus` and `error` (secondary, as at rest) and in `read-only` (the text color, which is what the master binds and the theme already painted). Nothing drawn changes in React.

**Fixed: the placeholder of a read-only text field in the plain CSS layer.** `.field--read-only .field__input::placeholder` now takes `--text--base--default`, as the theme and `.combobox--read-only` already did; the sheet left it in the secondary gray, so an empty read-only text field or text area looked different with and without React.

**Breaking: `disabled` leaves `NeoTabsProps` and `NeoMenuProps`.** The types published it on the root, where it
only reached the wrapping element: every tab and every option stayed operable, with no warning. Material UI does not
take it on `Tabs` or `Menu` either. Passing `disabled` to `NeoTabs` or `NeoMenu` now fails type checking, and
the component docs no longer list it. **Migration:** disable each item with `items[].disabled`. Nothing changes at
run time, because the prop disabled nothing.

**Breaking: `required` no longer draws an asterisk next to the label.** In `NeoTextField`, `NeoTextArea`, `NeoSelect`,
`NeoCombobox` and `NeoInputFile`, `required` also drew the Material UI asterisk after the label, deprecated since 1.3.0
in favor of `mark`. It still sets the native `required` and `aria-required`, so the form asks for the value and a
screen reader announces it; on screen, `mark` says it, and the field does not write it on its own. In the plain CSS
layer, `.field__label--required` is gone. **Migration:** pass `mark="Requerido"` where the asterisk was the only sign,
or `mark="Opcional"` on the optional fields if your form marks those instead. In plain CSS, put the label and
`<span class="field__mark">Requerido</span>` inside a `<div class="field__header">`, as the text-field doc shows. Neo's
theme also hides the asterisk Material UI adds to its own labels: a `FormLabel` inside a required `FormControl` or with
`required`, the `InputLabel` of a required `TextField` or of a `Select` in a required `FormControl`, and the
`FormControlLabel` of a required control, so `NeoCheckbox` and `NeoRadioButton` with `required` no longer draw it next
to their label either. It stays in the markup with `aria-hidden`, and the field or the control is still required; where
you build a field with Material UI directly, or use a checkbox or a radio button, and need a visible sign, write
«Requerido» next to its label (WCAG 3.3.2).

**Fixed: `aria-label` and `aria-labelledby` reach the control.** In `NeoTextField`, `NeoTextArea`, `NeoSelect`,
`NeoCombobox`, `NeoInputFile`, `NeoCheckbox`, `NeoRadioButton` and `NeoToggle`, the name you passed landed on the
box that wraps the control, an element with no role, so assistive technology did not announce it. It now goes to
the element with the control's role. `aria-describedby` in the text fields is still added to the field's own.

**Fixed: `inputProps` and `SelectDisplayProps` add to what the component sets.** An `inputProps` passed to
`NeoToggle` replaced the attributes of its inner input, and the switch lost `role="switch"` and its name. A
`SelectDisplayProps` passed to `NeoSelect` replaced its `aria-invalid`, `aria-readonly` and `aria-required`. Both are
now merged, and what you pass wins on the same key.

**Fixed: a disabled `FormControl` disables `NeoCheckbox`, `NeoRadioButton` and `NeoToggle`.** They set `disabled`
to `false` by default, and Material UI only inherits it from the form control when the prop is not set. A
`disabled` you pass still wins.

**Fixed: `NeoAlert` keeps the whole sentence in its description.** Every element among its children, such as a
`<strong>`, a `<span>` or a translated text, was taken out of the sentence and drawn next to it as a link. Now only
a link leaves the sentence: an `<a>`, a `NeoLink` or the Material UI `Link`. A router link goes as
`NeoLink component={…}`.

**Fixed: the size of the spinner travels as a CSS length, and the theme no longer forces it.** `NeoSpinner` wrote
`width: sm` and `height: sm` in the inline style of its root, which is not CSS, and six `!important` rules of the
theme set every `CircularProgress` to 24 px (20 and 32 for `sm` and `lg`). So a `CircularProgress` of your app with
`size={60}`, `size="3rem"` or its own `style` also measured 24. `NeoSpinner` now sends the icon-size token as its
size, the theme sets the 24 px default through `defaultProps`, and the `!important` are gone: a `CircularProgress`
with no `size` still measures 24, and one that asks for a size gets it. Nothing `NeoSpinner`, `NeoButton` or
`NeoInputFile` draw changes. A `CircularProgress` that passed an explicit `size` and relied on the theme shrinking
it to 24 px now draws the size it asks for. **Deprecated:** `size="sm" | "md" | "lg"` on the Material UI
`CircularProgress` still draws 20, 24 and 32 px through the theme; ask with `<NeoSpinner size="small | medium | large">`
or with a length instead.

**Breaking: the global styles of the theme travel as an object, no longer as an array.**
`themeOptions.components.MuiCssBaseline.styleOverrides` was `[object, raw sheets]`, and Material UI's `deepmerge`
merges plain objects and replaces anything else. So an app that added a global style of its own with
`createTheme(theme, { components: { MuiCssBaseline: { styleOverrides: { html: {…} } } } })` lost the CSS variables
of `:root` and the styles of the components with no Material UI base, and nothing warned: the components came out
without their colors, heights and shapes. The value is now one plain object, with the raw sheets under a key of its
own, so extending the theme with an object adds to Neo's globals, and so does a variable of your own in `:root`.
An app that does not extend the theme draws the same. A function or a string passed alone as `styleOverrides` still
replaces the whole value, which is how Material UI treats them: hand back
`theme.components.MuiCssBaseline.styleOverrides` first, as `docs/dev/INTEGRATION.md` shows. The raw sheets now arrive
inside an `@supports` block whose condition is a custom property, which holds wherever CSS variables exist; it was
measured in Chrome, and not yet in Firefox or Safari.
**Migration:** code that read the value by position, as an array, reads the object itself; an app that copied
Neo's globals by hand to keep them while extending can drop the copy.

**Fixed: a link drawn as a button answers to the click.** The disabled link is an `<a>` with no `href`, and the
theme and the plain sheet dressed that state with `:not([href])` without naming the element. A `<button>` never
carries an `href`, so the Material UI `Link` with `component="button"`, a `NeoLink` with `component="button"` and
a `<button class="link">` in the plain CSS came out in the disabled color and with `pointer-events: none`: the
click never reached them. The rule now names the anchor, `a.link:not([href])` in the plain sheet and the same in
the theme, and the theme also dresses `aria-disabled="true"`, which a disabled `NeoLink` carries on whatever
element it draws. A disabled `NeoLink` is still off, as an anchor or as a button, and so is an `<a>` with no
`href`; in the plain CSS a disabled button takes `.link--disabled`, as before. Measured in Chrome.

**Fixed: `onClose` of `NeoDrawer`, `NeoBottomSheet` and `NeoAnnouncementBar` has a real signature.** The types
published it as `(...args: unknown[]) => void`: a handler typed with the Material UI type did not compile, and
one written inline could not read its event. Each one now says what the component calls it with. The
announcement bar passes the click on the ✕, as `NeoAlert` does. The drawer passes the event and the reason,
`'backdropClick'` or `'escapeKeyDown'`, when Esc or the backdrop close it, and the event alone from the ✕. The
bottom sheet does the same, and passes nothing at all when a swipe closes it, so its event is optional: read it
with `event?.`. A handler typed `DrawerProps['onClose']`, `SwipeableDrawerProps['onClose']` or
`AlertProps['onClose']` compiles, and so does every handler that compiled before.

**Fixed: `inputRef` takes the type of the Material UI base.** In `NeoTextField`, `NeoTextArea`, `NeoInputFile`,
`NeoCheckbox`, `NeoToggle` and `NeoRadioButton` it was `Ref<unknown>`, narrower than the base: a callback ref
written inline, `inputRef={(el) => el?.focus()}`, received `unknown` and did not compile. It is now `Ref<any>`,
as `InputBase` and `SwitchBase` declare it. It reaches the `<input>` of each one, and the `<textarea>` of the
text area. Measured in Chrome.

**Breaking: `inputRef` leaves `NeoRadioGroupProps`.** The type published it on the group, whose base, the
Material UI `RadioGroup`, does not have it: the ref stayed empty, a callback ref was never called, and the prop
ended as an `inputref` attribute on the `<div>` of the group, with a React warning in development. Measured in
Chrome. **Migration:** put `inputRef` on the `NeoRadioButton` whose `<input>` you need; there it works.

**Fixed: a disabled `NeoLink` stays off whatever its root is.** `NeoLink` disables itself by dropping the `href`,
and that only turns off its own `<a>`. With `component` the root is something else, a button or the link of a
router, which builds its destination from another prop such as `to`: disabled, it stayed in the tab order, and
activating it navigated and ran the `onClick` of the app. A disabled `NeoLink` now cancels its activation, so the
router does not navigate and the `onClick` of the app does not run, and a root that comes through `component`
leaves the tab order with `tabIndex={-1}`, also when the app asks for another `tabIndex`. The disabled `<a>` with
no `component` draws the same markup as before. Measured in Chrome with the `Link` of `react-router-dom@6`. Not
measured: a root that requires the `href` the disabled state removes, such as the `Link` of Next.js.

**Fixed: `NeoTabs` picks the first tab when the stored one is not among its tabs.** Uncontrolled, it stored the
selected value once, on the first render. When the `items` arrived later, when the selected tab was removed, or
when `defaultValue` named a tab that does not exist, no tab was selected and no panel was shown, and Material UI
warned in the console. The selected tab is now derived on every render from the tabs there are: the stored one
when it is among them, the first one otherwise. A controlled `value` reaches Material UI as before. Measured in
Chrome.

**Fixed: the ids of `NeoTabs` no longer carry the value of each tab.** The id of a tab and the id of its panel
were built with the `value` of the item, so a value with a space, such as `"my plan"`, gave an id with a space.
`aria-controls` and `aria-labelledby` take a list of ids separated by spaces, so both pointed at nothing and the
panel lost its name. The pair of ids now goes by position, `…-tab-0` and `…-panel-0`. A test or a selector that
read those ids by value has to change; selecting by role keeps working.

**Fixed: the status region of `NeoInputFile` is in the box before its message.** The loading text was a
`role="status"` span created when the load began, already carrying its text, and VoiceOver with Safari does not
announce a status region that arrives already filled; it does announce one that is already there when its text
changes. `NeoInputFile` now draws the region in every state, empty, right after the native `<input>`, and loading
only sets its text. Empty, it takes no room: nothing drawn changes. In the plain CSS layer, keep
`<span class="field__file-loading" role="status"></span>` in the box from the start, with nothing inside, not even
a space, and set its text when the load begins; the documentation of the component shows it in every example.
Measured in Chrome: it is the same node before, during and after the load, and the box keeps its geometry. Not
measured with a screen reader on this component: the rule comes from the measurement on plain status regions.

**Fixed: `renderValue` of `NeoSelect` receives the value with its type.** `NeoSelect` is generic over its value, as
Material UI `Select` is, but the types published `renderValue` as `(valor: unknown) => ReactNode`: the function
could not read the value without narrowing it by hand, and a function annotated with the Material UI type,
`SelectProps<string>['renderValue']`, did not compile. It is now the type of the base with the same parameter,
`SelectProps<Value>['renderValue']`: with `value="cl"` the function receives a `string`. A function written for
`unknown` keeps compiling, and nothing changes at run time: the component already called it with the value as it
is, with or without `placeholder`.

**Fixed: the snackbar keeps its motion when the app passes its own `TransitionProps`.** The theme carried the
motion of the snackbar, the shift on the way in and on the way out and its two curves, in the default
`TransitionProps` of `MuiSnackbar`. Material UI merges the defaults of the theme with the props of the component
at a single level, so an app that passed its own `TransitionProps`, for example `TransitionProps={{ onExited }}`
to show the next message of a queue, replaced the whole object: the pill faded in place, with the curve of
Material UI. And an app that passed its own `TransitionComponent`, such as `Slide`, received in it the hooks
written for the transition of Neo. The motion now lives in the transition itself, which the theme sets as the
default `TransitionComponent` of `MuiSnackbar`: the `TransitionProps` of the app reach it, its hooks run along
with those of the app, and a `TransitionComponent` of the app receives nothing from it. In `themeOptions`,
`components.MuiSnackbar.defaultProps` no longer has `TransitionProps`, and its `TransitionComponent` is the
transition of Neo, no longer `Fade`: code that read or spread that default has to stop, and the transition can be
read at `theme.components.MuiSnackbar.defaultProps.TransitionComponent`. Measured in Chrome.

**New: `NeoSnackbar` warns in development when its ✕ is drawn and there is no `onClose`.** The ✕ is drawn by
`closable`, on by default, and clicking it calls `onClose`: without the handler the click did nothing, and
nothing said so. In development the console now says it. Pass `onClose`, or turn the ✕ off with
`closable={false}`. Nothing changes in production, nor in the types.

**Fixed: `NeoSnackbar` announces through a region that is on the page before the message.** The pill was the live
region, and it reached the page with its text already inside, because Material UI does not render a closed
snackbar. A screen reader announces text that reaches a live region that was already there; one that arrives
written is not announced by every screen reader. `NeoSnackbar` now renders, next to the `Snackbar` and whether it
is open or closed, a visually hidden `<span class="NeoSnackbar-status" role="status" aria-live="polite">`: it is
empty until the snackbar opens, takes the text of `message` then, follows it if it changes, and is emptied when the
snackbar closes. The pill keeps `role="status"` and carries `aria-live="off"`, so the message is not said twice.
Nothing changes on screen. What to know: keep `NeoSnackbar` mounted and drive it with `open`, because mounted
already open the region and its text arrive together, as before; the region is one more child of whatever contains
the snackbar, there even when it is closed, so a rule that counts children sees it: with the snackbar as the first
child of a `Stack` with `spacing={2}`, the element that follows sits 16 px lower, also while the snackbar is
closed, and with `useFlexGap` it does not move, so render the snackbar outside a container that spaces its
children; and while the snackbar is open a test that looks for `role="status"` finds two elements, the region and
the pill. A `message` that is a node is announced by its text. In the plain CSS layer the
region is `.snackbar__status`, a rule that hides it: the page keeps the `<span>` in its HTML from the start, writes
the text into it when the snackbar appears and clears it when it leaves, and the pill carries `aria-live="off"`;
the component doc shows it. Measured in Chrome, on the installed package. **Not listened to with a screen reader
yet:** the pattern is the one measured with VoiceOver and Safari on the loading indicators.

**Breaking: `action`, `ContentProps` and `children` leave `NeoSnackbarProps`.** The types inherited them from the
Material UI `Snackbar`, and `NeoSnackbar` did nothing with them: it draws its own pill inside the `Snackbar`, and
Material UI ignores `action` and `ContentProps` when the snackbar has a child, and the pill took the place of any
`children`. Passing one of the three now fails type checking, and the component no longer hands them to Material
UI. **Migration:** the action goes in `actions` and the text in `message`; `ContentProps` has no replacement,
because the pill belongs to the component. Nothing changes at run time, because the three did nothing.

**Breaking: the landmark of `NeoBreadcrumbs` is named «Ruta de navegación».** The `<nav>` was named «Breadcrumb»,
an English word that a screen reader set to Spanish reads aloud, while the other names the components put are in
Spanish. An `aria-label` of the app still replaces it. **Migration:** a test or a selector that looked for the
landmark by the name «Breadcrumb» has to look for «Ruta de navegación», or the app passes
`aria-label="Breadcrumb"` to keep the old one. In the plain CSS layer the name is written by the page, and the
example of the component doc now writes the Spanish one.

What is delivered, re-measured on this release:

- **34 components** with their `Neo*` wrappers, generated from their contract.
- **The Material UI theme** (v5 and v6), which dresses 41 MUI components.
- **The plain CSS layer**, for those who do not use React: 35 sheets with 1212 uses of `var()` and no
  unresolved variable.
- **169 icons** as a sprite module (`import { sprite } from '@neo-design/foundations/sprite'`), with
  their index.

---

## 1.4.0 — 2026-11-10

> The status badges draw as the master; the dialogs say how many actions they take, warn past that and say how they close; the docs name the `Neo*` piece that goes inside; the text field, the text area and the file input say how their description reaches the API; the snackbar and the menu say who closes them; the properties table says who decides eight more axes; the component map names the piece a repeated property comes from; disabled fields dim their placeholder and counter; a long snackbar message wraps; React 17 is accepted.

**Fixed: the status badges of `NeoBadge` draw as the master.** The `neutral` type draws its border with
`--border--base--default`, the color the master binds and the plain sheet already used, instead of
`--border--base--secondary`, a much lighter gray. The five status types (`neutral`, `info`, `success`, `warning`
and `error`) align their row to the start, as the master, instead of inheriting the center of MUI `Chip`: it does
not show while the badge hugs its text, and it does when a container stretches it. Only the Material UI theme
changes; the plain CSS layer already drew both. The API does not change.

**Fixed: what the dialogs say about their actions and about closing.** The description of `actions` said «One
at most» in `NeoModalDialog`, `NeoModalFullscreen`, `NeoBottomSheet` and `NeoDrawer`, whose contracts allow two;
it says «Two at most: primary and secondary». In `NeoModalDialog`, `onClose` says that with it Esc and a click
outside close the dialog and the ✕ is drawn while `closable` is on, and that without it only the actions close
the dialog; `closable` says it is `true` by default. Its documentation said Esc always closes, and it closes when
the dialog has `onClose`. The `modal-dialog` doc also says when the ✕ stays: with "Save" and "Discard" both
buttons act, so the ✕ is the Cancel. The types, the component docs and Storybook carry the new text; the
components do not change.

**Fixed: the `description` row of `NeoTextField`.** The properties table said the axis is «Figma only: it does not
reach the API». It reaches it as the text of `description`, and the part is drawn when that text exists, so the
row says «not a prop: it follows what is composed inside». The root of the field carries `data-description`,
`"true"` or `"false"`. The API does not change.

**Added: the `description` row of `NeoTextArea` and `NeoInputFile`.** Both draw the shared label piece, as
`NeoTextField` does, and their properties tables now name its `description` axis: «not a prop: it follows what is
composed inside». The tables also say which master each property belongs to, and list the properties of the label
piece. The root of each field carries `data-description`, `"true"` or `"false"`. The API does not change.

**Fixed: the `info` icon drops a path that drew nothing.** `semantic/info` carried a filled path that only ran a
horizontal line, `M9.69231 16.6154H14.3077Z`, which encloses no area. The sprite, `svg/semantic/info.svg` and its
hash in `index.json` change, and the icon draws the same. No other icon changes: the build now
writes every icon in one form, with attributes in a fixed order, so Figma writing the same drawing differently
no longer moves the sprite.

**Added: the dialogs and the banner warn when they get more actions than the master draws.** In development,
`NeoModalDialog`, `NeoModalFullscreen`, `NeoBottomSheet` and `NeoDrawer` warn with a third action, and `NeoBanner`
with a second one, with the reason their contract gives. They count the actions the way they order them, so a
fragment counts its children. The API does not change and nothing is drawn differently.

**Fixed: the documentation names what goes inside.** The `actions` of the four dialogs, `NeoBanner`, `NeoSnackbar`
and `NeoEmptyState` say they take a `NeoButton`, and the dialogs also MUI's `Button` with the theme;
`NeoAnnouncementBar`, a `NeoLink` or a `NeoButton`; the `children` of `NeoBreadcrumbs`, one `NeoLink` per level;
and those of `NeoBadge`, the element the indicator anchors to, such as a `NeoButtonIcon`. The types, the component
docs and Storybook carry the new text.

**Fixed: the `modal-dialog` component doc says the maximum height of each size**, 600 · 700 · 740 · 840, which the
theme and the plain CSS layer already applied, and that the states of the ✕ come from `button-icon`.

**Added: React 17.** `@neo-design/mui` accepts React `^17 || ^18 || ^19`; Material UI stays at `>=5.18.0 <7`,
so an app on an earlier Material UI 5, such as 5.0, upgrades within that major: before 5.16.7 the package does
not load, because Material UI does not export `version` yet.
On React 17 the app mounts with `ReactDOM.render`, or with `ReactDOM.hydrate` over server-rendered HTML. The
components that give themselves an id when none is passed, to link a control with its label, its help or its
panel, take it from Material UI's `unstable_useId`, as Material UI's own components do. On React 18 and 19 that
is `React.useId`, and the HTML does not change. On React 17, those ids are not in the server HTML, and the
references to them are set after the first effects, without pointing to a missing element. The measured
combinations are in the versions table of the Integration guide. The API does not change.

**Fixed: `NeoBanner` in `small` on desktop.** The description is cut at two lines, as the master draws it, in the
Material UI theme and in the plain CSS layer; it was cut at three. Its text style was already `Body/md-Regular`, and
the component doc now says so per size: it said `Body/lg-Regular` for every desktop banner. The component doc also
says the icon is omitted in `medium`, as the master and the sheet already did. Actions wrapped in a fragment are
dressed one by one: each gets its `size`, and two of them warn as two. The API does not change.

**Fixed: `NeoModalDialog` and `NeoModalFullscreen` pass `PaperProps` to MUI `Dialog` once.** It was written twice
and the second one always won: the one that keeps the app's `PaperProps` and adds the dialog's type. The first had
no effect. Nothing is drawn differently and the API does not change.

**Fixed: the component map says every default the theme sets.** `COMPONENT-MAP.md` cut the defaults of `Tooltip`,
`Snackbar` and `Menu` at their first closing brace: `Menu` lacked `transformOrigin`, `Snackbar` lacked
`TransitionProps` and `anchorOrigin`, and `Tooltip`'s ended inside `slotProps`. Each line now carries the whole
`defaultProps`; a function shows its signature with its body elided, `(node) => {…}`. The theme does not change.

**Fixed: what the component map says about a component with no theme block of its own.** `COMPONENT-MAP.md`
gave `bottom-sheet` and `chips-group` the text written for `TextField`: a composite whose root is `FormControl`,
dressed by a block that lets `Select` and `Autocomplete` inherit its chrome. Neither renders that way. Each of the
four components without a block now says what the installed Material UI renders: `SwipeableDrawer` renders
`Drawer`, `RadioGroup` renders `FormGroup`, and `TextField` renders `OutlinedInput` when `variant="outlined"`, and
the theme dresses that piece in its own block. The theme does not change.

**Fixed: the component map says which master a repeated property comes from.** In the table «Each master property,
and how to request it in React» of `COMPONENT-MAP.md`, `badge` listed `type` twice and `breadcrumbs` listed `state`
twice: one row from the component's master and one from a piece inside it, with different answers and nothing to tell
them apart. The row that comes from the piece now names it: `type` of `badge/state` and `state` of
`_breadcrumbs/item`. The table also lists the `state` of `_field/icon-tooltip`, the ⓘ of the five fields: its `hover`
is drawn by the browser and does not reach the API. The components do not change.

**Fixed: Support links to the versions table.** The link from `SUPPORT.md` to the measured combinations of React
and Material UI pointed to a section that does not exist in `INTEGRATION.md`; it now goes to «1 · Install», where
the table is.

**Fixed: what the snackbar says about closing.** Six texts said it goes away on its own: the description of
`NeoSnackbar`, `llms.txt`, the component doc and the theme. It does not: when `autoHideDuration` runs out, Material
UI calls `onClose` with `'timeout'`, and without `onClose` it does not even start the timer. The texts now say that
the snackbar asks to be closed and the screen that opened it sets `open` to false. `onClose` gets its own
description in `NeoSnackbar`, which draws the ✕ with `closable`, and in `NeoMenu`, which has no ✕; the shared one
said its presence draws the ✕. The types, the component docs and Storybook carry the new text; the components do
not change.

**Fixed: the `input-file` doc says its ⓘ is two-colored.** As the `text-area` doc does: the SVG brings the disc and
the glyph in their own colors, so the CSS only sets the size.

**Fixed: a stale comment in the plain `text-field` sheet.** It said that in error the master shows the help text
and the error message as separate layers. The footer has one text slot, and in error the message takes the place
of the help text. Only the comment changes.

**Fixed: a disabled field dims its placeholder and its counter in the plain sheets.** In `text-field`, `text-area`
and `combobox`, the placeholder of a disabled field stayed in `--text--base--secondary`, and so did the counter of
`text-field` and `text-area`; both now take `--text--base--disabled`, as the contracts and the theme already did.
The theme does not change.

**Fixed: the placeholder of a read-only `combobox` in the plain sheet.** It takes `--text--base--default`, as the
contract and the theme already did, instead of the secondary color. The theme does not change.

**Fixed: the gap before the ⓘ in the `select` and `combobox` docs.** The HTML example left a line break between the
label and the ⓘ button, and the browser drew it as a space on top of the 4 px of the label row. The comment now
bridges the break, as in `text-field`.

**Fixed: a long `NeoSnackbar` message wraps on desktop.** The message did not grow and did not shrink, so a text
longer than the snackbar ran out of it and off the screen. It still hugs its text, so the action stays next to it,
but it now shrinks and wraps inside the snackbar's maximum width, in the theme and in the plain sheet. Mobile does
not change: it still clamps at two lines.

**Fixed: the properties table says who decides eight axes that are not a prop.** It said «Figma only: it does not
reach the API» of `label-wrap` in `text-field`, `text-area`, `select`, `combobox` and `input-file`, of `error-type`
in `input-file`, of `step` in `spinner` and of `options` in `tabs`, and all eight reach the code. The label wraps as
far as its text needs and the error message is the `helperText` the product writes («it follows from the text it
receives»), the spinner's animation runs through its eight frames, and the number of tabs follows from `items`.

**Fixed: a disabled `NeoPagination` turns off the whole list.** The current page kept MUI's gray and the «…» faded
with MUI's opacity. Now the current page takes `--text--base--disabled` on `--fill--base--disabled`, like a disabled
primary button, and the «…» takes `--text--base--disabled`, in the Material UI theme and in the plain sheet, where
the list carries `pagination--disabled` on its root and `disabled` on every button. The master draws it too: in the
properties table of the component sheet, the `state` axis of `_pagination/item` adds `disabled-selected`, the current
page of a disabled list, and the «…» can be `default` or `disabled`. The API does not change.

**Fixed: two color rows in the `combobox` and `snackbar` docs.** The placeholder of an empty `combobox` in error is
`--text--base--secondary`, as in `text-field` and `select` and as the theme and the plain sheet draw it; the doc
said the default text color, which is the color of the value. The snackbar icon takes `--icon--base--contrast`, the
color the sprite carries; the doc said `--surface--base--default`. Both are white today. The theme, the plain sheets
and the API do not change.

What is delivered, re-measured on this release:

- **33 components** with their `Neo*` wrappers, generated from their contract.
- **The Material UI theme** (v5 and v6), which dresses 40 MUI components.
- **The plain CSS layer**, for those who do not use React: 34 sheets with 1083 uses of `var()` and no
  unresolved variable.
- **169 icons** as a sprite module (`import { sprite } from '@neo-design/foundations/sprite'`), with
  their index.

---

## 1.3.0 — 2026-10-30

> Three new components: the breadcrumb, the pagination and the file field; the field family shares its header, with `description` and `mark`, and the text area gets its own page; hover no longer sticks on touch screens, `NeoToggle` works on the first MUI 6 releases, and the docs gain rules for composing a screen.

**Added: `NeoBreadcrumbs`, the breadcrumb.** It shows where the page sits within the site and lets the person go
back to any level above it. Each level is a link and the last item is the current page, with `aria-current="page"`;
the root is a `<nav>` named «Breadcrumb». With more than four levels the route collapses on its own into the first
level, a «…» and the last two. The «…» is a button: it expands the route in place and moves focus to the first level
that appeared. One size, 14/20, at every width; if the route does not fit, it wraps. On a dark background the root
carries `data-surface="inverse"`. It dresses MUI `Breadcrumbs`. The plain CSS layer has it as `.breadcrumbs`.

**Added: the `system/ellipsis` icon**, three horizontal dots: the glyph of the breadcrumb's «…».

**Added: the `system/paperclip` icon**, the attachment clip.

**Added: `NeoPagination`, the pagination.** It splits a long list into pages and lets the person
move between them. The root is a `<nav>` named «Paginador»; the current page carries `aria-current="page"`, and the
two arrows stay in place and are disabled at the ends. Each place is a pill 32px high and at least 32px wide; the
pages that do not fit fold into a «…». From 576px wide there is one page on each side of the current one; below, the
current one alone between the first and the last. With a single page it renders nothing, and after a click focus
stays on the number that was pressed. It dresses MUI `Pagination`. The plain CSS layer has it as `.pagination`.

**Changed: the fields share their header and their help.** `NeoTextField`, `NeoTextArea`, `NeoSelect` and
`NeoCombobox` take two new props: `description`, a line under the label that joins `aria-describedby`, and `mark`,
the «Requerido» or «Opcional» at the end of the label row. `required` still sets the native `required` and
`aria-required`; the asterisk it draws next to the label is deprecated and stays until the next major. `NeoTextArea`
has its own contract and page instead of being `type=text-area` of the text field, and its API does not change. The
plain CSS layer adds `text-area.css`, which loads after `text-field.css`.

**Added: `NeoInputFile`, the file field.** It attaches one file from the device: the person chooses it,
or drops it on the field, and sees its name and size. It shares the label, the help and the error of the other
fields; the control is the native `<input type="file">`, and the trash button removes the file and returns the focus
to the field. It dresses MUI `OutlinedInput`. The plain CSS layer has it as `input-file.css`.

**Fixed: the link of `NeoAnnouncementBar` is the `sm` size of `link`.** The master instantiates `link` in
`size=sm, surface=inverse`: Noto Sans Bold 14/20 with a minimum height of 24. The Storybook example now mounts
`NeoLink` instead of a bare `<a>`; the theme and the plain sheet give the bar that typographic context
(`Body/md-Bold` and the 24 minimum), because `NeoLink` has no size prop and inherits it. On mobile the message
drops the 2px of top padding the master does not draw. The bar measures 108 on mobile, as the master, and 72 on
desktop, as before. The API does not change.

**Docs: what dev copies mounts the whole system.** The install command brings `@fontsource/noto-sans` with the two
packages, and the mount block of the README and of Integration carries its four pieces: the three font weights,
`ThemeProvider`, `CssBaseline` and the sprite. The links to the Figma library and to the Storybook head the README,
the Integration guide and the page of each package.

**Fixed: hover no longer sticks on touch screens.** The `:hover` rules of the theme and of the plain sheets sit
inside `@media (hover: hover)`, so a tap no longer leaves a component painted as hovered. With a mouse the colors
are the same as before.

**Fixed: `NeoToggle` on the first MUI 6 releases.** Measured on 6.0.0 and 6.4.0, the input came out without
`role="switch"` and without its accessible name, and React warned about `slotProps`. It now picks the input prop
by the installed version of MUI. The API does not change.

**Fixed: the modals on a narrow screen.** `NeoModalDialog` leaves 16px on each side, so `xs` measures 343 on a 375
screen, as the master. Stacked actions share one edge and one width: MUI's margin on the second one is gone.

**Fixed: `NeoBanner` draws its text as the master.** The description of `medium` on desktop is 16/24, and the texts
are 4 apart between title and subtitle and 8 down to the description.

**Fixed: smaller details in the fields, the alert and the plain button.** The ⓘ of a field opens with one tap on a
touch screen. The helper row of `NeoTextField` and `NeoTextArea` aligns to the top, so with a two-line helper the
counter stays by the first line. A `NeoLink` inside `NeoAlert` draws one underline instead of two. In the plain CSS
layer, `.btn` cancels the border the browser gives a `<button>`, so `md` measures 40 and not 44; `secondary` and
`tertiary` take the disabled background, and the focus of `secondary` on inverse keeps its 2px gap.

**Docs: rules for composing a screen.** `llms.txt` and the README of `@neo-design/mui` add containment, images by
context, shadows, Brand against primary and how buttons compose, and the 80/20/10 color rule now bounds the page
background and the inverse surface.

**Docs: what dev reads to mount Neo.** The Next.js recipe names `AppRouterCacheProvider` from `@mui/material-nextjs`,
without which the page fails to hydrate; the README of `@neo-design/mui` says which sheets to import; and the version
table in Integration is measured again, from React 18 and MUI 5.18 up to what an empty project installs today.

What is delivered, re-measured on this release:

- **33 components** with their `Neo*` wrappers, generated from their contract.
- **The Material UI theme** (v5 and v6), which dresses 40 MUI components.
- **The plain CSS layer**, for those who do not use React: 34 sheets with 1079 uses of `var()` and no
  unresolved variable.
- **169 icons** as a sprite module (`import { sprite } from '@neo-design/foundations/sprite'`), with
  their index.

---

## 1.2.1 — 2026-10-09

> The theme no longer makes Emotion warn in the console, and six component specs now declare their limits or their neighbors, read from the usage guide in Figma.

**Fixed: the theme no longer makes Emotion warn about `:first-child`.** In development, Emotion warned that the
pseudo-class is potentially unsafe with server-side rendering. The warning came from the theme, so it reached every
app that used it. The title rule of `NeoModalFullscreen` now checks for the back button before the title, and the
plain sheet of `NeoBrandLoader` counts its messages with `:nth-of-type`. Nothing changes on screen.

**Changed: six specs declare their limits or their neighbors.** Each one comes from the usage guide in Figma:

- `button`: one primary action per screen.
- `aspect-ratio`: only the five ratios of its axis.
- `chips-group`: one selection mode per group.
- `text-field`: a label of 1–3 words and a helper text of one line.
- `announcement-bar` and `snackbar`: which component to use instead, and when.

**Changed: the axes of `NeoButton`, `NeoButtonIcon` and `NeoModalDialog` follow the order of their master.** The
specs, `llms.txt` and the types list them as Figma shows them: `type`, `size`, `variant`, `surface`, and in the
dialog `type` before `size`. The API does not change: only the order.

What is delivered, re-measured on this release:

- **29 components** with their `Neo*` wrappers, generated from their contract.
- **The Material UI theme** (v5 and v6), which dresses 37 MUI components.
- **The plain CSS layer**, for those who do not use React: 30 sheets with 964 uses of `var()` and no
  unresolved variable.
- **167 icons** as a sprite module —`import { sprite } from '@neo-design/foundations/sprite'`—, with
  their index.

---

## 1.2.0 — 2026-10-08

> A new component —the announcement bar—, loaders that expose their role to screen readers, and the rules for implementing a Figma node.

**Added — `NeoAnnouncementBar`, the announcement bar.** An operational notice —hours, care, services— above
everything, over the header: one per screen, with at most one action (a link or a button) and an optional ✕. It is
not a semantic message, so it does not take the info or warning family. It is a `region` with an accessible name,
not an `alert`: it is already there when the page loads and must not interrupt. Below 720px the action moves to
its own row under the text. It dresses MUI `Alert` with `variant="announcement"`. The plain CSS layer has it as
`.announcement-bar`.

**Changed — the loading container of `NeoSkeleton` and `NeoSpinner` carries `role="status"`.** Its
`aria-label` was on a `div` with no role, and ARIA does not allow naming a `generic`: what a screen
reader did with that name was up to the reader. With `role="status"` it exposes role, name, `polite` and `busy`.

**Changed — the loader sheets no longer promise that the loader is announced when it appears.** Measured with
VoiceOver and Safari: a region that arrives already filled is not announced, so `NeoSkeleton`, `NeoSpinner` and
`NeoBrandLoader` are read in page order, not announced. The sheets say so.

**Added — how to implement a Figma node, in `llms.txt` and the `@neo-design/mui` README.** Three rules: ask
instead of inventing what the design does not say, reuse what the sibling components already do, and one
instance is one `Neo*`. A `…` in a snippet marks what the design cannot say: complete it with a visible pending
or ask.

**Changed — `NeoModalDialogProps` lists `description` before `title`.** The API does not change: only the order.

What is delivered, re-measured on this release:

- **29 components** with their `Neo*` wrappers, generated from their contract.
- **The Material UI theme** (v5 and v6), which dresses 37 MUI components.
- **The plain CSS layer**, for those who do not use React: 30 sheets with 964 uses of `var()` and no
  unresolved variable.
- **167 icons** as a sprite module —`import { sprite } from '@neo-design/foundations/sprite'`—, with
  their index.

---

## 1.1.0 — 2026-10-07

> Two new components —the skeleton and the brand loader— and fixes that bring the code closer to the masters.

**Added — `NeoSkeleton`, the loading placeholder.** It takes the shape of the content to come —`text`,
`circular` or `rounded`— on the first load of a page or a section whose structure is already known, and the
content takes its place all at once. It has a single `wave` animation, which stops under reduced motion, and it is
decorative: it carries `aria-hidden`. It dresses MUI `Skeleton`. The plain CSS layer has it as `.skeleton`.

**Added — `NeoBrandLoader`, the brand loader.** The animated isotype for a wait, centered on the screen,
with the `messages` that say what is being done: at least one, up to five. It has no MUI base. The plain
CSS layer has it as `.brand-loader`.

**Added — how to build a screen, in `llms.txt`.** Color is mostly neutral (80 / 20 / 10); a link is always
underlined and takes the color of the text around it; a link that stands alone takes its size and weight from
`variant`; titles take theirs from a type style. The guide also lists the `onChange` signature of each component
—the event always comes first—, and the list of what Neo does not have now names the selectable card and the
navigation item with an active state.

**Changed — a link is always underlined.** The theme no longer hides the underline with `underline="none"`, and
the type of `NeoLink` says so.

**Changed — the tooltip sits 8px from its trigger**, counted to the tip of the arrow, as the master draws it.

**Changed — the spinner arc follows the master**: MUI's `CircularProgress` arc with round ends, filling its box.
The stroke is thinner —1.64, 1.96 and 2.62px for `small`, `medium` and `large`, where it was 2, 2 and 3—. In the
plain CSS layer it moves like MUI's, with the same HTML as before, but the arc is now the `::before` painted with
`background-color` through a mask: a rule that recolored `.spinner` with `border-top-color` no longer applies; set
`background-color` on `.spinner::before`.

**Changed — the plain CSS layer animates hover only where MUI does, with MUI's timings.** The field borders, the
combobox chevron and the tabs no longer animate.

**Changed — the drawer content is a column**, in both layers, like the master's scroll container: a child with
`flex: 1` fills the height that is left, also when there are no actions. The margins between its children no longer
collapse, and a child with its own `overflow` —a card, a table container— can shrink: give it `flex-shrink: 0` to
keep its height.

**Fixed — `NeoModalDialog` and `NeoModalFullscreen` carry `aria-modal="true"`.** MUI's `Dialog` gives
`role="dialog"` but not `aria-modal`.

**Fixed — an actions bar that arrives empty is not drawn** in `NeoModalDialog`, `NeoModalFullscreen`,
`NeoDrawer` and `NeoBottomSheet`, and a drawer without actions lets its content grow.

**Fixed — the tooltip arrow in the plain CSS layer points to its trigger** in all eight placements.
**Migration:** the modifier now names where the tooltip sits, as MUI's `placement` and the master do —`.tooltip--top`
sits above its trigger, with the arrow pointing down—. In 1.0.0 it named the side of the arrow, so top and bottom,
and left and right, are swapped: a tooltip placed below its trigger with `.tooltip--top` now takes `.tooltip--bottom`,
and `.tooltip--top-start` becomes `.tooltip--bottom-start`. The 8px gap comes with the class, as a margin.

**Fixed — every prop in the published `.d.ts` has its description**: fifteen were blank.

**Fixed — the ✕ of `.drawer` and `.bottom-sheet` in the plain CSS layer is a `button-icon`.** The sheets drew it
with no size, and the glyph took the browser's default of 300 × 150. It takes the `btn` classes of its size.

**Fixed — the developer docs.** `INTEGRATION.md` says all 30 exports render, as the install measures; `llms.txt`
names `NeoDrawer` among the overlays that manage their own focus, and `TextField multiline` among the ones that need
their wrapper; and eleven lines in Spanish —four in prose, seven in code comments and in `MODEL.md`— are in English.

**Fixed — the brand loader no longer promises how a screen reader announces it.** Its sheet and its `.d.ts` said
the wait is announced once, with the first message; that is not measured. They now say what is known —only the first
message is exposed— and how to make the wait announced: a `role="status"` region on the page from the start.
`NeoSkeleton` says that it always animates with `wave`.

**Changed — every component sheet in `docs/components/` is generated from its contract**, so what a sheet says
and what the component does come from the same source. The `NeoButton` sheet no longer teaches a wrong
`aria-label` for the loading state.

What is delivered, re-measured on this release:

- **28 components** with their `Neo*` wrappers, generated from their contract.
- **The Material UI theme** (v5 and v6), which dresses 37 MUI components.
- **The plain CSS layer**, for those who do not use React: 29 sheets with 934 uses of `var()` and no
  unresolved variable.
- **167 icons** as a sprite module —`import { sprite } from '@neo-design/foundations/sprite'`—, with
  their index.

---

## 1.0.0 — 2026-10-01

> The first stable version: what `1.0.0-rc.7` delivered, plus a guide for what the screen owns. From here on, renaming or removing anything you can name is a MAJOR version.

**Added — what accessibility belongs to the screen, in `llms.txt`.** Each component is accessible on its own,
and the guide now says what the screen that combines them still owns: focus that follows reading order, one
`h1` and no skipped heading levels, landmarks, a `<title>` per route, moving focus on a client-side route
change, and a live region that exists before its message. It also says what not to do around the three
overlays —`NeoModalDialog`, `NeoModalFullscreen` and `NeoBottomSheet`—: they move focus in when they open,
keep it inside, and return it to what opened them when they close.

**Added — `NeoDrawer`, the side panel for the web.** It enters from the right edge with complementary or extensive
content opened on demand —the detail of a quote, a summary, a cart— while the page behind stays in view. It
measures 540px wide and the whole visible height (`100dvh`); the title always names it, an optional `image` goes on
top of the content, and up to two `actions` stack with the primary on top —or none, for a purely informative
drawer—. The ✕, `Esc` and the scrim close it, and each one calls `onClose`. On mobile the same content belongs in
`NeoBottomSheet`. The plain CSS layer has it as `.drawer`.

**Added — the `notification` master can turn its bubble off.** In Figma it has a `badge` property; in code it is
`invisible` on the MUI `Badge`, which hides the bubble and keeps the button. The component map lists it.

**Changed — install without a tag.** This version goes under `latest`, so `npm i @neo-design/foundations
@neo-design/mui` installs it. Release candidates of later versions go under `next`.

What is delivered, re-measured on this release:

- **26 components** with their `Neo*` wrappers, generated from their contract.
- **The Material UI theme** (v5 and v6), which dresses 36 MUI components.
- **The plain CSS layer**, for those who do not use React: 27 sheets with 913 uses of `var()` and no
  unresolved variable.
- **167 icons** as a sprite module —`import { sprite } from '@neo-design/foundations/sprite'`—, with
  their index.

---

## 1.0.0-rc.7 — 2026-10-01

> The candidate that adds the bottom sheet before the 1.0.0 is cut.

**Added — `NeoBottomSheet`, the bottom sheet for mobile.** It rises from the bottom edge with complementary
content that can wait, or a short task, while the page behind stays visible. Dragging its handle down, pressing
Esc, touching the scrim or the ✕ close it, and each one calls `onClose`. It takes `title` or `image` for its
header —with an image there is no title slot, so name it with `aria-label`, or point `aria-labelledby` at the
heading of your content—, up to two `actions` stacked with the primary on top, and your content as `children`.
Its height grows with the content up to 90% of the visible viewport (`90dvh`), and the content scrolls under a
fixed header and fixed actions. It is mobile only: on desktop the same content belongs in a side drawer. The
plain CSS layer has it as `.bottom-sheet`.

**Fixed — stacked actions put the primary on top when you wrap them in a `<div>`.** `NeoModalDialog` at `xs`
and `NeoModalFullscreen` below 720px stack their two actions with the primary on top, and reverse them in the DOM
so focus visits them in the order they are seen. Passing them inside a `<div>` —the way the examples do— skipped
that reversal: the secondary was drawn on top and focused first. A plain `<div>` wrapper is now treated like a
fragment.

What is delivered, re-measured on this release:

- **25 components** with their `Neo*` wrappers, generated from their contract.
- **The Material UI theme** (v5 and v6), which dresses 36 MUI components.
- **The plain CSS layer**, for those who do not use React: 26 sheets with 884 uses of `var()` and no
  unresolved variable.
- **167 icons** as a sprite module —`import { sprite } from '@neo-design/foundations/sprite'`—, with
  their index.

---

## 1.0.0-rc.6 — 2026-09-26

> The candidate that closes the two independent audits of the 1.0.0: what a 1.0.0 freezes (the types, where
> your props land) and what makes a component behave worse than the MUI one it dresses.

**Fixed — reading a token from `@neo-design/mui` in a React Server Component returned `undefined`.** The
package's entry point declared `'use client'`, which turned everything it re-exports into client references,
data included: `colorVars['fill/primary/default']` came out empty on the server and `cssVar()` broke
`next build`. The directive now lives only in each component module, where it belongs; `color`, `colorVars`,
`cssVar`, `scale` and `theme` can be read on the server from `@neo-design/mui`.

**Fixed — the theme no longer ships its internal comments.** The CSS it injects through `CssBaseline` carried
the prose of the source sheets, about three quarters of that string, and it reached the production bundle
of every app that mounts the theme. Nothing it draws changed.

**Changed — the deprecation warnings now say when the old names go.** The props and icon ids renamed in the
move to English keep working throughout 1.x and are removed in 2.0.0. The previous warning said «in the
next one», which a 1.0.0 cannot promise.

**Fixed — the icon warnings point to what you have installed.** A missing id now points to
`@neo-design/foundations/icons.json`, and a missing sprite to section 3 of the integration guide, instead of
two paths of the repository that produces the package and a count that was out of date.

**Fixed — `NeoButton` with `loading` stays disabled even if you pass `disabled={false}`.** Your `disabled` won
over the one `loading` implies, so the common pattern `loading={saving} disabled={!valid}` let the form be sent
twice from the keyboard. What an active state implies —`disabled` and `aria-busy` while loading— now always
reaches MUI, as `disabled || loading` does in MUI and Mantine.

**Fixed — props you pass nested no longer erase what the component guarantees.** A `MenuListProps` of yours
kept only your keys and dropped the menu's role and name; a `PaperProps` or `slotProps.paper` dropped the
dialog's type, which is what colors its header; your own `aria-describedby` on a field replaced the link to its
help or error message. They are merged now: your keys stay, and the component's guarantees are not overwritten.
On a field, your `aria-describedby` is added to the message's.

**Added — `NeoMenu` can be opened by your app.** It takes `open` and `onClose` (controlled), and the panel is
anchored to its trigger; with your own `open`, the trigger says `aria-expanded`. The trigger keeps the `id` you
give it, and the menu is named by its `aria-label`: with both an `aria-label` and the link to the trigger, the
trigger's text took precedence.

**Fixed — `NeoMenu` no longer reads `element.ref` under React 19**, which logged an error on every mount and is
going away: the ref you put on the trigger is read the way each React version passes it.

**Changed — `className`, `style` and `sx` go to the component's root, with its `ref`, as in MUI.** In the fields
(`NeoTextField`, `NeoTextArea`, `NeoSelect`, `NeoCombobox`), in `NeoCheckbox`, `NeoRadioButton` and `NeoToggle`, and
in `NeoRadioGroup` they reached the inner control: `sx={{ mt: 4 }}` moved the box and left its label behind, and a
`maxWidth` narrowed the box but not its label or its help. Everything else —`value`, `name`, `aria-*`, your
handlers— still goes to the control. In `NeoBanner` and `NeoEmptyState` they move to the outer wrapper, where the
`ref` already was: it is the node the layout is measured on, so a `maxWidth` there also picks the right layout. If
your class styled the block itself, target it inside: `.your-class > .banner`.

**Fixed — `sx` on `NeoBanner`, `NeoEmptyState` and `NeoAspectRatio` reached the page as `sx="[object Object]"`.**
They have no MUI base, so nothing resolves `sx`: the types no longer offer it, and passing it warns in development
and suggests `className` or `style`.

**Changed — each component's types inherit the props of the MUI component it dresses, and no longer accept any
prop.** Every `Neo*Props` extends the props of the MUI component that receives the rest —`ButtonProps`,
`OutlinedInputProps`, `AutocompleteProps`…—, or the DOM attributes where there is no MUI base, instead of ending in
`[prop: string]: unknown`. A typo like `<NeoButton labl="…">` or `onclick` no longer compiles, and
`onClick={(e) => …}` does, with `e` typed. The MUI props that a Neo prop already decides are not offered: the
`color` of a button (its `variant` decides it), the `severity` of an alert (its `type`), the `maxWidth` of a dialog
(its `size`), `multiline` on a text field. If your code passed one of them, TypeScript now says so; at runtime
nothing changed.

**Changed — what a component asks for, its types ask for the same way.** The name can be the visible text, an
`aria-label` or an `aria-labelledby` —`<NeoToggle aria-label="Wi-Fi" />` compiles—, and `NeoBadge` asks for a
`label` in its status types and for an `aria-label` and the element it anchors to in its indicators.

**Fixed — the close handlers and the combobox value are typed.** `onClose` in `NeoAlert`, `NeoMenu`, `NeoSnackbar`
and both dialogs has its real signature —`NeoSnackbar` adds the `'closeButton'` reason; in the dialogs the reason
does not come when the ✕ closes them—, and a handler typed with MUI's own type fits. `NeoCombobox` is generic like
`Autocomplete`: with `options={['a', 'b']}`, `onChange` gives you a `string | null`. `NeoSelect` is generic in its
value, and `NeoTabs` takes its `defaultValue` as a string.

**Fixed — the tokens and `@neo-design/foundations` have types.** Importing `color`, `colorVars`, `cssVar` or
`scale` from `@neo-design/mui` failed to compile (TS2305), and no entry of `@neo-design/foundations` —the sprite of
step 3 of the integration guide, each `tokens/*.mjs`— had a declaration, so a strict project stopped at TS7016.
Each entry now ships its `.d.mts`, with the token names as literal keys: your editor offers them, and a misspelled
role does not compile. The props pages of `NeoRadioButton` and `NeoToggle` now list `inputRef`, which they always
accepted.

**Fixed — a MUI `<Button variant="outlined">` drew a border the design does not have.** The theme draws `outlined`
as the ghost button, like `tertiary`, but kept MUI's 1px border at rest, on hover and disabled —and the examples
guide teaches that button—. It has no border now, the same as every button in the design.

**Fixed — `icon` takes a sprite id in every component.** In `NeoBanner` and `NeoEmptyState`,
`icon="system-add"` printed the text; now it draws the icon, as `NeoChips` and `NeoTag` already did. An element
you pass still goes in as it is.

**Fixed — `required` makes the field required, not just the asterisk.** In `NeoTextField`, `NeoTextArea`,
`NeoSelect` and `NeoCombobox` it drew the asterisk and nothing else: an empty form was sent, and a screen reader
did not say the field was mandatory. The input now carries `required` —the select's combobox, `aria-required`—,
as in MUI. The plain CSS recipe of the text field puts it on the `<input>` too.

**Fixed — Enter in `NeoTextField` submits the form again.** It confirmed what was typed and released focus on the
key press itself, and with focus gone the browser skipped the form's implicit submission: Enter did nothing. Focus
is now released when the key comes up, after the form has been submitted —once—. If your own `onKeyDown` calls
`preventDefault`, focus stays, as before.

**Fixed — opening `NeoModalDialog` or `NeoModalFullscreen` puts focus inside the dialog.** MUI focused the wrapper
around it, outside the element with `role="dialog"`, so a screen reader did not announce the dialog. Focus now goes
to the dialog itself, which is announced with its title and description, and Tab continues to its first control. An
element of yours with `autoFocus` inside the dialog keeps it.

**Changed — choosing an option in `NeoCombobox` keeps focus on the field.** It released focus, which landed on the
page, and a screen reader did not announce the chosen value. It now stays, as in MUI and the combobox pattern of
the APG; the field shows as filled when you leave it, like the other three fields.

**Fixed — `NeoTooltip` describes its trigger instead of renaming it.** Like MUI's Tooltip by default, it gave the
trigger an `aria-label` with the bubble's text: a «Save» button was announced as «Saves the changes to the cloud»,
and a voice command for «Save» did not find it. The trigger keeps its visible name, and the bubble's text is its
description (`aria-describedby`).

**Fixed — the theme no longer hides your loading indicators.** It set `aria-hidden` on every `CircularProgress`, so
one of yours with its own `aria-label` disappeared from the accessibility tree. Only `NeoSpinner` is hidden now, as
its contract says: the container announces the loading state with `aria-busy` and an `aria-label`.

**Changed — `NeoButton` asks for a name.** With no `label`, no children and no `aria-label` it drew a button that a
screen reader announces only as «button», and said nothing. It now warns in development, and its type asks for one
of the four. While loading, the visible label stays the name: the button is `disabled` and `aria-busy`, and it does
not take an `aria-label` for the state, which would replace the label you see.

**Fixed — the snackbar page promised stacking the component does not do.** «Up to 3 at a time, 8px apart» is the
design's rule, and your layout applies it: `NeoSnackbar` has no queue, and a second one covers the first unless you
stack them. The page says so now.

**Fixed — `NeoModalDialog` warns when a size has no colored type.** The design draws the colored types
(`brand`, `info`, `success`, `warning`, `error`) only in `xs` and `sm`; in `md` and `lg` the header is neutral.
Asking for one there now warns in development, as the other design limits already did.

**Changed — a long field label wraps, and the ⓘ goes right after its last word.** In `NeoTextField`, `NeoTextArea`,
`NeoSelect` and `NeoCombobox` the label was cut to one line with «…», and on a narrow screen the cut took the
required asterisk with it. It now wraps to as many lines as it needs. With a `tooltip`, the label's last word, the
asterisk and the ⓘ stay together on the same line, so the ⓘ never ends up alone. The label is drawn as two `<label>`
elements for the same field, and the ⓘ stays out of both: the field's name is still the label's text. The plain CSS
recipes show the markup: the last word and the ⓘ go in `.field__label-tail` —`.select__label-tail`,
`.combobox__label-tail`—.

**Fixed — from npm you reach the guide.** Both packages declare their `repository` and a `homepage` that opens the
integration guide, so npmjs.com links to them. The `@neo-design/mui` page shows the whole mount —install with
`next` while it is a candidate, `CssBaseline`, the font and the sprite, plus a line for pnpm—; the one it showed
left the app in the browser's font and some components without style. The guide stops saying that `latest` only
moves with a final version, gives a Jest configuration that works, and its table of versions adds the pair an
empty project installs today —React 19.3 with MUI 6.5—: all 24 components render in each supported pair. The
examples guide stops teaching two ways of building a form: it leads with the `Neo*` fields, and composing your own
is shown as what the wrapper does.

**Fixed — the ⓘ beside a field label is centered on its line.** In `NeoTextField`, `NeoTextArea`, `NeoSelect` and
`NeoCombobox`, and in their plain CSS sheets, it sat about two pixels low; it is now centered on the label's line, as
the design draws it. Its size and its click area do not change.

**Added — a page on versions, deprecation and support.** `docs/dev/SUPPORT.md` says what counts as MAJOR, MINOR and
PATCH, how long a deprecated name keeps working, which React and Material UI versions are supported, who to tell
when something fails, and what to do when Neo does not have what a screen needs: if no design delivered it, the
Material UI component with the theme mounted; if a design delivered it and the library does not have it yet, build
it with the semantic tokens its design names. `llms.txt` carries the same rule for agents.

**Fixed — the combobox page says its icon slots turn off when it is disabled.** The component already drew them in
`--icon--base--disabled`, like the text field's; the page said they stayed in the default color.

**Kept on purpose — the ✕ of `NeoSnackbar` closes with the reason `'closeButton'`.** MUI has no reason for it, and
reusing one of its own (`'clickaway'`, `'timeout'`) would tell your handler something that did not happen. Its type
says so.

What is delivered, re-measured on this release:

- **24 components** with their `Neo*` wrappers, generated from their contract.
- **The Material UI theme** (v5 and v6), which dresses 35 MUI components.
- **The plain CSS layer**, for those who do not use React: 25 sheets with 850 uses of `var()` and no
  unresolved variable.
- **167 icons** as a sprite module —`import { sprite } from '@neo-design/foundations/sprite'`—, with
  their index.

---

## 1.0.0-rc.5 — 2026-09-24

**Changed — the guide said the raw MUI components all come out in the Neo style, and in four of them
that is false.** `TextField`, `TextField multiline`, `Select` and `Autocomplete` draw their label
**inside** the border; the master wants it above the field, and that is structure, not style — a theme
cannot move it. Use `NeoTextField`, `NeoTextArea`, `NeoSelect` and `NeoCombobox`. The list is no longer
written by hand in the guide, the README and `llms.txt`: it is derived from the system's own table, and
a gate renders both paths and compares them.

**Fixed — the `Select` recipe in `EXAMPLES.md` left the control with no accessible name.** Its control
is a `div role="combobox"`, so `<label for>` does not name it: the recipe now passes `labelId`, like
`NeoSelect` does. Measured with the browser's accessibility tree: before it was announced with the
chosen value —or with nothing while empty—, now «Region RM». The same section no longer says
`Autocomplete` is built the same way: its `renderInput` is mandatory and the idiomatic recipe puts the
label back inside the border.

**Fixed — the recipe for consuming without React was missing `css/index.css`.** Besides importing every
component sheet it carries the box model, and without it a `min-height` applies to the content: a text
field came out at 62px where the master says 44, and a menu item at 56 where it says 40.

**Fixed — `NeoBanner` and `NeoEmptyState` no longer ask you to import their stylesheet.** The theme has
shipped those sheets inside `CssBaseline` since `1.0.0-rc.3`; the README had not been updated.

**Fixed — `modal-dialog size="xs"` says 343 everywhere.** The prop's description and the plain CSS
sheet said 440 while the theme, the contract and the master said 343, so the same size gave a different
dialog in React and without React.

**Fixed — the tokens guide said Neo has no width or height tokens.** It has nine that travel: the three
button heights, the shared control height (`--neo-input-height`, 44), the switch, the menu and the radio
dot. Use them instead of writing the number.

**Fixed — the specs show the hidden-label modifier**, and thirteen table cells that had stayed in
Spanish are now in English.

No component, token or icon changed in this release: what changed is what the documentation says about
them, plus the `xs` width of `modal-dialog` in the plain CSS layer. What is delivered, re-measured on
this release:

- **24 components** with their `Neo*` wrappers, generated from their contract.
- **The Material UI v5 theme**, which dresses 35 MUI components.
- **The plain CSS layer**, for those who do not use React: 25 sheets with 844 uses of `var()` and no
  unresolved variable.
- **167 icons** as a sprite module —`import { sprite } from '@neo-design/foundations/sprite'`—, with
  their index.

---

## 1.0.0-rc.4 — 2026-09-22

**Changed — the packages are renamed and live on npm.** `@neo/foundations` and `@neo/mui` are now
`@neo-design/foundations` and `@neo-design/mui`, published on the public npm registry: the install is
`npm i @neo-design/foundations@next @neo-design/mui@next` —release candidates go under `next`—, with no
clone and no tarballs. Nothing inside changes; **every import changes its scope**: replace `@neo/` with
`@neo-design/` in your code. The old scope was never on a registry, and on npm it belongs to someone
else.

**Changed — the license is MIT.** Until this release the packages said `UNLICENSED`, which on a public
registry means no one may use them. Each package now carries its `LICENSE` file.

**Added — `NeoSnackbar`, the component 24.** It communicates, for a moment, the result of an action
without interrupting the task: `import { NeoSnackbar } from '@neo-design/mui'`, with `message`, one
`actions` and the ✕ by default (`closable`). It enters with its master redrawn in the library, its
plain sheet (`snackbar.css`) and its spec. Below 576px it changes shape: the action drops to its own
row and the message is cut at two lines. It enters fading in while it rises 16px (250 ms) and leaves
fading out while it drops (200 ms); with reduced motion, only the fade. Until this release the theme already dressed MUI's
`Snackbar`, so whoever mounted it directly sees it with the new shape too.

**Added — `hideLabel` on `NeoCheckbox` and `NeoRadioButton`.** It is `text=false` in the master: the
control is drawn alone. The label is not removed, it is hidden —it stays in the DOM and still names the
input—, so the label remains required. In the plain CSS layer it is the `--hidden-label` modifier
(`.checkbox--hidden-label`, `.radio--hidden-label`).

**Changed — `llms.txt` now names the React prop where an axis is called differently in code.** The
line sits right next to `import { NeoButton }` and said `Axes: type`, so an agent reading it wrote
`type="brand"` — which on a `<button>` is the HTML attribute. The axis keeps its Figma name, and the
three axes that are renamed in React now say so: `type (prop \`family\`)` on `NeoButton` and
`NeoButtonIcon`, and `full-photo (prop \`fullPhoto\`)` on `NeoBanner`. No other component, token or
prop changed. What is delivered, re-measured on this release:

- **24 components** with their `Neo*` wrappers, generated from their contract.
- **The Material UI v5 theme**, which dresses 35 MUI components.
- **The plain CSS layer**, for those who do not use React: 25 sheets with 844 uses of `var()` and no
  unresolved variable.
- **167 icons** as a sprite module —`import { sprite } from '@neo/foundations/sprite'`—, with their
  index.

---

## 1.0.0-rc.3 — 2026-09-17

**Fixed — two components needed a stylesheet and nothing said so.** `NeoBanner` and `NeoEmptyState`
have no Material UI component underneath, so the theme has nothing to dress and all of their style
lives in a sheet. The sheets ship, but the guide presented that layer as the path *without* React, so
a React app rendered both of them with no style of their own — no background, no radius, no spacing.
Measured on the installed package: 208 and 222 bytes with no theme rule, against 15.496 for a button.

**The theme now delivers their style, so nothing has to be imported.** Mount the theme and the three
components with no Material UI base underneath —`NeoAspectRatio`, `NeoBanner` and `NeoEmptyState`— are
dressed like every other one. Measured on a harness that renders the way you do, theme and nothing
else, on both sides of the `@container` breakpoint: without the sheet, 132 differences per width;
with the theme, **zero**, across 15 elements and 32 computed properties.

The sheets under `@neo/foundations/css/` stay published for the other path — consuming the system
without React. They are the same decisions, in plain CSS.

**Fixed — an icon lost its size, and only one did.** An icon passed to `NeoTextField` was drawn with no
dimensions at all, while the same ids inside `NeoButton` and `NeoButtonIcon` came out right: the theme
gave `.icon` a size inside each of those slots, and no base rule existed. So skipping the icon
stylesheet did not break the icons — it broke **one**, and it read like a mistake in the field you had
just written.

**The theme now delivers the icon layer too**, by the same mechanism that delivers the two sheets
above: mount it and the classes are there, so `@neo/foundations/icons.css` no longer has to be imported
with React. The sprite still does — it is injected, not a stylesheet. The guide now says this where it
is read first, instead of three sections down.

**So the material did move** with respect to `1.0.0-rc.2`: the theme carries those rules now. What is
delivered, re-measured on this release:

- **23 components** with their `Neo*` wrappers, generated from their contract.
- **The Material UI v5 theme**, which dresses 33 MUI components.
- **The plain CSS layer**, for those who do not use React: 24 sheets with 822 uses of `var()` and no
  unresolved variable.
- **167 icons** as a sprite module —`import { sprite } from '@neo/foundations/sprite'`—, with their
  index.

---

## 1.0.0-rc.2 — 2026-09-16

**Fixed — the install command, in the two guides.** They told you to run `npm i @mui/material`
without pinning it. npm brings the newest major, which the table in `docs/dev/INTEGRATION.md`
measures as broken, and installing the tarballs then stopped with `ERESOLVE`: following the guide to
the letter, the system did not install.

Now the tarballs are the whole install —npm reads the peers and brings React, Material UI and
Emotion in versions that work— and there is a line for an app that already carries MUI.

**The material itself did not move** — it is byte for byte that of `1.0.0-rc.1`. What is delivered,
re-measured on this release:

- **23 components** with their `Neo*` wrappers, generated from their contract.
- **The Material UI v5 theme**, which dresses 33 MUI components.
- **The plain CSS layer**, for those who do not use React: 24 sheets with 822 uses of `var()` and no
  unresolved variable.
- **167 icons** as a sprite module —`import { sprite } from '@neo/foundations/sprite'`—, with their
  index. It is a string, so it resolves in any bundler and in Node with nothing to configure.

The tokens, their three forms and what is not covered are unchanged from `1.0.0-rc.1`, below.

---

## 1.0.0-rc.1 — 2026-09-16

**First release candidate.** The system, packaged so it can be installed and used.

What is delivered, measured on this release:

- **Two packages that go together**: `@neo/foundations` —the tokens, the icons and the plain CSS layer,
  without React or MUI— and `@neo/mui` —the theme and the components—, which depends on the first one.
- **The semantic tokens**, in the three forms the system publishes: **94 color roles**, **239 dimensional tokens**
  and **22 text styles**. Only the semantic layer crosses — the ramp steps, the grid and the type
  primitives do not arrive. When a color is missing, what is missing is a **role**.
- **The Material UI v5 theme**, which dresses 33 MUI components.
- **The plain CSS layer**, for those who do not use React: 24 sheets with 822 uses of `var()` and no unresolved variable.
- **167 icons** as a sprite module —`import { sprite } from '@neo/foundations/sprite'`—, with their index.
  It is a string, so it resolves in any bundler and in Node with nothing to configure.
- **23 components** with their `Neo*` wrappers, and **25 exported** from the barrel —`NeoTextArea` and `NeoRadioGroup` included—.
- **The documentation**: one spec per component, the token model and the integration guides.

**Not covered, and it is written rather than implied:** screen-reader announcements and RTL. Neither is
measured today, and claiming coverage that was never measured is worse than naming the gap.
