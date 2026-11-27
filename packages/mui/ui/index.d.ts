// packages/mui/ui/index.d.ts — GENERATED, do not edit by hand.
// 
//
// THE REFERENCE BELOW IS NOT DECORATIVE. `package.json` points `types` at this file, and
// TypeScript only loads what it REACHES from there: a loose .d.ts inside the package is not read. The
// augmentations over MUI —the `theme.neo.*` node, the `xxl` breakpoint, `color="brand"` and the 22
// Typography variants— live in theme/neo.d.ts, and without this line NONE of that exists for the
// consumer: everything EXAMPLES.md and TOKENS-GUIDE.md teach would be a compile error.
/// <reference path="../theme/neo.d.ts" />
import type { ReactNode, ReactElement, ForwardRefExoticComponent, RefAttributes, ElementType, Ref, ChangeEvent, SyntheticEvent, MouseEvent, HTMLAttributes } from 'react';
import type { SxProps, Theme, ThemeOptions } from '@mui/material/styles';
import type { AlertProps, AutocompleteProps, BadgeProps, BreadcrumbsProps, ButtonProps, CheckboxProps, ChipProps, CircularProgressProps, DialogProps, DrawerProps, IconButtonProps, LinkProps, MenuProps, OutlinedInputProps, PaginationProps, RadioProps, RadioGroupProps, SelectProps, SkeletonProps, SnackbarProps, SwipeableDrawerProps, SwitchProps, TabsProps, TooltipProps } from '@mui/material';

/** A handler checked bivariantly, the way React types its own event handlers: one typed with MUI's type still fits. */
type NeoHandler<A extends unknown[]> = { bivarianceHack(...args: A): void }['bivarianceHack'];

/** Ready-made MUI theme — mount it ONCE with ThemeProvider + CssBaseline. Also in `@neo-design/mui/theme`. */
export declare const theme: Theme;
export declare const themeOptions: ThemeOptions;

/** The tokens in JavaScript, for `sx` and `styled`: `color` (role → hex), `colorVars` (role → `var(--…)`), `cssVar` and `scale`. */
export { color, colorVars, cssVar, scale } from '@neo-design/foundations/tokens/api-js.mjs';

/** Communicates system messages the user needs to read. NO: Not for decoration or for navigation states. For the state of an element it is `badge`; for a classification it is `tag`. */
export interface NeoAlertProps extends Partial<Omit<AlertProps, 'type' | 'title' | 'children' | 'onClose' | 'className' | 'sx' | 'severity' | 'ref'>> {
  /** the semantic nature of the message — the color, the icon and the ARIA role derive from it (C6) Default: 'info'. */
  type?: 'info' | 'success' | 'warning' | 'error';
  /** The title. It is a prop and not content because `aria-labelledby` anchors to it. */
  title?: ReactNode;
  /** The content. Whoever uses the component provides it; in the stories it comes from the minimal example. */
  children?: ReactNode;
  /** The close handler. Its presence draws the ✕. */
  onClose?: (event: SyntheticEvent) => void;
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoAlert: ForwardRefExoticComponent<NeoAlertProps & RefAttributes<HTMLElement>>;

/** Gives an operational notice —hours, care, services— above everything, over the header. It is not a semantic message: it informs about how the institution works today. NO: If it reports the result of an action or a state that persists in the flow, it is `alert`. If it promotes something, it is `banner`. If it floats and goes away on its own, it is `snackbar`. If it demands a decision, it is `modal-dialog`. */
export interface NeoAnnouncementBarProps extends Partial<Omit<AlertProps, 'icon' | 'actions' | 'onClose' | 'children' | 'className' | 'aria-label' | 'sx' | 'ref'>> {
  /** The icon node. Use the system icons (icons/), not loose SVGs. */
  icon?: ReactNode;
  /** The call to action, a `NeoLink` or a `NeoButton`. One at most (C1). */
  actions?: ReactNode;
  /** The close handler. Its presence draws the ✕. */
  onClose?: (event: SyntheticEvent) => void;
  /** The content. Whoever uses the component provides it; in the stories it comes from the minimal example. */
  children?: ReactNode;
  /** Extra classes on the root. They add to the system ones; they do not replace them. */
  className?: string;
  /** The accessible name when there is no visible text that provides it. */
  'aria-label'?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoAnnouncementBar: ForwardRefExoticComponent<NeoAnnouncementBarProps & RefAttributes<HTMLElement>>;

/** Fixes the proportion (width : height) of the content and keeps it when the size changes. NO: It is not for text content or for layout: it fixes a proportion, not a layout. It is not interactive. */
export interface NeoAspectRatioProps extends Partial<Omit<HTMLAttributes<HTMLElement>, 'ratio' | 'contain' | 'src' | 'alt' | 'className' | 'children' | 'ref'>> {
  /** how much space it takes. The width adapts to what is available and the height comes from here. Default: '16/9'. */
  ratio?: '1/1' | '16/9' | '4/3' | '3/4' | '21/9';
  /** The image fits whole instead of being cropped. Only when cropping loses information. */
  contain?: boolean;
  /** The image: a URL or a data URI. It realizes the image slot of the master; it goes in with `object-fit: cover`. */
  src?: string;
  /** The alternative text of the image. Empty when it is decorative and the message is already in the text (banner); descriptive when the image IS the content (aspect-ratio). */
  alt?: string;
  /** Extra classes on the root. They add to the system ones; they do not replace them. */
  className?: string;
  /** The content. Whoever uses the component provides it; in the stories it comes from the minimal example. */
  children?: ReactNode;
}
export declare const NeoAspectRatio: ForwardRefExoticComponent<NeoAspectRatioProps & RefAttributes<HTMLElement>>;

/** Communicates system state or an activity count, compactly. NO: If it classifies instead of reporting a state it is `tag`. If the message needs to be read in full it is `alert`. It is never interactive. */
export interface NeoBadgeProps extends Partial<Omit<BadgeProps, 'type' | 'label' | 'count' | 'children' | 'className' | 'sx' | 'component' | 'variant' | 'color' | 'ref'>> {
  /** what kind of badge it is. The first TWO are indicators (MUI Badge) and the next five are semantic states (Chip variant=status) — the axis picks the base, not a variant. Default: 'dot'. */
  type?: 'dot' | 'number' | 'neutral' | 'info' | 'success' | 'warning' | 'error';
  /** The visible text of the component. */
  label?: ReactNode;
  /** The number shown. It needs an `aria-label` that says it in words. */
  count?: number;
  /** The element the indicator anchors to, with `type` dot or number, such as a `NeoButtonIcon`. */
  children?: ReactNode;
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoBadge: ForwardRefExoticComponent<NeoBadgeProps & ({ type?: 'dot' | 'number'; 'aria-label': string; children: ReactNode } | { type: 'neutral' | 'info' | 'success' | 'warning' | 'error'; label: ReactNode }) & RefAttributes<HTMLElement>>;

/** Highlights a message within the page —a campaign, a benefit, a notice— with or without an action. NO: It is NOT system feedback: confirmations and errors are `alert`. The banner promotes, it does not notify. */
export interface NeoBannerProps extends Partial<Omit<HTMLAttributes<HTMLElement>, 'size' | 'fullPhoto' | 'title' | 'subtitle' | 'description' | 'icon' | 'media' | 'src' | 'alt' | 'mediaPosition' | 'actions' | 'aria-label' | 'className' | 'ref'>> {
  /** sets the height. The width is set by the container (C10). Default: 'large'. */
  size?: 'small' | 'medium' | 'large';
  /** the image becomes the background, with an overlay Default: 'false'. */
  fullPhoto?: boolean;
  /** The title. It is a prop and not content because `aria-labelledby` anchors to it. */
  title?: ReactNode;
  /** The secondary text, under the title. */
  subtitle?: ReactNode;
  /** The description. It is a prop and not a loose paragraph: `aria-describedby` needs a stable node. */
  description: ReactNode;
  /** The icon node. Use the system icons (icons/), not loose SVGs. */
  icon?: ReactNode;
  /** A node of your own for the banner image (video, picture). The main path is `src`; if both are given, `src` wins. */
  media?: ReactNode;
  /** The image: a URL or a data URI. It realizes the image slot of the master; it goes in with `object-fit: cover`. */
  src?: string;
  /** The alternative text of the image. Empty when it is decorative and the message is already in the text (banner); descriptive when the image IS the content (aspect-ratio). */
  alt?: string;
  /** Which side the image goes on. It only applies with `size="small"`: in the other sizes it does not go to the side. */
  mediaPosition?: 'right' | 'left';
  /** The call to action, a `NeoButton`. One at most (C1). */
  actions?: ReactNode;
  /** The accessible name when there is no visible text that provides it. */
  'aria-label'?: string;
  /** Extra classes on the root. They add to the system ones; they do not replace them. */
  className?: string;
}
export declare const NeoBanner: ForwardRefExoticComponent<NeoBannerProps & ({ title: ReactNode } | { 'aria-label': string } | { 'aria-labelledby': string }) & RefAttributes<HTMLElement>>;

/** Rises from the bottom edge on mobile with complementary content that can wait, or a short task, while the person can still see and return to the page underneath. NO: If the content demands a decision, or reports an error the person has to resolve, it is `modal-dialog`. If it is a long task or dense information, it is `modal-fullscreen`. On desktop the same content moves to a lateral drawer: the sheet is mobile-only. */
export interface NeoBottomSheetProps extends Partial<Omit<SwipeableDrawerProps, 'open' | 'onClose' | 'title' | 'image' | 'actions' | 'children' | 'className' | 'sx' | 'anchor' | 'variant' | 'ref'>> {
  /** The panel or the bubble, open (controlled). */
  open?: boolean;
  /** The close handler, and the sheet needs it: its presence draws the ✕, and the ✕, Esc, a touch on the scrim and dragging the handle down call it. Without it the sheet has no way out, and it warns. */
  onClose: NeoHandler<[event?: {}, reason?: 'backdropClick' | 'escapeKeyDown']>;
  /** The title. It is a prop and not content because `aria-labelledby` anchors to it. */
  title?: ReactNode;
  /** The picture at the top, full bleed. It is a node you provide —an `<img>` or a `<picture>`—, so you control its sources and its alt. */
  image?: ReactNode;
  /** The action buttons, each a `NeoButton` or MUI's `Button` with the theme. Two at most: primary and secondary (C1). */
  actions?: ReactNode;
  /** The content. Whoever uses the component provides it; in the stories it comes from the minimal example. */
  children?: ReactNode;
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoBottomSheet: ForwardRefExoticComponent<NeoBottomSheetProps & ({ title: ReactNode } | { 'aria-label': string } | { 'aria-labelledby': string }) & RefAttributes<HTMLElement>>;

/** Accompanies the wait for a relevant action of the person and says what is being resolved. It is used as a full-screen transition view, between the action and its result. NO: A part of the screen that loads — a card, a section, a table, a drawer: that is `skeleton` if the shape of what comes is known, and `spinner` if not. Common navigation, which shows the page's shape with a skeleton. Over the page with a scrim: the brand loader replaces the screen, it is not a layer on top. */
export interface NeoBrandLoaderProps extends Partial<Omit<HTMLAttributes<HTMLElement>, 'messages' | 'className' | 'ref'>> {
  /** What is being done, in the order it happens. One: it stays still. Two to five: they take turns, one per turn of the isotype. The screen reader hears the first. */
  messages: string[];
  /** Extra classes on the root. They add to the system ones; they do not replace them. */
  className?: string;
}
export declare const NeoBrandLoader: ForwardRefExoticComponent<NeoBrandLoaderProps & RefAttributes<HTMLElement>>;

/** Shows where the page sits within the site and lets the person go back to any level above it. With more than four levels it collapses the middle ones into a «…». NO: Not on a first-level page or on a site with no hierarchy: there is no route to show. It does not show the steps of a process: it says where the page is, not how much is left. It does not replace the site's main navigation: it goes alongside it. */
export interface NeoBreadcrumbsProps extends Partial<Omit<BreadcrumbsProps, 'children' | 'className' | 'onClick' | 'aria-label' | 'sx' | 'ref'>> {
  /** The trail: one `NeoLink` per level, and the current page last, as plain text. */
  children?: ReactNode;
  /** Extra classes on the root. They add to the system ones; they do not replace them. */
  className?: string;
  /** The click handler, with the event, as in MUI. The wrapper runs its own handling first and then calls it. */
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  /** The accessible name when there is no visible text that provides it. */
  'aria-label'?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoBreadcrumbs: ForwardRefExoticComponent<NeoBreadcrumbsProps & RefAttributes<HTMLElement>>;

/** Runs actions. NO: To navigate it is `link`; for an on/off option it is `toggle`. */
export interface NeoButtonProps extends Partial<Omit<ButtonProps, 'family' | 'size' | 'variant' | 'surface' | 'label' | 'iconLeft' | 'iconRight' | 'loading' | 'disabled' | 'children' | 'className' | 'sx' | 'color' | 'ref'>> {
  /** semantic family Default: 'system'. */
  family?: 'system' | 'brand';
  /** size adjustment Default: 'large'. */
  size?: 'small' | 'medium' | 'large';
  /** visual hierarchy Default: 'primary'. */
  variant?: 'primary' | 'secondary' | 'tertiary';
  /** the surface it sits on Default: 'default'. */
  surface?: 'default' | 'inverse';
  /** The visible text of the component. */
  label?: ReactNode;
  /** The icon before the text: the id of a system icon (`system-search`) or your own element. */
  iconLeft?: string | ReactElement;
  /** The icon after the text: the id of a system icon (`system-chevron-right`) or your own element. */
  iconRight?: string | ReactElement;
  /** loading */
  loading?: boolean;
  /** Not interactive: it takes neither focus nor clicks. */
  disabled?: boolean;
  /** The visible text, as MUI `children` —the same as `label`. One of the two is required: without either the control has no name. */
  children?: ReactNode;
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoButton: ForwardRefExoticComponent<NeoButtonProps & ({ label: ReactNode } | { children: ReactNode } | { 'aria-label': string } | { 'aria-labelledby': string }) & RefAttributes<HTMLElement>>;

/** Runs an action that is understood by its icon: close, back, add, more options. NO: If the action needs explaining, it is a `button` with a label. Without visible text there is NO accessible name: the `aria-label` is required, not an optional decoration. */
export interface NeoButtonIconProps extends Partial<Omit<IconButtonProps, 'family' | 'size' | 'variant' | 'surface' | 'disabled' | 'className' | 'sx' | 'color' | 'ref'>> {
  /** semantic family — the same as `button` Default: 'system'. */
  family?: 'system' | 'brand';
  /** size adjustment — the button is SQUARE: 32 · 40 · 48, and the glyph scales with it (16 · 20 · 24) Default: 'large'. */
  size?: 'small' | 'medium' | 'large';
  /** visual hierarchy Default: 'primary'. */
  variant?: 'primary' | 'secondary' | 'tertiary';
  /** the surface it sits on Default: 'default'. */
  surface?: 'default' | 'inverse';
  /** Not interactive: it takes neither focus nor clicks. */
  disabled?: boolean;
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoButtonIcon: ForwardRefExoticComponent<NeoButtonIconProps & ({ 'aria-label': string } | { 'aria-labelledby': string }) & RefAttributes<HTMLElement>>;

/** Multiple, independent selection. NO: If the selection is exclusive it is `radio-button`. If the change applies instantly without saving, it is `toggle`. */
export interface NeoCheckboxProps extends Partial<Omit<CheckboxProps, 'label' | 'checked' | 'defaultChecked' | 'indeterminate' | 'disabled' | 'onChange' | 'id' | 'hideLabel' | 'inputRef' | 'className' | 'sx' | 'ref'>> {
  /** The visible text of the component. */
  label?: ReactNode;
  /** On. */
  checked?: boolean;
  /** The initial, uncontrolled state of `checked`. */
  defaultChecked?: boolean;
  /** Neither checked nor unchecked: the state of a parent whose children are mixed. */
  indeterminate?: boolean;
  /** Not interactive: it takes neither focus nor clicks. */
  disabled?: boolean;
  /** Notifies the value change. */
  onChange?: (event: ChangeEvent<HTMLInputElement>, checked: boolean) => void;
  /** The control id, to link the label and the descriptions. */
  id?: string;
  /** Hides the label from view and keeps it for screen readers: the control still has a name. It is `text=false` in the master. */
  hideLabel?: boolean;
  /** The ref to the `<input>` inside — to focus or read it. The root forwards `ref`; this one reaches the control. */
  inputRef?: Ref<any>;
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoCheckbox: ForwardRefExoticComponent<NeoCheckboxProps & ({ label: ReactNode } | { 'aria-label': string } | { 'aria-labelledby': string }) & RefAttributes<HTMLElement>>;

/** Compact interactive filter or selection within the same view. NO: To navigate between sections it is `tabs`. For system states it is `badge`. For a classification nobody touches it is `tag`. */
export interface NeoChipsProps extends Partial<Omit<ChipProps, 'label' | 'icon' | 'selected' | 'disabled' | 'className' | 'sx' | 'ref'>> {
  /** The visible text of the component. */
  label: ReactNode;
  /** The icon node. Use the system icons (icons/), not loose SVGs. */
  icon?: ReactNode;
  /** Selected (drawn filled). In the DOM it goes as data-selected. */
  selected?: boolean;
  /** Not interactive: it takes neither focus nor clicks. */
  disabled?: boolean;
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoChips: ForwardRefExoticComponent<NeoChipsProps & RefAttributes<HTMLElement>>;

/** A row of related chips chosen together: several at once, or one at a time. NO: A single filter is `chips`. To move between sections it is `tabs`. An exclusive choice that is not a filter of the view is `radio-button`. */
export interface NeoChipsGroupProps extends Partial<Omit<RadioGroupProps, 'selection' | 'options' | 'value' | 'defaultValue' | 'disabled' | 'onChange' | 'className' | 'sx' | 'ref'>> {
  /** Whether several chips can be on at once (`multiple`) or only one (`single`). It is behaviour: the master draws the same row for both. Default: 'single'. */
  selection?: 'multiple' | 'single';
  /** The list options. Closed and strict: values outside it are not accepted. */
  options?: ReadonlyArray<{ label: string; value: string; disabled?: boolean }>;
  /** The controlled value. */
  value?: string | ReadonlyArray<string>;
  /** The initial, uncontrolled value. */
  defaultValue?: string | ReadonlyArray<string>;
  /** Not interactive: it takes neither focus nor clicks. */
  disabled?: boolean;
  /** Notifies the value change. */
  onChange?: (event: SyntheticEvent, value: string | string[]) => void;
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoChipsGroup: ForwardRefExoticComponent<NeoChipsGroupProps & ({ 'aria-label': string } | { 'aria-labelledby': string }) & RefAttributes<HTMLElement>>;

/** Single selection from a list filterable by text: you type and the list narrows down to the matches. NO: With 12 options or fewer, and if searching does not help, it is `select`. For free text it is `text-field`. For running actions, `menu`. */
export interface NeoComboboxProps<T = string, Multiple extends boolean | undefined = false, DisableClearable extends boolean | undefined = false, FreeSolo extends boolean | undefined = false> extends Partial<Omit<AutocompleteProps<T, Multiple, DisableClearable, FreeSolo>, 'label' | 'required' | 'helperText' | 'error' | 'readOnly' | 'disabled' | 'tooltip' | 'description' | 'mark' | 'iconLeft' | 'iconRight' | 'tooltipLabel' | 'id' | 'placeholder' | 'options' | 'onChange' | 'className' | 'sx' | 'ref'>> {
  /** The visible text of the component. */
  label?: ReactNode;
  /** The field is required: it sets the native `required` and `aria-required`, and draws nothing next to the label: to say it on screen, use `mark`. */
  required?: boolean;
  /** The help text under the field. In `error` this same slot says the error message: they are not two. */
  helperText?: ReactNode;
  /** The value does not pass validation. The message goes in the same `helperText` slot. */
  error?: boolean;
  /** It can be read but not edited. */
  readOnly?: boolean;
  /** Not interactive: it takes neither focus nor clicks. */
  disabled?: boolean;
  /** The help text that the ⓘ next to the label opens. Without it there is no ⓘ: its presence IS the content. The glyph is not chosen — the master sets it. */
  tooltip?: ReactNode;
  /** The description. It is a prop and not a loose paragraph: `aria-describedby` needs a stable node. */
  description?: ReactNode;
  /** The text of the mark at the end of the label row: «Requerido» or «Opcional» (end-user text, in Spanish). It is what says it on screen: `required` draws nothing, and the field does not write the mark on its own. */
  mark?: string;
  /** The icon before the text: the id of a system icon (`system-search`) or your own element. */
  iconLeft?: string | ReactElement;
  /** The icon after the text: the id of a system icon (`system-chevron-right`) or your own element. */
  iconRight?: string | ReactElement;
  /** The accessible name of the ⓘ button. By default «Ayuda sobre <label>» (end-user text, in Spanish); pass it when that phrase does not name the help well. */
  tooltipLabel?: string;
  /** The control id, to link the label and the descriptions. */
  id?: string;
  /** The hint text inside the field. It never replaces the label, which is visible and static. */
  placeholder?: string;
  /** The list options. Closed and strict: values outside it are not accepted. */
  options?: AutocompleteProps<T, Multiple, DisableClearable, FreeSolo>['options'];
  /** Notifies the value change. */
  onChange?: AutocompleteProps<T, Multiple, DisableClearable, FreeSolo>['onChange'];
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoCombobox: <T = string, Multiple extends boolean | undefined = false, DisableClearable extends boolean | undefined = false, FreeSolo extends boolean | undefined = false>(props: NeoComboboxProps<T, Multiple, DisableClearable, FreeSolo> & ({ label: ReactNode } | { 'aria-label': string } | { 'aria-labelledby': string }) & RefAttributes<HTMLElement>) => ReactElement | null;

/** Enters from the right edge on the web with complementary or extensive content that the person opens on demand, while the page underneath stays in view. NO: If the content demands a decision, or reports an error the person has to resolve, it is `modal-dialog`. If it is a long task with steps, it is `modal-fullscreen`. On mobile the same content goes in a `bottom-sheet`: the drawer is web-only. */
export interface NeoDrawerProps extends Partial<Omit<DrawerProps, 'open' | 'onClose' | 'title' | 'image' | 'actions' | 'children' | 'className' | 'sx' | 'anchor' | 'variant' | 'ref'>> {
  /** The panel or the bubble, open (controlled). */
  open?: boolean;
  /** The close handler, and the drawer needs it: its presence draws the ✕, and the ✕, Esc and a touch on the scrim call it. Without it the drawer has no way out, and it warns. */
  onClose: NeoHandler<[event: {}, reason?: 'backdropClick' | 'escapeKeyDown']>;
  /** The title. It is a prop and not content because `aria-labelledby` anchors to it. */
  title: ReactNode;
  /** The picture at the top, full bleed. It is a node you provide —an `<img>` or a `<picture>`—, so you control its sources and its alt. */
  image?: ReactNode;
  /** The action buttons, each a `NeoButton` or MUI's `Button` with the theme. Two at most: primary and secondary (C1). */
  actions?: ReactNode;
  /** The content. Whoever uses the component provides it; in the stories it comes from the minimal example. */
  children?: ReactNode;
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoDrawer: ForwardRefExoticComponent<NeoDrawerProps & RefAttributes<HTMLElement>>;

/** Takes the place of content that does not exist yet and says what can be done about it. NO: To communicate something that just happened, which is `alert`. For the wait while data loads, which is `spinner`: empty and loading are not the same, and mixing them up leaves the person waiting for something that is not coming. */
export interface NeoEmptyStateProps extends Partial<Omit<HTMLAttributes<HTMLElement>, 'icon' | 'title' | 'description' | 'actions' | 'headingLevel' | 'className' | 'ref'>> {
  /** The icon node. Use the system icons (icons/), not loose SVGs. */
  icon: ReactNode;
  /** The title. It is a prop and not content because `aria-labelledby` anchors to it. */
  title: ReactNode;
  /** The description. It is a prop and not a loose paragraph: `aria-describedby` needs a stable node. */
  description: ReactNode;
  /** The call to action, a `NeoButton`. One at most (C1). */
  actions?: ReactNode;
  /** The heading level of the title. The screen decides it: `h2` on a page, `h3` inside a section that already has its own title. Skipping levels breaks navigation by headings. Default: 'h2'. */
  headingLevel?: 'h2' | 'h3' | 'h4';
  /** Extra classes on the root. They add to the system ones; they do not replace them. */
  className?: string;
}
export declare const NeoEmptyState: ForwardRefExoticComponent<NeoEmptyStateProps & RefAttributes<HTMLElement>>;

/** Field to attach one file from the device: the person chooses it, or drops it on the field, and sees its name and size before sending. NO: If the person types the value it is `text-field`; for several files at once, `file-upload` (pending in Neo). */
export interface NeoInputFileProps extends Partial<Omit<OutlinedInputProps, 'label' | 'required' | 'helperText' | 'loading' | 'readOnly' | 'disabled' | 'error' | 'tooltip' | 'description' | 'mark' | 'tooltipLabel' | 'id' | 'accept' | 'fileName' | 'fileSize' | 'loadingText' | 'removeLabel' | 'onRemove' | 'inputProps' | 'inputRef' | 'className' | 'sx' | 'ref'>> {
  /** The visible text of the component. */
  label?: ReactNode;
  /** The field is required: it sets the native `required` and `aria-required`, and draws nothing next to the label: to say it on screen, use `mark`. */
  required?: boolean;
  /** The help text under the field. In `error` this same slot says the error message: they are not two. */
  helperText?: ReactNode;
  /** While the file uploads or is checked: the box says «Cargando archivo» with a spinner, the input carries `aria-busy`, and the field cannot be changed until it ends. */
  loading?: boolean;
  /** It can be read but not edited. */
  readOnly?: boolean;
  /** Not interactive: it takes neither focus nor clicks. */
  disabled?: boolean;
  /** The value does not pass validation. The message goes in the same `helperText` slot. */
  error?: boolean;
  /** The help text that the ⓘ next to the label opens. Without it there is no ⓘ: its presence IS the content. The glyph is not chosen — the master sets it. */
  tooltip?: ReactNode;
  /** The description. It is a prop and not a loose paragraph: `aria-describedby` needs a stable node. */
  description?: ReactNode;
  /** The text of the mark at the end of the label row: «Requerido» or «Opcional» (end-user text, in Spanish). It is what says it on screen: `required` draws nothing, and the field does not write the mark on its own. */
  mark?: string;
  /** The accessible name of the ⓘ button. By default «Ayuda sobre <label>» (end-user text, in Spanish); pass it when that phrase does not name the help well. */
  tooltipLabel?: string;
  /** The control id, to link the label and the descriptions. */
  id?: string;
  /** The file types the picker offers, as in the native `accept` (".pdf,.jpg,.png"). It only filters the picker: the person can still choose another type, so the product checks the file in `onChange`. */
  accept?: string;
  /** The name of a file that is already there: the one already sent, in `readOnly`, or the one the product keeps between steps. Without it the field shows the file the person chooses or drops. */
  fileName?: string | null;
  /** The size of that file. A number, in bytes, is written as the master draws it («2,4 MB»); a text is shown as is. */
  fileSize?: number | string;
  /** The text of the box while `loading`. By default «Cargando archivo» (end-user text, in Spanish). */
  loadingText?: ReactNode;
  /** The accessible name of the button that removes the file. By default «Quitar» and the file name. */
  removeLabel?: string;
  /** Called when the person removes the file with the trash button. The field empties its input and returns the focus to it; a controlled field also clears `fileName`. */
  onRemove?: () => void;
  /** Raw attributes for the `<input>`. They win over `inputMode` and `maxLength`, which are the two shortcuts. */
  inputProps?: Record<string, unknown>;
  /** The ref to the `<input>` inside — to focus or read it. The root forwards `ref`; this one reaches the control. */
  inputRef?: Ref<any>;
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoInputFile: ForwardRefExoticComponent<NeoInputFileProps & ({ label: ReactNode } | { 'aria-label': string } | { 'aria-labelledby': string }) & RefAttributes<HTMLElement>>;

/** Takes the person somewhere else. It inherits the color of the text around it; the underline is always drawn —`underline="none"` does not hide it. NO: If the action makes something happen (save, send, open a dialog) it is `button`. A link that does not navigate lies about what is going to happen. */
export interface NeoLinkProps extends Partial<Omit<LinkProps, 'label' | 'disabled' | 'children' | 'className' | 'sx' | 'ref'>> {
  /** The visible text of the component. */
  label?: ReactNode;
  /** Not interactive: it takes neither focus nor clicks. */
  disabled?: boolean;
  /** The visible text, as MUI `children` —the same as `label`. One of the two is required: without either the control has no name. */
  children?: ReactNode;
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoLink: ForwardRefExoticComponent<NeoLinkProps & RefAttributes<HTMLElement>>;

/** Public floating-list primitive: the reusable panel of options. NO: It is not used on its own: without a trigger nothing opens it. `select` and `combobox` consume it with the `listbox` role, and action menus with the native `menu` role. */
export interface NeoMenuProps extends Partial<Omit<MenuProps, 'trigger' | 'items' | 'aria-label' | 'defaultOpen' | 'open' | 'onClose' | 'className' | 'sx' | 'ref'>> {
  /** The trigger that opens the panel. It is EXTERNAL: any element works. */
  trigger: ReactElement;
  /** The pieces of a composite: each one with its value, its label and its content. */
  items?: Array<{ value?: string; label?: ReactNode; icon?: string | ReactElement; disabled?: boolean; divider?: boolean; onSelect?: (value: string) => void }>;
  /** The accessible name when there is no visible text that provides it. */
  'aria-label'?: string;
  /** The panel starts open and the component handles it afterwards. It is the UNCONTROLLED version of `open`: useful to document or capture the open panel without holding the state from outside. */
  defaultOpen?: boolean;
  /** The panel or the bubble, open (controlled). */
  open?: boolean;
  /** Called when the menu closes with Esc, Tab or a click outside, with its reason. Without `open` the menu closes itself and only tells; with `open`, set it to false here. Choosing an item calls its `onSelect`, not this. The menu has no ✕. */
  onClose?: NeoHandler<[event: {}, reason: 'backdropClick' | 'escapeKeyDown' | 'tabKeyDown']>;
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoMenu: ForwardRefExoticComponent<NeoMenuProps & RefAttributes<HTMLElement>>;

/** Interrupts the flow to ask for a decision or an answer. NO: If the content needs scrolling or several steps, the case is not a dialog: it is `modal-fullscreen`. */
export interface NeoModalDialogProps extends Partial<Omit<DialogProps, 'open' | 'onClose' | 'description' | 'title' | 'type' | 'size' | 'closable' | 'actions' | 'children' | 'className' | 'sx' | 'maxWidth' | 'ref'>> {
  /** The panel or the bubble, open (controlled). */
  open?: boolean;
  /** The close handler. With it, Esc and a click outside close the dialog, and the ✕ is drawn while `closable` is on. Without it only the actions close the dialog, so one of them has to let the person leave. */
  onClose?: NeoHandler<[event: {}, reason?: 'backdropClick' | 'escapeKeyDown']>;
  /** The description. It is a prop and not a loose paragraph: `aria-describedby` needs a stable node. */
  description?: ReactNode;
  /** The title. It is a prop and not content because `aria-labelledby` anchors to it. */
  title: ReactNode;
  /** what the dialog is about — the header background, the title color and the icon come from it, and the icon is NOT a prop but is derived (C6) Default: 'default'. */
  type?: 'default' | 'brand' | 'info' | 'success' | 'warning' | 'error';
  /** how large the dialog is: 343 · 600 · 900 · 1200 of maximum width, constants from the master and not the breakpoint scale. It also scales the horizontal gutter (16 · 24 · 24 · 32). Default: 'xs'. */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** Draws the ✕. It is `true` by default and needs `onClose` to do anything. Turn it off with `closable={false}` when an action already lets the person leave. */
  closable?: boolean;
  /** The action buttons, each a `NeoButton` or MUI's `Button` with the theme. Two at most: primary and secondary (C1). */
  actions?: ReactNode;
  /** The content. Whoever uses the component provides it; in the stories it comes from the minimal example. */
  children?: ReactNode;
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoModalDialog: ForwardRefExoticComponent<NeoModalDialogProps & RefAttributes<HTMLElement>>;

/** Takes over the whole screen for dense information or a long task, without losing the point of origin. NO: If the content is short and asks for a decision, the case is not a full-screen: it is `modal-dialog`. */
export interface NeoModalFullscreenProps extends Partial<Omit<DialogProps, 'open' | 'onClose' | 'onBack' | 'title' | 'actions' | 'children' | 'className' | 'sx' | 'fullScreen' | 'ref'>> {
  /** The panel or the bubble, open (controlled). */
  open?: boolean;
  /** The close handler. With it, Esc closes the modal and the ✕ is drawn. Without it there is no ✕ and Esc does nothing, so an action has to let the person leave. */
  onClose?: NeoHandler<[event: {}, reason?: 'backdropClick' | 'escapeKeyDown']>;
  /** The back-step handler. */
  onBack?: (event: MouseEvent<HTMLButtonElement>) => void;
  /** The title. It is a prop and not content because `aria-labelledby` anchors to it. */
  title: ReactNode;
  /** The action buttons, each a `NeoButton` or MUI's `Button` with the theme. Two at most: primary and secondary (C1). */
  actions?: ReactNode;
  /** The content. Whoever uses the component provides it; in the stories it comes from the minimal example. */
  children?: ReactNode;
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoModalFullscreen: ForwardRefExoticComponent<NeoModalFullscreenProps & RefAttributes<HTMLElement>>;

/** Splits a long list into pages and lets the person move between them. The pages that do not fit collapse into «…»; with a single page it is not shown. NO: For a feed read in order it is loading more at the end of the list; to move between sections of the same level it is `tabs`. */
export interface NeoPaginationProps extends Partial<Omit<PaginationProps, 'aria-label' | 'boundaryCount' | 'className' | 'classes' | 'color' | 'count' | 'defaultPage' | 'disabled' | 'getItemAriaLabel' | 'hideNextButton' | 'hidePrevButton' | 'onChange' | 'page' | 'renderItem' | 'shape' | 'showFirstButton' | 'showLastButton' | 'siblingCount' | 'size' | 'variant' | 'sx' | 'ref'>> {
  /** The accessible name when there is no visible text that provides it. */
  'aria-label'?: string;
  /** How many pages stay visible at each end of the list. */
  boundaryCount?: number;
  /** Extra classes on the root. They add to the system ones; they do not replace them. */
  className?: string;
  /** MUI's class keys for the root and the list. */
  classes?: PaginationProps['classes'];
  /** MUI's. The look comes from the theme: the master draws a single one. */
  color?: PaginationProps['color'];
  /** The total number of pages. With a single page the component renders nothing. */
  count?: number;
  /** The page shown first when `page` is not passed. */
  defaultPage?: number;
  /** Not interactive: it takes neither focus nor clicks. */
  disabled?: boolean;
  /** The accessible name of each item. By default it comes from the theme locale: «Ir a la página 2», and «página 1» for the current one. */
  getItemAriaLabel?: PaginationProps['getItemAriaLabel'];
  /** MUI's. Neo keeps both arrows and disables them at the ends: the master does not draw a list without one. */
  hideNextButton?: boolean;
  /** MUI's. Neo keeps both arrows and disables them at the ends: the master does not draw a list without one. */
  hidePrevButton?: boolean;
  /** Notifies the page change, with the event and the new page number. Focus stays on the number that was pressed. */
  onChange?: (event: ChangeEvent<unknown>, page: number) => void;
  /** The current page, counted from 1. Pass it with `onChange` to control it; without it the component keeps its own, starting at `defaultPage`. */
  page?: number;
  /** Renders each item. By default a `PaginationItem` with the theme look; replace it to render links instead of buttons. */
  renderItem?: PaginationProps['renderItem'];
  /** MUI's. The look comes from the theme: the master draws a single one. */
  shape?: PaginationProps['shape'];
  /** MUI's. The master does not draw first-page and last-page buttons. */
  showFirstButton?: boolean;
  /** MUI's. The master does not draw first-page and last-page buttons. */
  showLastButton?: boolean;
  /** How many pages stay visible on each side of the current one. Without it, it follows the width: one from 576 px, none below. */
  siblingCount?: number;
  /** MUI's. The master draws a single size, the same at every width. */
  size?: PaginationProps['size'];
  /** MUI's. The look comes from the theme: the master draws a single one. */
  variant?: PaginationProps['variant'];
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoPagination: ForwardRefExoticComponent<NeoPaginationProps & RefAttributes<HTMLElement>>;

/** Exclusive selection among mutually exclusive options. NO: If several can be chosen it is `checkbox`. If it is an immediate on/off it is `toggle`. With many options, a `select`. */
export interface NeoRadioButtonProps extends Partial<Omit<RadioProps, 'label' | 'checked' | 'defaultChecked' | 'disabled' | 'onChange' | 'id' | 'hideLabel' | 'inputRef' | 'className' | 'sx' | 'row' | 'ref'>> {
  /** The visible text of the component. */
  label?: ReactNode;
  /** On. */
  checked?: boolean;
  /** The initial, uncontrolled state of `checked`. */
  defaultChecked?: boolean;
  /** Not interactive: it takes neither focus nor clicks. */
  disabled?: boolean;
  /** Notifies the value change. */
  onChange?: (event: ChangeEvent<HTMLInputElement>, checked: boolean) => void;
  /** The control id, to link the label and the descriptions. */
  id?: string;
  /** Hides the label from view and keeps it for screen readers: the control still has a name. It is `text=false` in the master. */
  hideLabel?: boolean;
  /** The ref to the `<input>` inside — to focus or read it. The root forwards `ref`; this one reaches the control. */
  inputRef?: Ref<any>;
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoRadioButton: ForwardRefExoticComponent<NeoRadioButtonProps & ({ label: ReactNode } | { 'aria-label': string } | { 'aria-labelledby': string }) & RefAttributes<HTMLElement>>;

/** Exclusive selection among mutually exclusive options. NO: If several can be chosen it is `checkbox`. If it is an immediate on/off it is `toggle`. With many options, a `select`. */
export interface NeoRadioGroupProps extends Partial<Omit<RadioGroupProps, 'name' | 'legend' | 'value' | 'defaultValue' | 'direction' | 'disabled' | 'onChange' | 'children' | 'className' | 'sx' | 'row' | 'ref'>> {
  /** The group name: all the controls that exclude each other share it. REQUIRED. */
  name: string;
  /** The text of the group <legend>. REQUIRED: without it the set has no accessible name. */
  legend?: ReactNode;
  /** The controlled value. */
  value?: string;
  /** The initial, uncontrolled value. */
  defaultValue?: string;
  /** how the GROUP's options are laid out. It lives in the group's master, not in the atom. Default: 'vertical'. */
  direction?: 'vertical' | 'horizontal';
  /** Not interactive: it takes neither focus nor clicks. */
  disabled?: boolean;
  /** Notifies the value change. */
  onChange?: (event: ChangeEvent<HTMLInputElement>, value: string) => void;
  /** The content. Whoever uses the component provides it; in the stories it comes from the minimal example. */
  children?: ReactNode;
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoRadioGroup: ForwardRefExoticComponent<NeoRadioGroupProps & ({ legend: ReactNode } | { 'aria-label': string } | { 'aria-labelledby': string }) & RefAttributes<HTMLElement>>;

/** Single selection of one option from a predefined set. NO: With 2 options it is `radio-button`. With 13 or more, or fewer when searching by typing helps, `combobox`. For running actions, `menu`. */
export interface NeoSelectProps<Value = unknown> extends Partial<Omit<SelectProps<Value>, 'label' | 'required' | 'helperText' | 'error' | 'readOnly' | 'disabled' | 'tooltip' | 'description' | 'mark' | 'tooltipLabel' | 'id' | 'placeholder' | 'renderValue' | 'children' | 'className' | 'sx' | 'ref'>> {
  /** The visible text of the component. */
  label?: ReactNode;
  /** The field is required: it sets the native `required` and `aria-required`, and draws nothing next to the label: to say it on screen, use `mark`. */
  required?: boolean;
  /** The help text under the field. In `error` this same slot says the error message: they are not two. */
  helperText?: ReactNode;
  /** The value does not pass validation. The message goes in the same `helperText` slot. */
  error?: boolean;
  /** It can be read but not edited. */
  readOnly?: boolean;
  /** Not interactive: it takes neither focus nor clicks. */
  disabled?: boolean;
  /** The help text that the ⓘ next to the label opens. Without it there is no ⓘ: its presence IS the content. The glyph is not chosen — the master sets it. */
  tooltip?: ReactNode;
  /** The description. It is a prop and not a loose paragraph: `aria-describedby` needs a stable node. */
  description?: ReactNode;
  /** The text of the mark at the end of the label row: «Requerido» or «Opcional» (end-user text, in Spanish). It is what says it on screen: `required` draws nothing, and the field does not write the mark on its own. */
  mark?: string;
  /** The accessible name of the ⓘ button. By default «Ayuda sobre <label>» (end-user text, in Spanish); pass it when that phrase does not name the help well. */
  tooltipLabel?: string;
  /** The control id, to link the label and the descriptions. */
  id?: string;
  /** The hint text inside the field. It never replaces the label, which is visible and static. */
  placeholder?: string;
  /** How the chosen value is drawn in the trigger: a function that receives the value and returns what to show. */
  renderValue?: SelectProps<Value>['renderValue'];
  /** The content. Whoever uses the component provides it; in the stories it comes from the minimal example. */
  children?: ReactNode;
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoSelect: <Value = unknown>(props: NeoSelectProps<Value> & ({ label: ReactNode } | { 'aria-label': string } | { 'aria-labelledby': string }) & RefAttributes<HTMLElement>) => ReactElement | null;

/** The main navigation of a product with a session. It shows the sections of the product and marks the one the person is in. On desktop it is a column on the left that folds into a rail of icons; on tablet and mobile it is a bar with ☰ that opens the menu over the page. NO: Not for the public site or a sales flow, which navigate from the top. To change the view inside a page it is `tabs`; for actions, not places, it is `menu`; for a panel of content on the right it is `drawer`. */
export interface NeoSidebarProps extends Partial<Omit<DrawerProps, 'type' | 'items' | 'currentPath' | 'expanded' | 'defaultExpanded' | 'onExpandedChange' | 'profile' | 'logo' | 'notifications' | 'actions' | 'linkComponent' | 'aria-label' | 'className' | 'sx' | 'variant' | 'anchor' | 'open' | 'onClose' | 'ref'>> {
  /** How the options are arranged: `group` sorts them under titled groups that open and close; `list` is one flat list without titles. Default: 'group'. */
  type?: 'group' | 'list';
  /** The places of the product. With `group`, a list of groups, each with its title and its options; with `list`, the options directly. Each option has its label, icon and destination (`href`) or `onClick`, and may carry its own sub-options in `items`. */
  items?: Array<{ title: ReactNode; defaultOpen?: boolean; key?: string; items: Array<{ label: ReactNode; icon?: string | ReactElement; href?: string; onClick?: (event: MouseEvent) => void; disabled?: boolean; key?: string; items?: Array<{ label: ReactNode; href?: string; onClick?: (event: MouseEvent) => void; disabled?: boolean; key?: string }> }> }> | Array<{ label: ReactNode; icon?: string | ReactElement; href?: string; onClick?: (event: MouseEvent) => void; disabled?: boolean; key?: string; items?: Array<{ label: ReactNode; href?: string; onClick?: (event: MouseEvent) => void; disabled?: boolean; key?: string }> }>;
  /** The current route. The option whose `href` matches it is marked with `aria-current="page"`, and its group and parent open. */
  currentPath?: string;
  /** Wide or folded. On desktop, `false` is the rail with only the icons; below 992 px, `true` is the menu open over the page. Pass it with `onExpandedChange` to control it. */
  expanded?: boolean;
  /** Whether it starts wide on desktop when `expanded` is not passed. Below 992 px the menu always starts closed. */
  defaultExpanded?: boolean;
  /** Notifies the change between wide and folded, or open and closed, with the new value. The product may keep it to restore it in the next visit. */
  onExpandedChange?: (expanded: boolean) => void;
  /** The person who is signed in, at the foot on desktop: name, role, initials for the avatar, and the options of the menu it opens. */
  profile?: { name: string; role?: string; initials: string; menu?: Array<{ value?: string; label?: ReactNode; icon?: string | ReactElement; disabled?: boolean; divider?: boolean; onSelect?: (value: string) => void }> };
  /** The brand at the top. A single node, or `{ full, compact }`: the compact one is shown in the rail. */
  logo: ReactNode | { full: ReactNode; compact: ReactNode };
  /** What goes at the right of the bar below 992 px, such as the notifications bell: a `NeoButtonIcon` inside a `NeoBadge` with the count. Without it the space stays empty so the logo keeps its place. */
  notifications?: ReactNode;
  /** The options at the foot of the menu below 992 px, such as help and sign out. They take the shape of an option of `items`. */
  actions?: Array<{ label: ReactNode; icon?: string | ReactElement; href?: string; onClick?: (event: MouseEvent) => void; disabled?: boolean; key?: string; items?: Array<{ label: ReactNode; href?: string; onClick?: (event: MouseEvent) => void; disabled?: boolean; key?: string }> }>;
  /** The component that renders each option with a destination, such as the router link. It receives `href`. Without it, a native `a`. */
  linkComponent?: ElementType;
  /** The accessible name of the navigation. By default «Navegación principal». */
  'aria-label'?: string;
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoSidebar: ForwardRefExoticComponent<NeoSidebarProps & RefAttributes<HTMLElement>>;

/** A loading placeholder with the shape of the content to come. It goes on the first load of a page or a section whose structure is already known — lists, tables, cards, profiles — and only where the content comes from the service: the content takes its place all at once. It always animates with `wave`, and stays still under reduced motion: MUI's `animation="pulse"` and `animation={false}` are not used. NO: An action of the person — sending, saving, searching: that is a `spinner`. Nor when the shape of the content is unknown, nor for what the service does not bring — headings, labels, icons and actions are shown real from the start —, nor for loads under 1 second. */
export interface NeoSkeletonProps extends Partial<Omit<SkeletonProps, 'variant' | 'className' | 'sx' | 'ref'>> {
  /** the shape of the piece, not a hierarchy: `text` takes the place of a line of text, `circular` only of a round element — always square, never stretched —, `rounded` of a block, an image or a component. MUI's `rectangular` is not used. Default: 'text'. */
  variant?: 'text' | 'circular' | 'rounded';
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoSkeleton: ForwardRefExoticComponent<NeoSkeletonProps & RefAttributes<HTMLElement>>;

/** Communicates, for a moment, the result of an action or a change in the system, without interrupting the task. It floats over the page and is brief: after a few seconds it asks to be closed, and the screen that opened it closes it. NO: If the message has to STAY until someone reads it, it is `alert`. If it promotes something, it is `banner`. If it demands a decision, it is `modal-dialog`. The distinction from `alert` is a single one and it is measurable: the alert takes up layout and persists; the snackbar takes up no layout and goes away. */
export interface NeoSnackbarProps extends Partial<Omit<SnackbarProps, 'open' | 'onClose' | 'message' | 'actions' | 'closable' | 'className' | 'sx' | 'action' | 'ContentProps' | 'children' | 'ref'>> {
  /** The panel or the bubble, open (controlled). */
  open?: boolean;
  /** Called when the snackbar asks to close: when `autoHideDuration` runs out (`'timeout'`), with Esc, with a click outside and with the ✕ (`'closeButton'`). The snackbar does not close itself: set `open` to false here. Without it the timer does not start. The ✕ is drawn by `closable`, with or without this handler. */
  onClose?: NeoHandler<[event: SyntheticEvent | Event, reason: 'timeout' | 'clickaway' | 'escapeKeyDown' | 'closeButton']>;
  /** The text of the notice. REQUIRED: without it there is nothing to say. Keep it short — about 45 characters, two lines on mobile. */
  message: ReactNode;
  /** The call to action, a `NeoButton`. One at most (C1). */
  actions?: ReactNode;
  /** Draws the ✕. It needs `onClose` to do anything. */
  closable?: boolean;
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoSnackbar: ForwardRefExoticComponent<NeoSnackbarProps & RefAttributes<HTMLElement>>;

/** Indicator for a brief, localized load. NO: When the whole page is loading — there, show the page's structure while the data arrives. Nor inside an icon-only button, which has no loading state. */
export interface NeoSpinnerProps extends Partial<Omit<CircularProgressProps, 'size' | 'className' | 'sx' | 'ref'>> {
  /** the diameter of the arc, on MUI's long scale. Inside a `button` it follows the button: medium in a large or medium button, small in a small one. Default: 'small'. */
  size?: 'small' | 'medium' | 'large';
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoSpinner: ForwardRefExoticComponent<NeoSpinnerProps & RefAttributes<HTMLElement>>;

/** Organizes content into sections within a single view. NO: To filter or select items it is `chips`. To navigate between pages it is `link`. */
export interface NeoTabsProps extends Partial<Omit<TabsProps, 'items' | 'value' | 'defaultValue' | 'onChange' | 'aria-label' | 'className' | 'sx' | 'ref'>> {
  /** The pieces of a composite: each one with its value, its label and its content. */
  items?: Array<{ value: string; label: ReactNode; icon?: string | ReactElement; disabled?: boolean; content?: ReactNode }>;
  /** The controlled value. */
  value?: string;
  /** The initial, uncontrolled value. */
  defaultValue?: string;
  /** Notifies the value change. */
  onChange?: (event: SyntheticEvent, value: string) => void;
  /** The accessible name when there is no visible text that provides it. */
  'aria-label'?: string;
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoTabs: ForwardRefExoticComponent<NeoTabsProps & RefAttributes<HTMLElement>>;

/** Informational classification label: which category an element belongs to. NO: If it communicates a system state it is `badge`. If it represents an active selection it is `chips`. */
export interface NeoTagProps extends Partial<Omit<ChipProps, 'tone' | 'label' | 'icon' | 'iconRight' | 'className' | 'sx' | 'ref'>> {
  /** how heavy the tag's fill is: `soft` is the light gray with a stroke, `solid` the dark neutral without a stroke. It is NOT the surface it sits on Default: 'soft'. */
  tone?: 'soft' | 'solid';
  /** The visible text of the component. */
  label: ReactNode;
  /** The icon node. Use the system icons (icons/), not loose SVGs. */
  icon?: ReactNode;
  /** The icon after the text: the id of a system icon (`system-chevron-right`) or your own element. */
  iconRight?: string | ReactElement;
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoTag: ForwardRefExoticComponent<NeoTagProps & RefAttributes<HTMLElement>>;

/** Text area for a longer text typed by the person, in several lines. NO: If the value fits in one line (a name, a RUT) it is `text-field`; if it comes from a closed set, `select`. */
export interface NeoTextAreaProps extends Partial<Omit<OutlinedInputProps, 'label' | 'required' | 'helperText' | 'error' | 'readOnly' | 'disabled' | 'tooltip' | 'description' | 'mark' | 'counter' | 'tooltipLabel' | 'id' | 'inputMode' | 'maxLength' | 'inputProps' | 'value' | 'defaultValue' | 'onChange' | 'minRows' | 'maxRows' | 'rows' | 'inputRef' | 'className' | 'sx' | 'ref'>> {
  /** The visible text of the component. */
  label?: ReactNode;
  /** The field is required: it sets the native `required` and `aria-required`, and draws nothing next to the label: to say it on screen, use `mark`. */
  required?: boolean;
  /** The help text under the field. In `error` this same slot says the error message: they are not two. */
  helperText?: ReactNode;
  /** The value does not pass validation. The message goes in the same `helperText` slot. */
  error?: boolean;
  /** It can be read but not edited. */
  readOnly?: boolean;
  /** Not interactive: it takes neither focus nor clicks. */
  disabled?: boolean;
  /** The help text that the ⓘ next to the label opens. Without it there is no ⓘ: its presence IS the content. The glyph is not chosen — the master sets it. */
  tooltip?: ReactNode;
  /** The description. It is a prop and not a loose paragraph: `aria-describedby` needs a stable node. */
  description?: ReactNode;
  /** The text of the mark at the end of the label row: «Requerido» or «Opcional» (end-user text, in Spanish). It is what says it on screen: `required` draws nothing, and the field does not write the mark on its own. */
  mark?: string;
  /** The counter text. By default the field counts on its own against `maxLength` (written/limit); pass it only to show a different text. */
  counter?: ReactNode;
  /** The accessible name of the ⓘ button. By default «Ayuda sobre <label>» (end-user text, in Spanish); pass it when that phrase does not name the help well. */
  tooltipLabel?: string;
  /** The control id, to link the label and the descriptions. */
  id?: string;
  /** The keyboard a phone opens. It goes to the `<input>`, not to the container. */
  inputMode?: 'none' | 'text' | 'decimal' | 'numeric' | 'tel' | 'search' | 'email' | 'url';
  /** The maximum number of characters the control accepts. It goes to the `<input>`, and the visible counter counts against it: written/limit. */
  maxLength?: number;
  /** Raw attributes for the `<input>`. They win over `inputMode` and `maxLength`, which are the two shortcuts. */
  inputProps?: Record<string, unknown>;
  /** The controlled value. */
  value?: string | number;
  /** The initial, uncontrolled value. */
  defaultValue?: string | number;
  /** Notifies the value change. */
  onChange?: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  /** The minimum height, in lines: the area starts there and grows with the text. */
  minRows?: number;
  /** The maximum height, in lines: there the area stops growing. */
  maxRows?: number;
  /** A fixed height, in lines: with it the area does not grow, and `minRows` and `maxRows` do not apply. */
  rows?: number;
  /** The ref to the `<input>` inside — to focus or read it. The root forwards `ref`; this one reaches the control. */
  inputRef?: Ref<any>;
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoTextArea: ForwardRefExoticComponent<NeoTextAreaProps & ({ label: ReactNode } | { 'aria-label': string } | { 'aria-labelledby': string }) & RefAttributes<HTMLElement>>;

/** Text input typed by the person. NO: If the value comes from a closed set it is `select`; if the set is long and searching helps, `combobox`. */
export interface NeoTextFieldProps extends Partial<Omit<OutlinedInputProps, 'label' | 'required' | 'helperText' | 'error' | 'readOnly' | 'disabled' | 'prefix' | 'suffix' | 'tooltip' | 'description' | 'mark' | 'iconLeft' | 'iconRight' | 'counter' | 'tooltipLabel' | 'startAdornment' | 'endAdornment' | 'id' | 'inputMode' | 'maxLength' | 'inputProps' | 'value' | 'defaultValue' | 'onChange' | 'inputRef' | 'className' | 'sx' | 'ref'>> {
  /** The visible text of the component. */
  label?: ReactNode;
  /** The field is required: it sets the native `required` and `aria-required`, and draws nothing next to the label: to say it on screen, use `mark`. */
  required?: boolean;
  /** The help text under the field. In `error` this same slot says the error message: they are not two. */
  helperText?: ReactNode;
  /** The value does not pass validation. The message goes in the same `helperText` slot. */
  error?: boolean;
  /** It can be read but not edited. */
  readOnly?: boolean;
  /** Not interactive: it takes neither focus nor clicks. */
  disabled?: boolean;
  /** Fixed text before the value, inside the border («+56»). It is not part of the value. */
  prefix?: ReactNode;
  /** Fixed text after the value, inside the border («UF»). It is not part of the value. */
  suffix?: ReactNode;
  /** The help text that the ⓘ next to the label opens. Without it there is no ⓘ: its presence IS the content. The glyph is not chosen — the master sets it. */
  tooltip?: ReactNode;
  /** The description. It is a prop and not a loose paragraph: `aria-describedby` needs a stable node. */
  description?: ReactNode;
  /** The text of the mark at the end of the label row: «Requerido» or «Opcional» (end-user text, in Spanish). It is what says it on screen: `required` draws nothing, and the field does not write the mark on its own. */
  mark?: string;
  /** The icon before the text: the id of a system icon (`system-search`) or your own element. */
  iconLeft?: string | ReactElement;
  /** The icon after the text: the id of a system icon (`system-chevron-right`) or your own element. */
  iconRight?: string | ReactElement;
  /** The counter text. By default the field counts on its own against `maxLength` (written/limit); pass it only to show a different text. */
  counter?: ReactNode;
  /** The accessible name of the ⓘ button. By default «Ayuda sobre <label>» (end-user text, in Spanish); pass it when that phrase does not name the help well. */
  tooltipLabel?: string;
  /** The node that goes before the field, inside the border. */
  startAdornment?: ReactNode;
  /** The node that goes after the field, inside the border. */
  endAdornment?: ReactNode;
  /** The control id, to link the label and the descriptions. */
  id?: string;
  /** The keyboard a phone opens. It goes to the `<input>`, not to the container. */
  inputMode?: 'none' | 'text' | 'decimal' | 'numeric' | 'tel' | 'search' | 'email' | 'url';
  /** The maximum number of characters the control accepts. It goes to the `<input>`, and the visible counter counts against it: written/limit. */
  maxLength?: number;
  /** Raw attributes for the `<input>`. They win over `inputMode` and `maxLength`, which are the two shortcuts. */
  inputProps?: Record<string, unknown>;
  /** The controlled value. */
  value?: string | number;
  /** The initial, uncontrolled value. */
  defaultValue?: string | number;
  /** Notifies the value change. */
  onChange?: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  /** The ref to the `<input>` inside — to focus or read it. The root forwards `ref`; this one reaches the control. */
  inputRef?: Ref<any>;
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoTextField: ForwardRefExoticComponent<NeoTextFieldProps & ({ label: ReactNode } | { 'aria-label': string } | { 'aria-labelledby': string }) & RefAttributes<HTMLElement>>;

/** On/off control with immediate effect. NO: If the change needs an explicit save, it is `checkbox`. If the choice is between several mutually exclusive options, it is `radio-button`. */
export interface NeoToggleProps extends Partial<Omit<SwitchProps, 'label' | 'checked' | 'defaultChecked' | 'disabled' | 'onChange' | 'id' | 'aria-label' | 'inputRef' | 'className' | 'sx' | 'ref'>> {
  /** The visible text of the component. */
  label?: ReactNode;
  /** On. */
  checked?: boolean;
  /** The initial, uncontrolled state of `checked`. */
  defaultChecked?: boolean;
  /** Not interactive: it takes neither focus nor clicks. */
  disabled?: boolean;
  /** Notifies the value change. */
  onChange?: (event: ChangeEvent<HTMLInputElement>, checked: boolean) => void;
  /** The control id, to link the label and the descriptions. */
  id?: string;
  /** The accessible name when there is no visible text that provides it. */
  'aria-label'?: string;
  /** The ref to the `<input>` inside — to focus or read it. The root forwards `ref`; this one reaches the control. */
  inputRef?: Ref<any>;
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoToggle: ForwardRefExoticComponent<NeoToggleProps & ({ label: ReactNode } | { 'aria-label': string } | { 'aria-labelledby': string }) & RefAttributes<HTMLElement>>;

/** Contextual informational label about the element that triggers it. NO: It does not replace a visible label and does not contain actions. If the information is needed to operate, it goes on the screen. If it is a system message, it is `alert`. */
export interface NeoTooltipProps extends Partial<Omit<TooltipProps, 'placement' | 'label' | 'className' | 'sx' | 'arrow' | 'ref'>> {
  /** where the bubble goes relative to the trigger — the vocabulary is MUI's, identical. `none` = no arrow, which in MUI is the default placement. Default: 'top'. */
  placement?: 'none' | 'right' | 'left' | 'bottom' | 'top' | 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';
  /** The visible text of the component. */
  label: ReactNode;
  /** Classes from the consumer. They merge with the component ones; they do not replace them. */
  className?: string;
  /** The MUI `sx`: per-instance styles, with access to the theme. */
  sx?: SxProps<Theme>;
}
export declare const NeoTooltip: ForwardRefExoticComponent<NeoTooltipProps & RefAttributes<HTMLElement>>;
