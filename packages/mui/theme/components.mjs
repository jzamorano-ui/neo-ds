// packages/mui/theme/components.mjs — emitted without comments. The reasoning behind each decision lives in Neo's source repository.
import React from 'react';
import { Fade, easing } from '@mui/material';
import { alertIconMapping } from './alert-icons.mjs';
import { CheckboxCheckedIcon, CheckboxIndeterminateIcon } from './checkbox-icons.mjs';
import { SelectChevronIcon } from './select-icon.mjs';
import { ChipCloseIcon } from './chip-icon.mjs';
import { iconSize } from '@neo-design/foundations/tokens/iconSize.mjs';

const SNACKBAR_DESPLAZA = 'translateY(16px)';
const conTransform = (t) => (t ? `${t}, ${t.replace(/opacity/g, 'transform')}` : t);
const movimientoReducido = () => typeof window !== 'undefined' && typeof window.matchMedia === 'function'
  && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const _h = React.createElement;
const SNACKBAR_CURVA = { enter: easing.easeOut, exit: easing.easeIn };
const SnackbarTransition = React.forwardRef(function SnackbarTransition({ easing: curva = SNACKBAR_CURVA, onEnter, onEntering, onExit, ...rest }, ref) {
  return _h(Fade, {
    ...rest,
    ref,
    easing: curva,
    onEnter: (node, appearing) => {
      if (!movimientoReducido()) {
        const t = node.style.transition;
        node.style.transition = 'none';
        node.style.transform = SNACKBAR_DESPLAZA;
        node.getBoundingClientRect();
        node.style.transition = conTransform(t);
      }
      if (onEnter) onEnter(node, appearing);
    },
    onEntering: (node, appearing) => {
      if (!movimientoReducido()) node.style.transform = 'none';
      if (onEntering) onEntering(node, appearing);
    },
    onExit: (node) => {
      if (!movimientoReducido()) {
        node.style.transition = conTransform(node.style.transition);
        node.style.transform = SNACKBAR_DESPLAZA;
      }
      if (onExit) onExit(node);
    },
  });
});

const FILL = {
  primary:   { d: '--fill--primary--default', h: '--fill--primary--hover', a: '--fill--primary--active', on: '--text--base--contrast' },
  secondary: { d: '--fill--secondary--default', h: '--fill--secondary--hover', a: '--fill--secondary--active', on: '--text--base--default' },
};

const withIcon = (textRole) => {
  const iconRole = `var(${textRole.replace('--text--', '--icon--')})`;
  return {
    color: `var(${textRole})`,
    '& .icon, & .MuiCircularProgress-root': { color: iconRole },
  };
};

const statusAlert = (i, theme) => ({
  backgroundColor: `var(--fill--semantic--${i}--soft)`, color: 'var(--text--base--default)',
  border: `var(--neo-stroke-xs) solid var(--border--semantic--${i === 'error' ? 'error-soft' : i})`, borderRadius: 'var(--neo-radius-sm)',
  paddingInline: 'var(--neo-space-lg-rem)', paddingBlock: 'var(--neo-space-md-rem)', gap: 0,
  '& .MuiAlert-icon': { color: `var(--icon--semantic--${i})`, width: 'var(--neo-icon-size-md-rem)', height: 'var(--neo-icon-size-md-rem)', flexShrink: 0, padding: 0, paddingTop: 'var(--neo-space-xs-rem)', marginRight: 'var(--neo-space-sm-rem)' },
  '& .MuiAlertTitle-root': { ...theme.typography.titleXsBold, color: `var(--text--semantic--${i})`, marginTop: 0, marginBottom: 0 },
  '& .MuiAlert-message': { ...theme.typography.bodyMdRegular, padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--neo-space-xs-rem)', flex: '1 1 auto', minWidth: 0 },
  '& .MuiAlert-message .NeoAlert-text': { display: 'flex', flexDirection: 'column', gap: 'var(--neo-space-xs-rem)', paddingBlock: 'var(--neo-space-xs-rem)' },
  '& .MuiAlert-action': { color: 'var(--icon--base--default)', paddingTop: 0, paddingLeft: 'var(--neo-space-xs-rem)', marginRight: 0, '& .MuiIconButton-root': { backgroundColor: 'var(--fill--tertiary--default)' } },
});

const focusRing = {
  outline: 'var(--neo-stroke-focus-ring-width) solid var(--focus--ring--default)',
  outlineOffset: '2px',
  boxShadow: '0 0 0 var(--neo-stroke-focus-ring-width) var(--focus--gap--default)',
};

const focusRingField = {
  boxShadow: '0 0 0 var(--neo-stroke-focus-ring-width) var(--focus--gap--default),'
    + ' 0 0 0 calc(var(--neo-stroke-focus-ring-width) * 2) var(--focus--ring--default)',
};
const focusRingFieldBorde = {
  boxShadow: '0 0 0 var(--neo-stroke-focus-ring-width) var(--focus--ring--default)',
  '& .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--focus--gap--default)', borderWidth: 'var(--neo-stroke-focus-ring-width)' },
};
const focusRingInset = {
  boxShadow: 'inset 0 0 0 var(--neo-stroke-focus-ring-width) var(--focus--ring--default),'
    + ' inset 0 0 0 calc(var(--neo-stroke-focus-ring-width) * 2) var(--focus--gap--default)',
  borderRadius: 'calc(var(--neo-radius-sm) - var(--neo-stroke-xs))',
};
const focusRingInsetSobreTrazo = {
  outline: 'var(--neo-stroke-focus-ring-width) solid var(--focus--ring--default)',
  outlineOffset: '-2px',
  boxShadow: 'inset 0 0 0 calc(var(--neo-stroke-focus-ring-width) * 2) var(--focus--gap--default)',
};
const focusRingInsetPlano = { ...focusRingInset, outline: 'none', borderRadius: 0 };

const focusRingInverse = {
  '&[data-surface="inverse"]': {
    outline: 'var(--neo-stroke-focus-ring-width) solid var(--focus--ring--inverse)',
    boxShadow: '0 0 0 var(--neo-stroke-focus-ring-width) var(--focus--gap--inverse)',
  },
};

const ARCO_SPINNER = '82.36px, 200px';
const aroSpinner = {
  '& .MuiCircularProgress-circle': { strokeLinecap: 'round' },
  '& .MuiCircularProgress-circleIndeterminate': { strokeDasharray: ARCO_SPINNER },
};

export const components = {
  MuiContainer: {
    defaultProps: { maxWidth: false },
    styleOverrides: {
      root: ({ theme }) => ({
        paddingInline: 'var(--neo-space-md-rem)',
        [theme.breakpoints.up('md')]: { paddingInline: 'var(--neo-space-lg-rem)' },
        [theme.breakpoints.up('xl')]: {
          maxWidth: 'var(--neo-container-content)',
          paddingInline: 0,
        },
        [theme.breakpoints.up('xxl')]: { maxWidth: 'var(--neo-container-wide)' },
        '&.neo-wide': {
          [theme.breakpoints.up('xl')]: { maxWidth: 'var(--neo-container-wide)' },
        },
      }),
    },
  },

  MuiTypography: {
    defaultProps: {
      variantMapping: {
        h1: 'h1', h2: 'h2', h3: 'h3', h4: 'h4', h5: 'h5', h6: 'h6',
        subtitle1: 'h6', subtitle2: 'h6', body1: 'p', body2: 'p', inherit: 'p',
        button: 'span', caption: 'span', overline: 'span',
        displayXlBold: 'h1',
        headlineLgBold: 'h2', headlineMdBold: 'h3', headlineSmBold: 'h4',
        titleLgBold: 'h5', titleLgMedium: 'h5',
        titleMdBold: 'h6', titleMdMedium: 'h6',
        titleSmBold: 'h6', titleSmMedium: 'h6',
        titleXsBold: 'p',
        bodyXlBold: 'p', bodyXlMedium: 'p', bodyXlRegular: 'p',
        bodyLgBold: 'p', bodyLgMedium: 'p', bodyLgRegular: 'p',
        bodyMdBold: 'p', bodyMdMedium: 'p', bodyMdRegular: 'p',
        captionSmMedium: 'span', captionSmRegular: 'span',
      },
    },
  },

  MuiButtonBase: {
    defaultProps: { disableRipple: true },
    styleOverrides: {
      root: { '&:disabled, &:has(> input:disabled)': { pointerEvents: 'none', cursor: 'default' } },
    },
  },
  MuiButton: {
    defaultProps: { disableElevation: true, variant: 'contained', disableFocusRipple: true },
    styleOverrides: {
      root: ({ theme }) => {
        const size = (S, h, padX, padY, typo, iconNode) => ({
          [`&.MuiButton-size${S}`]: { minHeight: `var(--neo-button-height-${h}-rem)`, paddingInline: `var(--neo-space-${padX}-rem)`, paddingBlock: `var(--neo-space-${padY}-rem)`, ...theme.typography[typo],
            '& .MuiButton-startIcon > *, & .MuiButton-endIcon > *': { width: `var(--neo-icon-size-${iconNode}-rem)`, height: `var(--neo-icon-size-${iconNode}-rem)` } },
        });
        const loading = (colors) => ({ '&&[aria-busy="true"]': colors });
        const ghostInverse = { ...withIcon('--text--base--contrast'), ...loading(withIcon('--text--base--contrast')), '@media (hover: hover)': { '&:hover': { backgroundColor: 'var(--fill--tertiary--inverse--hover)' } }, '&:active': { backgroundColor: 'var(--fill--tertiary--inverse--active)' } };
        const ghost = { ...withIcon('--text--base--default'), ...loading(withIcon('--text--base--default')), '@media (hover: hover)': { '&:hover': { backgroundColor: 'var(--fill--tertiary--hover)' } }, '&:active': { backgroundColor: 'var(--fill--tertiary--active)' } };
        const contained = (f) => ({ backgroundColor: `var(${f.d})`, ...withIcon(f.on), ...loading({ backgroundColor: `var(${f.d})`, ...withIcon(f.on) }), '@media (hover: hover)': { '&:hover': { backgroundColor: `var(${f.h})` } }, '&:active': { backgroundColor: `var(${f.a})` } });
        return {
          gap: 'var(--neo-space-sm-rem)', borderRadius: 'var(--neo-radius-pill)', textTransform: 'none',
          whiteSpace: 'nowrap',
          '& .MuiButton-startIcon, & .MuiButton-endIcon': { marginLeft: 0, marginRight: 0 },
          ...theme.typography.bodyLgMedium,
          ...size('Small', 'sm', 'md', 'xs', 'bodyMdMedium', 'xs'), ...size('Medium', 'md', 'lg', 'sm', 'bodyLgMedium', 'sm'), ...size('Large', 'lg', 'xl', 'sm', 'titleSmMedium', 'md'),
          '&.Mui-focusVisible': { ...focusRing, ...focusRingInverse },
          '&&.Mui-disabled:not([aria-busy="true"]), &&:disabled:not([aria-busy="true"])': { backgroundColor: 'var(--fill--base--disabled)', ...withIcon('--text--base--disabled') },
          '&&[aria-busy="true"]': { pointerEvents: 'none' },
          variants: [
            { props: { variant: 'text' }, style: { '&[data-surface="inverse"]': ghostInverse } },
            { props: { variant: 'outlined' }, style: { '&[data-surface="inverse"]': ghostInverse } },
            { props: { variant: 'outlined' }, style: { border: 0, '&:hover': { border: 0 }, '&.Mui-disabled': { border: 0 } } },
            { props: { variant: 'contained' }, style: { '&[data-surface="inverse"]': { backgroundColor: 'var(--fill--primary--inverse--default)', ...withIcon('--text--base--default'), '@media (hover: hover)': { '&:hover': { backgroundColor: 'var(--fill--primary--inverse--hover)' } }, '&:active': { backgroundColor: 'var(--fill--primary--inverse--active)' } } } },
            { props: { variant: 'contained', color: 'secondary' }, style: { '&[data-surface="inverse"]': { backgroundColor: 'var(--fill--secondary--inverse--default)', ...withIcon('--text--base--contrast'),   boxShadow: 'inset 0 0 0 var(--neo-stroke-xs) var(--border--base--contrast)', '@media (hover: hover)': { '&:hover': { backgroundColor: 'var(--fill--secondary--inverse--hover)' } }, '&:active': { backgroundColor: 'var(--fill--secondary--inverse--active)' } } } },
            { props: { variant: 'contained', color: 'primary' }, style: contained(FILL.primary) },
            { props: { variant: 'contained', color: 'secondary' }, style: contained(FILL.secondary) },
            { props: { variant: 'text', color: 'primary' }, style: ghost },
            { props: { variant: 'text', color: 'secondary' }, style: ghost },
            { props: { variant: 'outlined', color: 'primary' }, style: ghost },
            { props: { variant: 'outlined', color: 'secondary' }, style: ghost },
            ...['primary', 'secondary', 'tertiary'].map((v) => ({
              props: { color: 'brand' },
              style: {
                [`&[data-variant="${v}"]`]: {
                  '&.MuiButton-sizeLarge': theme.typography.titleMdBold,
                  backgroundColor: `var(--fill--brand--${v}--default)`,
                  ...withIcon(v === 'primary' ? '--text--base--contrast' : '--text--base--brand-strong'),
                  '@media (hover: hover)': { '&:hover': { backgroundColor: `var(--fill--brand--${v}--hover)` } },
                  '&:active': { backgroundColor: `var(--fill--brand--${v}--active)` },
                },
              },
            })),
          ],
        };
      },
    },
  },

  MuiIconButton: {
    defaultProps: { disableFocusRipple: true },
    styleOverrides: {
      root: {
        color: 'var(--icon--base--default)',
        borderRadius: 'var(--neo-radius-pill)',
        '&.Mui-focusVisible': { ...focusRing, ...focusRingInverse },
        '&.Mui-disabled, &:disabled': { color: 'var(--icon--base--disabled)' },

        '&[data-variant]': {
          padding: 0,
          '&.MuiIconButton-sizeSmall': { width: 'var(--neo-button-height-sm-rem)', height: 'var(--neo-button-height-sm-rem)',
            '& .icon, & svg': { width: 'var(--neo-icon-size-xs-rem)', height: 'var(--neo-icon-size-xs-rem)' } },
          '&.MuiIconButton-sizeMedium': { width: 'var(--neo-button-height-md-rem)', height: 'var(--neo-button-height-md-rem)',
            '& .icon, & svg': { width: 'var(--neo-icon-size-sm-rem)', height: 'var(--neo-icon-size-sm-rem)' } },
          '&.MuiIconButton-sizeLarge': { width: 'var(--neo-button-height-lg-rem)', height: 'var(--neo-button-height-lg-rem)',
            '& .icon, & svg': { width: 'var(--neo-icon-size-md-rem)', height: 'var(--neo-icon-size-md-rem)' } },
          ...Object.fromEntries(Object.keys(iconSize).map((t) => [`&[class*="MuiIconButton-size"] svg.icon--${t}`,
            { width: `var(--neo-icon-size-${t}-rem)`, height: `var(--neo-icon-size-${t}-rem)` }])),
    '& .icon, & svg': { fill: 'currentColor', color: 'inherit', flex: 'none' },
        },
        ...Object.fromEntries([['primary', '--icon--base--contrast'], ['secondary', '--icon--base--default'], ['tertiary', '--icon--base--default']]
          .map(([v, glyph]) => [`&[data-variant="${v}"]`, {
            backgroundColor: `var(--fill--${v}--default)`, color: `var(${glyph})`,
            '@media (hover: hover)': { '&:hover': { backgroundColor: `var(--fill--${v}--hover)` } },
            '&:active': { backgroundColor: `var(--fill--${v}--active)` },
          }])),
        ...Object.fromEntries([['primary', '--icon--base--default'], ['secondary', '--icon--base--contrast'], ['tertiary', '--icon--base--contrast']]
          .map(([v, glyph]) => [`&[data-variant="${v}"][data-surface="inverse"]`, {
            backgroundColor: `var(--fill--${v}--inverse--default)`, color: `var(${glyph})`,
            '@media (hover: hover)': { '&:hover': { backgroundColor: `var(--fill--${v}--inverse--hover)` } },
            '&:active': { backgroundColor: `var(--fill--${v}--inverse--active)` },
            ...(v === 'secondary' ? { border: 'var(--neo-stroke-xs) solid var(--border--base--contrast)' } : {}),
          }])),
        '&[data-variant].Mui-disabled, &[data-variant]:disabled': {
          backgroundColor: 'var(--fill--base--disabled)', color: 'var(--icon--base--disabled)', border: 'none',
        },
        variants: [
      ...[['primary', '--icon--base--contrast'], ['secondary', '--icon--base--brand-strong'], ['tertiary', '--icon--base--brand-strong']]
        .map(([v, glyph]) => ({
          props: { color: 'brand' },
          style: {
            [`&[data-variant="${v}"]`]: {
              backgroundColor: `var(--fill--brand--${v}--default)`, color: `var(${glyph})`,
              '@media (hover: hover)': { '&:hover': { backgroundColor: `var(--fill--brand--${v}--hover)` } },
              '&:active': { backgroundColor: `var(--fill--brand--${v}--active)` },
              '&.Mui-disabled, &:disabled': { backgroundColor: 'var(--fill--base--disabled)', color: 'var(--icon--base--disabled)' },
            },
          },
        })),
        ],
      },
    },
  },

  MuiAlert: {
    defaultProps: { iconMapping: alertIconMapping },
    variants: [{
      props: { variant: 'announcement' },
      style: {
        backgroundColor: 'var(--fill--deco--2--solid)',
        color: 'var(--text--base--contrast)',
        borderRadius: 0,
        display: 'grid',
        gridTemplateColumns: 'auto minmax(0, 1fr) auto auto',
        gridTemplateRows: '1fr auto 1fr',
        alignItems: 'start',
        paddingBlock: 'var(--neo-space-lg-rem)',
        paddingInline: 'var(--neo-space-4xl-rem)',
        gap: 0,
        '@media (max-width: 1279px)': { paddingInline: 'var(--neo-space-3xl-rem)' },
        '@media (max-width: 1023px)': { paddingInline: 'var(--neo-space-2xl-rem)' },
        '& .MuiAlert-icon': { gridColumn: 1, gridRow: 2, width: 'var(--neo-icon-size-md-rem)', height: 'var(--neo-icon-size-md-rem)', flexShrink: 0, padding: 0, marginRight: 'var(--neo-space-md-rem)', opacity: 1 },
        '& .MuiAlert-message': {
          gridColumn: 2, gridRow: 2,
          padding: 0, paddingRight: 'var(--neo-space-lg-rem)', minWidth: 0, overflow: 'visible',
          fontSize: 'var(--neo-type-body-lg-medium-size-rem)', fontWeight: 'var(--neo-type-body-lg-medium-weight)', lineHeight: 'var(--neo-type-body-lg-medium-line-height-rem)',
        },
        '& .NeoAnnouncementBar-text': { display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: 2, overflow: 'hidden' },
        '& .MuiAlert-action': { display: 'contents' },
        '& .NeoAnnouncementBar-action': { gridColumn: 3, gridRow: '1 / 4', alignSelf: 'center', display: 'inline-flex', alignItems: 'center', marginLeft: 'var(--neo-space-lg-rem)', whiteSpace: 'nowrap' },
        '& .NeoAnnouncementBar-action .MuiLink-root, & .NeoAnnouncementBar-action a': { color: 'var(--text--base--contrast)',
            fontSize: 'var(--neo-type-body-md-bold-size-rem)', fontWeight: 'var(--neo-type-body-md-bold-weight)', lineHeight: 'var(--neo-type-body-md-bold-line-height-rem)',
            display: 'inline-flex', alignItems: 'center', minHeight: '24px',
            '&:focus-visible': { outline: 'var(--neo-stroke-focus-ring-width) solid var(--focus--ring--inverse)', outlineOffset: '2px', boxShadow: '0 0 0 var(--neo-stroke-focus-ring-width) var(--focus--gap--inverse)', borderRadius: 'var(--neo-radius-xs)' } },
        '& .NeoAnnouncementBar-close': { gridColumn: 4, gridRow: '1 / 4', alignSelf: 'center', marginLeft: 'var(--neo-space-lg-rem)' },
        '@media (max-width: 719px)': {
          gridTemplateColumns: 'auto minmax(0, 1fr) auto',
          gridTemplateRows: 'auto',
          padding: 'var(--neo-space-lg-rem)',
          rowGap: 'var(--neo-space-md-rem)',
          '& .MuiAlert-icon': { gridRow: 1, marginRight: 0 },
          '& .MuiAlert-message': { gridRow: 1, paddingRight: 0, paddingLeft: 'var(--neo-space-md-rem)', fontSize: 'var(--neo-type-body-md-medium-size-rem)', fontWeight: 'var(--neo-type-body-md-medium-weight)', lineHeight: 'var(--neo-type-body-md-medium-line-height-rem)' },
          '& .NeoAnnouncementBar-text': { WebkitLineClamp: 4 },
          '& .NeoAnnouncementBar-action': { gridColumn: 2, gridRow: 2, alignSelf: 'start', justifySelf: 'start', marginLeft: 0, paddingLeft: 'var(--neo-space-md-rem)' },
          '& .NeoAnnouncementBar-close': { gridColumn: 3, gridRow: 1, alignSelf: 'start', marginLeft: 'var(--neo-space-md-rem)', marginTop: '-0.625rem', marginRight: '-0.625rem' },
        },
      },
    }],
    styleOverrides: {
      standardError: ({ theme }) => statusAlert('error', theme), standardWarning: ({ theme }) => statusAlert('warning', theme),
      standardInfo: ({ theme }) => statusAlert('info', theme), standardSuccess: ({ theme }) => statusAlert('success', theme),
      message: {
        '& .NeoAlert-description': {
          display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: 3, overflow: 'hidden',
        },
        '& .alert__link': {
          color: 'var(--text--base--default)',
          fontSize: 'var(--neo-type-body-md-medium-size-rem)',
          fontWeight: 'var(--neo-type-body-md-medium-weight)',
          lineHeight: 'var(--neo-type-body-md-medium-line-height-rem)',
          textDecoration: 'underline',
          textDecorationColor: 'currentColor',
          textUnderlineOffset: '2px',
          textDecorationThickness: '1px',
          textDecorationSkipInk: 'auto',
          cursor: 'pointer',
          display: 'inline-flex',
          alignItems: 'center',
          alignSelf: 'flex-start',
          minHeight: '24px',
          '&.MuiLink-root': { textDecoration: 'none' },
        },
      },
    },
  },

  MuiBackdrop: {
    styleOverrides: {
      root: {
        backgroundColor: 'var(--surface--base--overlay)',
        '&.sidebar__scrim': { insetBlockStart: '56px' },
      },
      invisible: { backgroundColor: 'transparent' },
    },
  },

  MuiAppBar: {
    styleOverrides: {
      root: ({ theme }) => ({
        '&.sidebar__bar': {
          backgroundColor: 'var(--fill--base--default)', color: 'var(--icon--base--default)', boxShadow: 'none',
          borderBlockEnd: 'var(--neo-stroke-xs) solid var(--border--base--secondary)',
          zIndex: theme.zIndex.modal + 1,
          '& > .MuiDrawer-modal': { insetBlockStart: '56px' },
          flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
          minBlockSize: '56px', blockSize: '56px', paddingInline: 'var(--neo-space-xs-rem)',
          paddingBlockStart: 'var(--neo-stroke-xs)',
          '& .sidebar__menu-toggle': {
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            inlineSize: '56px', blockSize: '56px', padding: 0, border: 0, cursor: 'pointer',
            backgroundColor: 'transparent', color: 'var(--icon--base--default)', borderRadius: 0,
            '& > svg': { inlineSize: 'var(--neo-icon-size-md-rem)', blockSize: 'var(--neo-icon-size-md-rem)' },
            '&:focus-visible': focusRingInsetPlano,
          },
          '& .sidebar__logo': { display: 'inline-flex', alignItems: 'center', '& > svg, & > img': { blockSize: '28px', inlineSize: 'auto' } },
          '& .sidebar__notifications': { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minInlineSize: '56px' },
        },
      }),
    },
  },

  MuiDialog: {
    styleOverrides: {
      paper: ({ theme }) => ({
        alignItems: 'flex-start',
        '&:focus': { outline: 0 },
        '& > .MuiDialogTitle-root, & > .MuiDialogContent-root, & > .MuiDialogActions-root': { alignSelf: 'stretch' },
        backgroundColor: 'var(--surface--base--default)', borderRadius: 'var(--neo-radius-xl)',
        boxShadow: 'none', backgroundImage: 'none',
        '--neo-dialog-gutter': 'var(--neo-space-xl-rem)',
        '--neo-dialog-actions-dir': 'row',
        '--neo-dialog-actions-justify': 'center',
        '--neo-dialog-actions-align': 'flex-start',
        '--neo-dialog-actions-flex': '1 1 0',
        '--neo-dialog-actions-min': '116px',
        '--neo-dialog-close-gutter': 'var(--neo-space-sm-rem)',
        '--neo-dialog-content-top': 'var(--neo-space-sm-rem)',
        '--neo-dialog-content-bottom': 'var(--neo-space-xl-rem)',
        '&[data-type="default"]': { '--neo-dialog-content-top': 'var(--neo-space-none-rem)' },
        marginInline: 'var(--neo-space-lg-rem)',
        '&.MuiDialog-paperFullWidth': { width: 'calc(100% - 2 * var(--neo-space-lg-rem))' },
        '&.MuiDialog-paperWidthXs': { maxWidth: '343px', maxHeight: '600px', '--neo-dialog-gutter': 'var(--neo-space-lg-rem)', '--neo-dialog-content-bottom': 'var(--neo-space-lg-rem)',
          '--neo-dialog-actions-dir': 'column', '--neo-dialog-actions-justify': 'flex-start',
          '--neo-dialog-actions-align': 'center',
          '--neo-dialog-actions-flex': '0 0 auto',
          '--neo-dialog-actions-width': '100%' },
        '&.MuiDialog-paperWidthSm': { maxWidth: '600px', maxHeight: '700px' },
        '&.MuiDialog-paperWidthMd': { maxWidth: '900px', maxHeight: '740px', '--neo-dialog-close-gutter': 'var(--neo-space-lg-rem)', '--neo-dialog-actions-justify': 'flex-end', '--neo-dialog-actions-flex': '0 0 auto', '--neo-dialog-actions-min': '160px' },
        '&.MuiDialog-paperWidthLg': { maxWidth: '1200px', maxHeight: '840px', '--neo-dialog-gutter': 'var(--neo-space-2xl-rem)', '--neo-dialog-close-gutter': 'var(--neo-space-lg-rem)', '--neo-dialog-actions-justify': 'flex-end', '--neo-dialog-actions-flex': '0 0 auto', '--neo-dialog-actions-min': '160px' },
        position: 'relative',
        '& > .MuiIconButton-root': { position: 'absolute', top: '9px', right: 'var(--neo-space-sm-rem)' },
        '&.MuiDialog-paperFullScreen': { borderRadius: 0, margin: 0, width: '100%' },
        '&.MuiDialog-paperFullScreen .MuiDialogTitle-root': {
          height: '104px', paddingBlock: 'var(--neo-space-xl-rem)', paddingInline: 'var(--neo-space-3xl-rem)',
          justifyContent: 'center', alignItems: 'center',
          borderBottom: 'var(--neo-stroke-xs) solid var(--border--base--secondary)',
          position: 'relative',
          '& > .NeoModalFullscreen-back': { position: 'absolute', left: 'var(--neo-space-3xl-rem)' },
          '& > .NeoModalFullscreen-close': { position: 'absolute', right: 'var(--neo-space-3xl-rem)' },
        },
        '&.MuiDialog-paperFullScreen .MuiDialogContent-root': { paddingInline: 'var(--neo-space-3xl-rem)', paddingTop: 0,
          display: 'grid', gridAutoRows: 'minmax(min-content, 1fr)' },
        '&.MuiDialog-paperFullScreen .MuiDialogActions-root': {
          height: '88px', paddingBlock: 'var(--neo-space-xl-rem)', paddingInline: 'var(--neo-space-3xl-rem)',
          '& .MuiButton-root': { flex: '0 0 auto', width: '240px', minWidth: 0 },
          borderTop: '1px solid transparent',
          '&[data-scroll="top"], &[data-scroll="mid"]': { borderTopColor: 'var(--border--base--secondary)' },
        },
        '&.MuiDialog-paperFullScreen .NeoModalFullscreen-title': { flex: 1, textAlign: 'center' },
        '@media (max-width: 719px)': {
          '&.MuiDialog-paperFullScreen .MuiDialogTitle-root': {
            height: '60px', paddingBlock: 'var(--neo-space-sm-rem)', paddingInline: 'var(--neo-space-sm-rem)',
            borderBottom: 'none',
            justifyContent: 'flex-start', gap: 'var(--neo-space-sm-rem)',
            '& > .NeoModalFullscreen-back, & > .NeoModalFullscreen-close': { position: 'static' },
          },
          '&.MuiDialog-paperFullScreen .MuiDialogContent-root[data-scroll="mid"], &.MuiDialog-paperFullScreen .MuiDialogContent-root[data-scroll="bottom"]':
            { borderTop: 'var(--neo-stroke-xs) solid var(--border--base--secondary)' },
          '&.MuiDialog-paperFullScreen .MuiDialogContent-root[data-scroll="top"], &.MuiDialog-paperFullScreen .MuiDialogContent-root[data-scroll="mid"]':
            { borderBottom: 'var(--neo-stroke-xs) solid var(--border--base--secondary)' },
          '&.MuiDialog-paperFullScreen .MuiDialogContent-root': {
            paddingInline: 'var(--neo-space-lg-rem)', paddingBottom: 'var(--neo-space-lg-rem)',
          },
          '&.MuiDialog-paperFullScreen .NeoModalFullscreen-title': {
            flex: 1, textAlign: 'start', marginInlineEnd: 0,
          },
          '&.MuiDialog-paperFullScreen .NeoModalFullscreen-back + .NeoModalFullscreen-title': { textAlign: 'center' },
          '&.MuiDialog-paperFullScreen .MuiDialogActions-root': {
            borderTop: 'none',
            height: '128px', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'stretch',
            '& .MuiButton-root': { flex: '0 0 auto', minWidth: 0, width: '100%' },
            paddingTop: 'var(--neo-space-md-rem)', paddingBottom: 'var(--neo-space-xl-rem)', paddingInline: 'var(--neo-space-lg-rem)',
          },
        },
        '&.MuiDialog-paperFullScreen .MuiDialogTitle-root .MuiIconButton-root': {
          '@media (max-width: 719px)': {
            width: 'var(--neo-button-height-md-rem)', height: 'var(--neo-button-height-md-rem)',
            '& .icon, & svg': { width: 'var(--neo-icon-size-sm-rem)', height: 'var(--neo-icon-size-sm-rem)' },
          },
        },
        ...Object.fromEntries(['info', 'success', 'warning', 'error'].map((i) => [
          `&[data-type="${i}"]`, {
            '& .MuiDialogTitle-root': {
              color: `var(--text--semantic--${i})`, backgroundColor: `var(--fill--semantic--${i}--soft)`,
              '& .NeoModalDialog-title': { flex: 'none' },
              flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 'var(--neo-space-md-rem)',
              paddingTop: 'var(--neo-space-2xl-rem)', paddingBottom: 'var(--neo-space-xl-rem)',
              paddingInline: 'var(--neo-dialog-gutter, var(--neo-space-xl-rem))',
              borderBottomLeftRadius: '50% 14px', borderBottomRightRadius: '50% 14px',
            },
            '& .MuiDialogContent-root': { textAlign: 'center' },
            '& .MuiDialogTitle-root .MuiSvgIcon-root, & .MuiDialogTitle-root .icon': { width: 'var(--neo-icon-size-3xl-rem)', height: 'var(--neo-icon-size-3xl-rem)', flex: 'none' },
          },
        ])),
        '&[data-type="brand"]': {
          '& .MuiDialogTitle-root': {
            color: 'var(--text--base--brand)',
            '& .NeoModalDialog-title': { flex: 'none' },
            flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 'var(--neo-space-md-rem)',
            paddingTop: 'var(--neo-space-2xl-rem)', paddingBottom: 'var(--neo-space-md-rem)',
            paddingInline: 'var(--neo-dialog-gutter, var(--neo-space-xl-rem))',
          },
          '& .MuiDialogContent-root': { textAlign: 'center' },
          '& .MuiDialogTitle-root .MuiSvgIcon-root, & .MuiDialogTitle-root .icon': { width: 'var(--neo-icon-size-4xl-rem)', height: 'var(--neo-icon-size-4xl-rem)', flex: 'none' },
        },
      }),
    },
  },
  MuiDialogTitle: {
    styleOverrides: {
      root: ({ theme }) => ({
        ...theme.typography.titleSmBold, color: 'var(--text--base--default)',
        display: 'flex', alignItems: 'flex-start', justifyContent: 'flex-start', gap: 'var(--neo-space-md-rem)',
        '& .NeoModalDialog-title': {
          flex: 1,
          minWidth: 0, display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: 2, overflow: 'hidden',
        },
        paddingBlock: 'var(--neo-space-lg-rem)', paddingLeft: 'var(--neo-dialog-gutter, var(--neo-space-xl-rem))',
        paddingRight: 'var(--neo-dialog-close-gutter, var(--neo-space-sm-rem))',
      }),
    },
  },
  MuiDialogContentText: {
    styleOverrides: {
      root: { color: 'var(--text--base--default)' },
    },
  },
  MuiDialogContent: {
    styleOverrides: {
      root: ({ theme }) => ({
        ...theme.typography.bodyLgRegular, color: 'var(--text--base--default)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--neo-space-lg-rem)',
        '& > *': { alignSelf: 'stretch' },
        paddingTop: 'var(--neo-dialog-content-top, var(--neo-space-sm-rem))', paddingInline: 'var(--neo-dialog-gutter, var(--neo-space-xl-rem))',
        paddingBottom: 'var(--neo-dialog-content-bottom, var(--neo-space-xl-rem))',
        '&:focus-visible': { outline: 'none', boxShadow: focusRingInset.boxShadow },
      }),
    },
  },
  MuiDialogActions: {
    styleOverrides: {
      root: {
        gap: 'var(--neo-space-md-rem)', paddingTop: 'var(--neo-space-lg-rem)',
        paddingInline: 'var(--neo-dialog-gutter, var(--neo-space-xl-rem))', paddingBottom: 'var(--neo-space-xl-rem)',
        flexDirection: 'var(--neo-dialog-actions-dir, row)',
        justifyContent: 'var(--neo-dialog-actions-justify, center)',
        alignItems: 'var(--neo-dialog-actions-align, flex-start)',
        '& > div': { display: 'contents' },
        '& > :not(style) ~ :not(style)': { marginLeft: 0 },
        '& .MuiButton-root': {
          flex: 'var(--neo-dialog-actions-flex, 1 1 0)',
          minWidth: 'var(--neo-dialog-actions-min, 116px)',
          width: 'var(--neo-dialog-actions-width, auto)',
        },
      },
    },
  },

  MuiDrawer: {
    styleOverrides: {
      paper: ({ theme }) => ({
        '&.MuiDrawer-paperAnchorBottom': {
          backgroundColor: 'var(--surface--base--default)',
          borderStartStartRadius: 'var(--neo-radius-xl)', borderStartEndRadius: 'var(--neo-radius-xl)',
          borderEndStartRadius: 0, borderEndEndRadius: 0,
          maxHeight: '90dvh',
          display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
          '& > *': { alignSelf: 'stretch' },
          '&:focus': { outline: 0 },
        },
        '& .NeoBottomSheet-handle': {
          inlineSize: '40px', blockSize: '4px', borderRadius: 'var(--neo-radius-pill)',
          backgroundColor: 'var(--fill--base--medium)',
          marginInline: 'auto', marginBlock: 'var(--neo-space-sm-rem)', flex: '0 0 auto',
        },
        '&[data-image="true"] .NeoBottomSheet-handle': { backgroundColor: 'var(--fill--base--default)' },

        '& .NeoBottomSheet-header': {
          display: 'flex', flexDirection: 'column', flex: '0 0 auto',
          justifyContent: 'center', alignItems: 'flex-end',
          '& > *': { alignSelf: 'stretch' },
          paddingInline: 'var(--neo-space-lg-rem)', paddingBlock: `0 var(--neo-space-xs-rem)`,
        },
        '&[data-scroll="top"] .NeoBottomSheet-header, &[data-scroll="mid"] .NeoBottomSheet-header, &[data-scroll="bottom"] .NeoBottomSheet-header': {
          borderBlockEnd: '1px solid var(--border--base--secondary)',
        },
        '& .NeoBottomSheet-headerRow': {
          display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
          blockSize: '40px', gap: 'var(--neo-space-none-rem)',
        },
        '& .NeoBottomSheet-title': {
          ...theme.typography.bodyLgBold, color: 'var(--text--base--default)',
          flex: '1 1 auto', minInlineSize: 0, margin: 0,
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        },

        '& .NeoBottomSheet-headerImage': {
          position: 'relative', blockSize: '160px', flex: '0 0 auto', overflow: 'hidden',
          '& > img, & > picture, & > video': { inlineSize: '100%', blockSize: '100%', objectFit: 'cover', display: 'block' },
          '& .NeoBottomSheet-handle': { position: 'absolute', insetInline: 0, insetBlockStart: 0 },
          '& .NeoBottomSheet-close': {
            position: 'absolute', insetBlockStart: 'var(--neo-space-lg-rem)', insetInlineEnd: 'var(--neo-space-lg-rem)',
          },
        },

        '& .NeoBottomSheet-content': {
          ...theme.typography.bodyLgRegular, color: 'var(--text--base--default)',
          flex: '1 1 auto', overflowY: 'auto', minBlockSize: '200px',
          paddingInline: 'var(--neo-space-lg-rem)', paddingBlock: `0 var(--neo-space-lg-rem)`,
          '&:focus-visible': { outline: 'none', boxShadow: focusRingInset.boxShadow },
        },

        '& .NeoBottomSheet-actions': {
          display: 'flex', flexDirection: 'column', gap: 'var(--neo-space-sm-rem)', flex: '0 0 auto',
          paddingInline: 'var(--neo-space-lg-rem)',
          paddingBlock: `var(--neo-space-lg-rem) var(--neo-space-2xl-rem)`,
          backgroundColor: 'var(--surface--base--default)',
          '& > div': { display: 'contents' },
          '& .MuiButton-root': { inlineSize: '100%' },
          '&[data-scroll="top"], &[data-scroll="mid"]': { borderBlockStart: '1px solid var(--border--base--secondary)' },
        },

        '&.MuiDrawer-paperAnchorRight': {
          backgroundColor: 'var(--surface--base--default)',
          inlineSize: '540px', maxInlineSize: '100vw', blockSize: '100dvh', borderRadius: 0,
          display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
          '& > *': { alignSelf: 'stretch' },
          '&:focus': { outline: 0 },
        },
        '& .NeoDrawer-header': {
          display: 'flex', flexDirection: 'column', flex: '0 0 auto',
          justifyContent: 'center', alignItems: 'flex-end',
          '& > *': { alignSelf: 'stretch' },
          paddingInline: 'var(--neo-space-xl-rem)', paddingBlock: 'var(--neo-space-lg-rem)', gap: 'var(--neo-space-md-rem)',
        },
        '&[data-scroll="top"] .NeoDrawer-header, &[data-scroll="mid"] .NeoDrawer-header, &[data-scroll="bottom"] .NeoDrawer-header': {
          borderBlockEnd: '1px solid var(--border--base--secondary)',
        },
        '& .NeoDrawer-headerRow': {
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          blockSize: '48px', gap: 'var(--neo-space-none-rem)',
        },
        '& .NeoDrawer-title': {
          ...theme.typography.titleSmBold, color: 'var(--text--base--default)',
          flex: '1 1 auto', minInlineSize: 0, margin: 0,
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        },
        '& .NeoDrawer-content': {
          ...theme.typography.bodyLgRegular, color: 'var(--text--base--default)',
          display: 'flex', flexDirection: 'column',
          flex: '1 1 auto', overflowY: 'auto',
          paddingInline: 'var(--neo-space-xl-rem)', paddingBlock: `0 var(--neo-space-lg-rem)`,
          '&:focus-visible': { outline: 'none', boxShadow: focusRingInset.boxShadow },
        },
        '& .NeoDrawer-image': {
          blockSize: '224px', overflow: 'hidden', flex: '0 0 auto',
          marginInline: 'calc(-1 * var(--neo-space-xl-rem))',
          '& > img, & > picture, & > video': { inlineSize: '100%', blockSize: '100%', objectFit: 'cover', display: 'block' },
        },
        '& .NeoDrawer-actions': {
          display: 'flex', flexDirection: 'column', gap: 'var(--neo-space-md-rem)', flex: '0 0 auto',
          paddingInline: 'var(--neo-space-xl-rem)',
          paddingBlock: `var(--neo-space-lg-rem) var(--neo-space-2xl-rem)`,
          backgroundColor: 'var(--surface--base--default)',
          '& > div': { display: 'contents' },
          '& .MuiButton-root': { inlineSize: '100%' },
          '&[data-scroll="top"], &[data-scroll="mid"]': { borderBlockStart: '1px solid var(--border--base--secondary)' },
        },

        '&.sidebar': {
          ...theme.typography.bodyMdRegular,
          display: 'flex', flexDirection: 'column', gap: 'var(--neo-space-lg-rem)',
          backgroundColor: 'var(--fill--base--default)', color: 'var(--text--base--secondary)',
          border: 0, outlineOffset: 0,   outline: 'var(--neo-stroke-xs) solid var(--border--base--secondary)',
          borderRadius: 'var(--neo-radius-lg)', boxShadow: 'none', overflowX: 'hidden',
          '& ul': { listStyle: 'none', margin: 0, padding: 0 },
        },
        '&.MuiDrawer-paperAnchorDockedLeft.sidebar': {
          position: 'relative', blockSize: '100%', inlineSize: '256px',
          paddingBlock: 'var(--neo-space-2xl-rem)', paddingInline: 'var(--neo-space-lg-rem)',
          transition: 'inline-size 350ms ease-out, padding-inline 350ms ease-out',
          '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
          '&:not(.sidebar--rail) > *': { minInlineSize: 'calc(256px - 2 * var(--neo-space-lg-rem))' },
          '&.sidebar--rail': { inlineSize: '92px', paddingInline: 'var(--neo-space-xl-rem)' },
        },
        '&.MuiDrawer-paperAnchorLeft.sidebar__card': {
          insetBlockStart: 'calc(56px + var(--neo-space-sm-rem))', insetBlockEnd: 'var(--neo-space-lg-rem)',
          insetInlineStart: 'var(--neo-space-lg-rem)', blockSize: 'auto',
          inlineSize: '360px', padding: 'var(--neo-space-lg-rem)', overflowY: 'auto',
          '& .sidebar__navigation': { paddingInline: 0 },
          '@media (min-width: 720px)': { '& .sidebar__footer > .sidebar__divider': { display: 'none' } },
          '@media (max-width: 719.98px)': { inlineSize: 'calc(100vw - 2 * var(--neo-space-lg-rem))', maxInlineSize: '360px' },
          '& .sidebar__navigation .sidebar__item, & .sidebar__navigation .sidebar__sub-item': { paddingBlock: 'var(--neo-space-md-rem)', minBlockSize: 'var(--neo-space-3xl-rem)' },
          '& > .sidebar__menu-close': {
            position: 'fixed', insetBlockStart: 0, insetInlineStart: 'var(--neo-space-xs-rem)',
            inlineSize: '56px', blockSize: '56px', padding: 0, border: 0, borderRadius: 0,
            backgroundColor: 'transparent', pointerEvents: 'none',
            '&:focus-visible': focusRingInsetPlano,
          },
        },
        '& .sidebar__header': {
          display: 'flex', flexDirection: 'column', gap: 'var(--neo-space-lg-rem)',
          paddingInline: 'var(--neo-space-sm-rem)', transition: 'padding-inline 350ms ease-out',
        },
        '& .sidebar__brand': {
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--neo-space-lg-rem)',
          blockSize: '40px', paddingBlockEnd: 'var(--neo-space-md-rem)', paddingInlineStart: 'var(--neo-space-sm-rem)',
        },
        '&.sidebar--rail .sidebar__brand': { paddingInlineStart: 0, gap: 0, justifyContent: 'center', borderRadius: 'var(--neo-radius-sm)' },
        '& .sidebar__logo': { display: 'inline-flex', alignItems: 'center', minInlineSize: 0, '& > svg, & > img': { blockSize: '28px', inlineSize: 'auto' } },
        '& .sidebar__toggle': {
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 auto',
          inlineSize: '32px', blockSize: '32px', padding: 0, border: 0, borderRadius: 'var(--neo-radius-sm)',
          marginInlineEnd: 'calc(-1 * var(--neo-space-xs-rem))',
          backgroundColor: 'transparent', color: 'var(--icon--base--default)', cursor: 'pointer',
          '& > svg': { inlineSize: 'var(--neo-icon-size-md-rem)', blockSize: 'var(--neo-icon-size-md-rem)' },
          '&:focus-visible': focusRing,
        },
        '&.sidebar--rail .sidebar__toggle': {
          inlineSize: '44px', blockSize: '36px', marginInlineEnd: 0,
          '& .sidebar__logo > svg, & .sidebar__logo > img': { blockSize: '26px' },
          '@media (hover: hover)': {
            '&:hover': { backgroundColor: 'var(--fill--primary--inverse--hover)' },
            '&:hover > svg': { display: 'block' },
            '&:hover > .sidebar__logo': { display: 'none' },
          },
          '&:focus-visible': { backgroundColor: 'var(--fill--primary--inverse--hover)' },
          '& > svg': { display: 'none' },
          '&:focus-visible > svg': { display: 'block' },
          '&:focus-visible > .sidebar__logo': { display: 'none' },
        },
        '& .sidebar__divider': {
          margin: 0, border: 0, blockSize: '1px', flex: '0 0 auto',
            backgroundColor: 'var(--border--base--secondary)',
        },
        '& .sidebar__navigation': {
          display: 'flex', flexDirection: 'column', gap: 'var(--neo-space-xs-rem)', flex: '1 1 auto',
          paddingInline: 'var(--neo-space-sm-rem)', overflowX: 'hidden', overflowY: 'auto',
          paddingBlock: 'var(--neo-space-xs-rem)', marginBlock: 'calc(-1 * var(--neo-space-xs-rem))',
          scrollPaddingBlock: 'var(--neo-space-xs-rem)',
          transition: 'padding-inline 350ms ease-out',
        },
        '&.sidebar--rail .sidebar__header, &.sidebar--rail .sidebar__navigation': { paddingInline: 0 },
        '& .sidebar__group, & .sidebar__list, & .sidebar__actions': { display: 'flex', flexDirection: 'column', gap: 'var(--neo-space-xs-rem)' },
        '& .sidebar__group-title': {
          ...theme.typography.captionSmMedium, color: 'var(--text--base--secondary)',
          position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--neo-space-lg-rem)',
          minBlockSize: 'var(--neo-space-2xl-rem)', paddingInlineEnd: 'var(--neo-space-xs-rem)',
          whiteSpace: 'nowrap',
          '& > span': { minInlineSize: 0, overflow: 'hidden', textOverflow: 'ellipsis', transition: 'opacity 350ms ease-out' },
        },
        '& .sidebar__group-toggle[aria-expanded="true"] svg': { transform: 'rotate(180deg)' },
        '& .sidebar__group-toggle svg': { transition: 'opacity 350ms ease-out' },
        '&.sidebar--rail .sidebar__group-title': {
          overflow: 'hidden', pointerEvents: 'none',
          '& > span, & .sidebar__group-toggle svg': { opacity: 0 },
        },
        '& .sidebar__group + .sidebar__group > .sidebar__group-title::before': {
          content: '""', position: 'absolute', insetBlockStart: 'calc(50% - 0.5px)',
          insetInlineEnd: 'var(--neo-space-xs-rem)', insetInlineStart: 0, blockSize: '1px',
            backgroundColor: 'var(--border--base--secondary)',
          opacity: 0, pointerEvents: 'none', transition: 'opacity 350ms ease-out',
        },
        '&.sidebar--rail .sidebar__group + .sidebar__group > .sidebar__group-title::before': { opacity: 1 },
        '& .sidebar__item, & .sidebar__sub-item': {
          ...theme.typography.bodyMdRegular,
          display: 'flex', alignItems: 'center', gap: 'var(--neo-space-md-rem)', inlineSize: '100%',
          paddingBlock: 'var(--neo-space-sm-rem)', paddingInline: 'var(--neo-space-md-rem)',
          border: 0, textAlign: 'start', textDecoration: 'none', whiteSpace: 'nowrap', cursor: 'pointer', font: 'inherit',
          color: 'var(--text--base--secondary)',
          '& > span': { flex: '1 1 auto', minInlineSize: 0, overflow: 'hidden', textOverflow: 'ellipsis' },
          '&:focus-visible': focusRingInsetSobreTrazo,
        },
        '& .sidebar__item': {
          borderRadius: 'var(--neo-radius-sm)', backgroundColor: 'var(--fill--primary--inverse--default)',
          '@media (hover: hover)': {
            '&:hover': { backgroundColor: 'var(--fill--primary--inverse--hover)' },
            '&[aria-expanded="true"]:hover': {
              color: 'var(--text--base--secondary)',
              '& .sidebar__item-icon': { color: 'var(--icon--base--secondary)' },
            },
          },
          '&[aria-current="page"]': {
            backgroundColor: 'var(--fill--primary--inverse--active)', color: 'var(--text--base--default)',
            fontWeight: 'var(--neo-type-body-md-medium-weight)',
            '& .sidebar__item-icon': { color: 'var(--icon--base--default)' },
          },
          '&[aria-expanded="true"]': { color: 'var(--text--base--default)' },
          '&[aria-expanded="true"] .sidebar__item-icon': { color: 'var(--icon--base--default)' },
          '&[aria-expanded="true"] .sidebar__item-arrow': { transform: 'rotate(180deg)' },
          '& > span': { transition: 'opacity 350ms ease-out' },
        },
        '& .sidebar__item-icon': {
          flex: '0 0 auto', inlineSize: 'var(--neo-icon-size-sm-rem)', blockSize: 'var(--neo-icon-size-sm-rem)',
          color: 'var(--icon--base--secondary)',
        },
        '& .sidebar__item-arrow': {
          flex: '0 0 auto', inlineSize: 'var(--neo-icon-size-xs-rem)', blockSize: 'var(--neo-icon-size-xs-rem)',
          color: 'var(--icon--base--default)', transition: 'opacity 350ms ease-out',
        },
        '&.sidebar .sidebar__sub-items': { display: 'flex', flexDirection: 'column', paddingInlineStart: 'var(--neo-space-xl-rem)' },
        '& .sidebar__sub-item': {
          borderRadius: 0, backgroundColor: 'var(--fill--base--default)',
          borderInlineStart: 'var(--neo-stroke-xs) solid var(--border--base--default)',
          '@media (hover: hover)': { '&:hover': { borderInlineStartColor: 'var(--border--base--focus)', color: 'var(--text--base--default)' } },
          '&[aria-current="page"]': {
            borderInlineStartColor: 'var(--border--base--focus)', color: 'var(--text--base--default)',
            fontWeight: 'var(--neo-type-body-md-medium-weight)',
          },
        },
        '& .sidebar__item[aria-disabled="true"], & .sidebar__item:disabled, & .sidebar__sub-item[aria-disabled="true"], & .sidebar__sub-item:disabled': {
          backgroundColor: 'var(--fill--base--disabled)', color: 'var(--text--base--disabled)', cursor: 'not-allowed',
          '& .sidebar__item-icon': { color: 'var(--icon--base--disabled)' },
        },
        '&.sidebar--rail .sidebar__item': {
          blockSize: '36px', overflow: 'hidden',
          '& > span': { textOverflow: 'clip', opacity: 0 },
          '& .sidebar__item-arrow': { opacity: 0 },
        },
        '& .sidebar__footer': { display: 'flex', flexDirection: 'column', gap: 'var(--neo-space-sm-rem)' },
        '& .sidebar__profile': {
          display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: 'var(--neo-space-sm-rem)',
          inlineSize: '100%', blockSize: '60px', padding: 'var(--neo-space-md-rem) calc(var(--neo-space-md-rem) - var(--neo-stroke-xs))', cursor: 'pointer', textAlign: 'start',
          borderRadius: 'var(--neo-radius-sm)', border: 'var(--neo-stroke-xs) solid var(--border--base--secondary)',
          backgroundColor: 'var(--fill--base--default)', color: 'var(--text--base--default)', font: 'inherit',
          transition: 'padding-inline 350ms ease-out, border-width 350ms ease-out',
          '& > span:nth-of-type(2)': { display: 'flex', flexDirection: 'column', flex: '1 1 auto', minInlineSize: 0, maxInlineSize: '100%', overflow: 'hidden' },
          '& > svg': { flex: '0 0 auto', inlineSize: 'var(--neo-icon-size-xs-rem)', blockSize: 'var(--neo-icon-size-xs-rem)', maxInlineSize: '100%', color: 'var(--icon--base--secondary)' },
          '& > span:nth-of-type(2), & > svg': { transition: 'max-inline-size 350ms ease-out, margin-inline-start 350ms ease-out, opacity 350ms ease-out' },
          '@media (hover: hover)': { '&:hover': { backgroundColor: 'var(--fill--primary--inverse--hover)' } },
          '&[aria-expanded="true"]': { backgroundColor: 'var(--fill--primary--inverse--hover)' },
          '&:focus-visible': focusRingInsetSobreTrazo,
        },
        '&.sidebar--rail .sidebar__profile': {
          justifyContent: 'center', paddingInline: 0, borderWidth: 0,
          '& > span:nth-of-type(2), & > svg': { maxInlineSize: 0, marginInlineStart: 'calc(-1 * var(--neo-space-sm-rem))', opacity: 0 },
        },
        '& .sidebar__avatar': {
          ...theme.typography.captionSmMedium,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 auto',
          inlineSize: 'var(--neo-space-2xl-rem)', blockSize: 'var(--neo-space-2xl-rem)', borderRadius: 'var(--neo-radius-pill)',
          backgroundColor: 'var(--fill--deco--1--solid)', color: 'var(--text--base--contrast)',
        },
        '& .sidebar__name, & .sidebar__role': { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
        '& .sidebar__name': { ...theme.typography.bodyMdRegular, color: 'var(--text--base--default)' },
        '& .sidebar__role': { ...theme.typography.captionSmRegular, color: 'var(--text--base--secondary)' },
        '@media (prefers-reduced-motion: reduce)': {
          '& .sidebar__header, & .sidebar__navigation, & .sidebar__group-title > span, & .sidebar__group-toggle svg, & .sidebar__group + .sidebar__group > .sidebar__group-title::before, & .sidebar__item > span, & .sidebar__item-arrow, & .sidebar__profile, & .sidebar__profile > span:nth-of-type(2), & .sidebar__profile > svg': { transition: 'none' },
        },
      }),
    },
  },

  MuiCheckbox: {
    defaultProps: { disableRipple: true, checkedIcon: _h(CheckboxCheckedIcon), indeterminateIcon: _h(CheckboxIndeterminateIcon) },
    styleOverrides: {
      root: {
        padding: 'var(--neo-space-sm-rem)',
        minHeight: '44px',
        '& .MuiSvgIcon-root': {
          width: 'var(--neo-icon-size-md-rem)', height: 'var(--neo-icon-size-md-rem)', borderRadius: 'var(--neo-radius-xs)',
          border: 'var(--neo-stroke-xs) solid var(--border--base--default)', backgroundColor: 'var(--fill--base--default)', color: 'transparent', boxSizing: 'border-box',
        },
        '@media (hover: hover)': { '&:hover .MuiSvgIcon-root': { borderColor: 'var(--border--base--focus)' } },
        '&.Mui-checked .MuiSvgIcon-root, &.MuiCheckbox-indeterminate .MuiSvgIcon-root': {   backgroundColor: 'var(--icon--base--default)', borderColor: 'var(--icon--base--default)', color: 'var(--text--base--contrast)' },
        '&.Mui-focusVisible .MuiSvgIcon-root': focusRing,
        '&:has(> input:disabled)': { color: 'var(--text--base--disabled)' },
        '&.Mui-disabled .MuiSvgIcon-root, &:has(> input:disabled) .MuiSvgIcon-root': { backgroundColor: 'var(--fill--base--disabled)', borderColor: 'var(--border--base--disabled)' },
        '&.Mui-disabled.Mui-checked .MuiSvgIcon-root, &.Mui-disabled.MuiCheckbox-indeterminate .MuiSvgIcon-root, &:has(> input:disabled).Mui-checked .MuiSvgIcon-root, &:has(> input:disabled).MuiCheckbox-indeterminate .MuiSvgIcon-root': {   backgroundColor: 'var(--icon--base--disabled)', borderColor: 'var(--icon--base--disabled)', color: 'var(--text--base--contrast)' },
      },
    },
  },

  MuiRadio: {
    defaultProps: { disableRipple: true },
    styleOverrides: {
      root: {
        position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: 'var(--neo-space-sm-rem)',
        minHeight: '44px',
        '& svg': { display: 'none' },
        '&::before': { content: '""', boxSizing: 'border-box', width: 'var(--neo-icon-size-md-rem)', height: 'var(--neo-icon-size-md-rem)', borderRadius: 'var(--neo-radius-pill)', border: 'var(--neo-stroke-xs) solid var(--border--base--default)', backgroundColor: 'var(--fill--base--default)' },
        '&::after': { content: '""', position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 'var(--neo-radio-dot)', height: 'var(--neo-radio-dot)', borderRadius: 'var(--neo-radius-pill)', backgroundColor: 'var(--fill--base--default)', opacity: 0 },
        '@media (hover: hover)': { '&:hover::before': { borderColor: 'var(--border--base--focus)' } },
        '&.Mui-checked::before': {   backgroundColor: 'var(--icon--base--default)', borderColor: 'var(--icon--base--default)' },
        '&.Mui-checked::after': { opacity: 1 },
        '&.Mui-focusVisible::before': focusRing,
        '&:has(> input:disabled)': { color: 'var(--text--base--disabled)' },
        '&.Mui-disabled::before, &:has(> input:disabled)::before': { backgroundColor: 'var(--fill--base--disabled)', borderColor: 'var(--border--base--disabled)' },
        '&.Mui-disabled.Mui-checked::before, &:has(> input:disabled).Mui-checked::before': {   backgroundColor: 'var(--icon--base--disabled)', borderColor: 'var(--icon--base--disabled)' },
      },
    },
  },

  MuiSwitch: {
    defaultProps: { disableRipple: true },
    styleOverrides: {
      root: {
        width: 'var(--neo-switch-width-rem)', height: 'var(--neo-switch-height-rem)', padding: 0,
        display: 'inline-flex', alignItems: 'center',
        overflow: 'visible',
        '.neo-toggle-field &': { marginLeft: 'var(--neo-space-lg-rem)' },
      },
      switchBase: {
        padding: 'var(--neo-space-xs-rem)', top: '50%', transform: 'translateY(-50%)',
        '&.Mui-checked': { transform: 'translateX(var(--neo-switch-thumb-travel-rem)) translateY(-50%)' },
        '&.Mui-checked + .MuiSwitch-track': { backgroundColor: 'var(--fill--semantic--success--solid)', opacity: 1 },
        '&.Mui-disabled + .MuiSwitch-track, &:has(> input:disabled) + .MuiSwitch-track': { backgroundColor: 'var(--fill--base--disabled)', opacity: 1, border: 'var(--neo-stroke-xs) solid var(--border--base--disabled)' },
        '&.Mui-disabled .MuiSwitch-thumb, &:has(> input:disabled) .MuiSwitch-thumb': { backgroundColor: 'var(--fill--base--medium)' },
        '&.Mui-focusVisible + .MuiSwitch-track': focusRing,
        '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
      },
      thumb: { width: 'var(--neo-icon-size-xs-rem)', height: 'var(--neo-icon-size-xs-rem)', borderRadius: 'var(--neo-radius-pill)', backgroundColor: 'var(--fill--base--default)', boxShadow: 'none' },
      track: { width: 'var(--neo-switch-width-rem)', height: 'var(--neo-switch-track-height-rem)', borderRadius: 'var(--neo-radius-pill)', backgroundColor: 'var(--fill--base--strong)', opacity: 1, '@media (prefers-reduced-motion: reduce)': { transition: 'none' } },
    },
  },

  MuiFormControlLabel: {
    styleOverrides: {
      root: {
        marginLeft: 0, marginRight: 0, gap: 0,
        '&.neo-label-hidden .MuiFormControlLabel-label': { border: 0, clip: 'rect(0 0 0 0)', height: '1px', margin: '-1px', overflow: 'hidden', padding: 0, position: 'absolute', whiteSpace: 'nowrap', width: '1px' },
        '& .MuiFormControlLabel-asterisk': { display: 'none' },
        '&:has(input:disabled)': { cursor: 'default', '& .MuiFormControlLabel-label': { color: 'var(--text--base--disabled)' } },
      },
      label: { margin: 0 },
    },
  },

  MuiFormGroup: {
    styleOverrides: {
      root: { gap: 'var(--neo-space-xs-rem)' },
    },
  },


  MuiChip: {
    defaultProps: { deleteIcon: _h(ChipCloseIcon) },
    styleOverrides: {
      root: ({ theme }) => {
        const label = { '& .MuiChip-label': { padding: 0 } };
        const icons = (c) => ({
          '& .MuiChip-icon, & .MuiChip-deleteIcon': {
            color: `var(--icon--base--${c})`, fill: `var(--icon--base--${c})`,
            margin: 0, width: 'var(--neo-icon-size-xs-rem)', height: 'var(--neo-icon-size-xs-rem)',
          },
        });
        const interactive = {
          ...label,
          ...theme.typography.bodyMdMedium, height: '32px', boxSizing: 'border-box', borderRadius: 'var(--neo-radius-pill)', gap: 'var(--neo-space-xs-rem)',
          paddingInline: 'var(--neo-space-md-rem)', paddingBlock: 'var(--neo-space-sm-rem)',
          backgroundColor: 'var(--fill--base--default)', border: 'var(--neo-stroke-xs) solid var(--border--base--default)', color: 'var(--text--base--default)',
          ...icons('default'),
          '&.Mui-focusVisible': { backgroundColor: 'var(--fill--base--default)' },
          '&:has(input[type="radio"])': {
            cursor: 'pointer', position: 'relative',
            '& input[type="radio"]': { border: 0, clip: 'rect(0 0 0 0)', height: '1px', margin: '-1px', overflow: 'hidden', padding: 0, position: 'absolute', whiteSpace: 'nowrap', width: '1px' },
          },
        };
        const interactiveStates = {
          '&.Mui-focusVisible': focusRing,
          '&:has(input:focus-visible)': focusRing,
          '&.Mui-disabled': { opacity: 1, backgroundColor: 'var(--fill--base--disabled)', borderColor: 'var(--border--base--disabled)', color: 'var(--text--base--disabled)', ...icons('disabled') },
        };
        const lavado = {
          backgroundColor: 'var(--fill--primary--hover)',   borderColor: 'var(--fill--primary--hover)',
          color: 'var(--text--base--contrast)', ...icons('contrast'),
        };
        const hoverWash = { '@media (hover: hover)': { '&.MuiChip-clickable:hover': lavado }, '@media (hover: none)': { '&.MuiChip-clickable:hover': { backgroundColor: 'var(--fill--base--default)' } } };
        const radioHover = { '&:has(input[type="radio"]):not(.Mui-disabled):not([data-selected="true"])': { '@media (hover: hover)': { '&:hover': lavado } } };
        const selected = { backgroundColor: 'var(--fill--primary--active)',   borderColor: 'var(--fill--primary--active)', color: 'var(--text--base--contrast)', ...icons('contrast'), '&:hover': { backgroundColor: 'var(--fill--primary--active)', borderColor: 'var(--fill--primary--active)' } };
        const statusColor = (c) => ({ border: `var(--neo-stroke-xs) solid var(--border--semantic--${c === 'error' ? 'error-soft' : c})`, backgroundColor: `var(--fill--semantic--${c}--soft)`, color: `var(--text--semantic--${c})` });
        return {
          variants: [
            { props: { variant: 'filled' }, style: interactive },
            { props: { variant: 'outlined' }, style: interactive },
            { props: { variant: 'filled', clickable: true }, style: hoverWash },
            { props: { variant: 'outlined', clickable: true }, style: hoverWash },
            { props: { variant: 'filled' }, style: radioHover },
            { props: { variant: 'outlined' }, style: radioHover },
            { props: { variant: 'filled' }, style: { '&[data-selected="true"]': selected } },
            { props: { variant: 'outlined' }, style: { '&[data-selected="true"]': selected } },
            { props: { variant: 'filled' }, style: interactiveStates },
            { props: { variant: 'outlined' }, style: interactiveStates },
            { props: { variant: 'tag' }, style: {
              ...theme.typography.bodyMdMedium, height: 'auto', borderRadius: 'var(--neo-radius-xs)',
              paddingInline: 'var(--neo-space-sm-rem)', paddingBlock: 'var(--neo-space-xs-rem)', gap: 'var(--neo-space-xs-rem)',
              ...label,
              '& .MuiChip-label': { padding: 0, display: 'flex', alignItems: 'center', gap: 'var(--neo-space-xs-rem)' },
              backgroundColor: 'var(--fill--base--light)', border: 'var(--neo-stroke-xs) solid var(--border--base--default)', color: 'var(--text--base--secondary)',
              '& .MuiChip-icon, & .MuiChip-label .icon': { margin: 0, width: 'var(--neo-icon-size-sm-rem)', height: 'var(--neo-icon-size-sm-rem)', flexShrink: 0 },
              ...withIcon('--text--base--secondary'),
              '&[data-tone="solid"]': {
                backgroundColor: 'var(--fill--base--inverse)', borderColor: 'var(--fill--base--inverse)',
                ...withIcon('--text--base--contrast'),
              },
            } },
            { props: { variant: 'status' }, style: {
              ...theme.typography.bodyMdMedium, height: 'auto', borderRadius: 'var(--neo-radius-pill)', justifyContent: 'flex-start',
              paddingInline: 'var(--neo-space-md-rem)', paddingBlock: 'var(--neo-space-xs-rem)', border: 'var(--neo-stroke-xs) solid var(--border--base--default)',
              backgroundColor: 'var(--fill--base--light)', color: 'var(--text--base--default)', ...label,
            } },
            { props: { variant: 'status', color: 'success' }, style: statusColor('success') },
            { props: { variant: 'status', color: 'error' }, style: statusColor('error') },
            { props: { variant: 'status', color: 'info' }, style: statusColor('info') },
            { props: { variant: 'status', color: 'warning' }, style: statusColor('warning') },
          ],
        };
      },
    },
  },

  MuiBadge: {
    styleOverrides: {
      root: { justifyContent: 'center', alignItems: 'center' },
      badge: ({ theme }) => ({
        ...theme.typography.captionSmMedium, backgroundColor: 'var(--fill--semantic--error--solid)', color: 'var(--text--base--contrast)',
        minWidth: 'var(--neo-icon-size-sm-rem)', height: 'var(--neo-icon-size-sm-rem)', borderRadius: 'var(--neo-radius-pill)', paddingInline: 'var(--neo-space-xs-rem)',
        top: 'var(--neo-space-xs-rem)', right: 'var(--neo-space-xs-rem)', transform: 'none',
        '&.MuiBadge-invisible': { transform: 'scale(0)' },
      }),
      dot: { minWidth: 'var(--neo-space-sm-rem)', width: 'var(--neo-space-sm-rem)', height: 'var(--neo-space-sm-rem)', padding: 0, borderRadius: 'var(--neo-radius-pill)', backgroundColor: 'var(--fill--semantic--error--solid)' },
    },
  },

  MuiLink: {
    defaultProps: { underline: 'always', color: 'inherit' },
    styleOverrides: {
      root: {
        display: 'inline-flex', alignItems: 'center', gap: 'var(--neo-space-xs-rem)', cursor: 'pointer', position: 'relative',
        borderRadius: 'var(--neo-radius-xs)', textDecoration: 'none', color: 'inherit',
        '&::after': { content: '""', position: 'absolute', bottom: 0, left: 0, right: 0, height: 'var(--neo-stroke-xs)', background: 'currentColor' },
        '&:focus-visible, &.Mui-focusVisible': { ...focusRing, ...focusRingInverse },
        'a&:not([href]), &[aria-disabled="true"]': { color: 'var(--text--base--disabled)', pointerEvents: 'none', cursor: 'not-allowed' },
      },
    },
  },

  MuiBreadcrumbs: {
    styleOverrides: {
      root: {
        color: 'var(--text--base--secondary)',
        fontSize: 'var(--neo-type-body-md-regular-size-rem)', fontWeight: 'var(--neo-type-body-md-regular-weight)', lineHeight: 'var(--neo-type-body-md-regular-line-height-rem)',
        '& .NeoBreadcrumbs-level': { color: 'var(--text--base--secondary)' },
        '& .NeoBreadcrumbs-current': { color: 'var(--text--base--default)', fontWeight: 'var(--neo-type-body-md-medium-weight)' },
        '& .MuiBreadcrumbs-ol > li:not(.MuiBreadcrumbs-li):not(.MuiBreadcrumbs-separator) > .MuiButtonBase-root': {
          width: 24, height: 24, margin: 0, padding: 'var(--neo-space-xs-rem)', borderRadius: 'var(--neo-radius-xs)',
          backgroundColor: 'var(--fill--base--transparent)', color: 'var(--icon--base--default)',
          '&:focus, &:active': { backgroundColor: 'var(--fill--base--transparent)', boxShadow: 'none' },
          '@media (hover: hover)': { '&:hover': { backgroundColor: 'var(--fill--base--medium)' } },
          '&:focus-visible, &.Mui-focusVisible': focusRing,
          '& svg': { width: 'var(--neo-icon-size-xs-rem)', height: 'var(--neo-icon-size-xs-rem)' },
        },
        '&[data-surface="inverse"]': {
          color: 'var(--text--base--contrast)',
          '& .NeoBreadcrumbs-level, & .NeoBreadcrumbs-current': { color: 'var(--text--base--contrast)' },
          '& .MuiBreadcrumbs-separator svg': { color: 'var(--icon--base--contrast)' },
          '& .MuiLink-root:focus-visible, & .MuiLink-root.Mui-focusVisible': focusRingInverse['&[data-surface="inverse"]'],
          '& .MuiBreadcrumbs-ol > li:not(.MuiBreadcrumbs-li):not(.MuiBreadcrumbs-separator) > .MuiButtonBase-root': {
            backgroundColor: 'var(--fill--tertiary--inverse--default)', color: 'var(--icon--base--contrast)',
            '&:focus, &:active': { backgroundColor: 'var(--fill--tertiary--inverse--default)' },
            '@media (hover: hover)': { '&:hover': { backgroundColor: 'var(--fill--tertiary--inverse--hover)' } },
            '&:focus-visible, &.Mui-focusVisible': focusRingInverse['&[data-surface="inverse"]'],
          },
        },
      },
      ol: { gap: 'var(--neo-space-xs-rem)' },
      li: { display: 'inline-flex', alignItems: 'center', minHeight: 24 },
      separator: { margin: 0, '& svg': { width: 'var(--neo-icon-size-sm-rem)', height: 'var(--neo-icon-size-sm-rem)', color: 'var(--icon--base--default)' } },
    },
  },

  MuiPagination: {
    styleOverrides: {
      root: { display: 'flex', justifyContent: 'center', alignItems: 'center' },
      ul: { gap: 'var(--neo-space-xs-rem)' },
    },
  },
  MuiPaginationItem: {
    styleOverrides: {
      root: ({ theme }) => ({
        ...theme.typography.bodyMdMedium,
        height: 'var(--neo-icon-size-lg-rem)', minWidth: 'var(--neo-icon-size-lg-rem)', margin: 0, boxSizing: 'border-box',
        padding: '0 var(--neo-space-sm-rem)', borderRadius: 'var(--neo-radius-pill)',
        backgroundColor: 'var(--fill--tertiary--default)', color: 'var(--text--base--default)',
        '&:hover': { backgroundColor: 'var(--fill--tertiary--hover)', '@media (hover: none)': { backgroundColor: 'var(--fill--tertiary--default)' } },
        '&:active': { backgroundColor: 'var(--fill--tertiary--active)' },
        '&:focus-visible, &.Mui-focusVisible': { ...focusRing, backgroundColor: 'var(--fill--tertiary--default)' },
        '&.Mui-disabled, &:disabled': { opacity: 1, backgroundColor: 'var(--fill--tertiary--default)', color: 'var(--text--base--disabled)' },
        '&.Mui-selected': {
          ...theme.typography.bodyMdBold,
          backgroundColor: 'var(--fill--primary--active)', color: 'var(--text--base--contrast)',
          '&:hover, &:active, &.Mui-focusVisible': { backgroundColor: 'var(--fill--primary--active)' },
          '&.Mui-disabled, &:disabled': { backgroundColor: 'var(--fill--base--disabled)', color: 'var(--text--base--disabled)' },
        },
      }),
      ellipsis: {
        height: 'var(--neo-icon-size-lg-rem)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text--base--secondary)',
        '&.Mui-disabled, fieldset:disabled &': { opacity: 1, color: 'var(--text--base--disabled)' },
      },
      previousNext: {
        width: 'var(--neo-icon-size-lg-rem)', padding: 0, color: 'var(--icon--base--default)',
        '&.Mui-disabled, &:disabled': { color: 'var(--icon--base--disabled)' },
        '& .icon, & svg': { width: 'var(--neo-icon-size-xs-rem)', height: 'var(--neo-icon-size-xs-rem)', fill: 'currentColor', color: 'inherit' },
      },
    },
  },

  MuiDivider: {
    styleOverrides: {
      root: { height: 'var(--neo-stroke-xs)', margin: 0, border: 'none',   backgroundColor: 'var(--border--base--secondary)' },
    },
  },

  MuiTooltip: {
    defaultProps: {
      arrow: true,
      slotProps: { popper: { modifiers: [{ name: 'offset', options: { offset: [0, 0] } }] } },
    },
    styleOverrides: {
      tooltip: ({ theme }) => ({
        ...theme.typography.bodyMdRegular, backgroundColor: 'var(--fill--semantic--info--solid)', color: 'var(--text--base--contrast)',
        paddingInline: 'var(--neo-space-sm-rem)', paddingBlock: 'var(--neo-space-xs-rem)', borderRadius: 'var(--neo-radius-xs)', maxWidth: '40ch',
        '.MuiTooltip-popper[data-popper-placement*="top"] &':    { marginBottom: 'var(--neo-space-sm-rem)' },
        '.MuiTooltip-popper[data-popper-placement*="bottom"] &': { marginTop:    'var(--neo-space-sm-rem)' },
        '.MuiTooltip-popper[data-popper-placement*="left"] &':   { marginRight:  'var(--neo-space-sm-rem)' },
        '.MuiTooltip-popper[data-popper-placement*="right"] &':  { marginLeft:   'var(--neo-space-sm-rem)' },
        '.MuiTooltip-popper[data-popper-placement*="top"] &.MuiTooltip-tooltipArrow':    { marginBottom: 'calc(var(--neo-space-sm-rem) + 6px)' },
        '.MuiTooltip-popper[data-popper-placement*="bottom"] &.MuiTooltip-tooltipArrow': { marginTop:    'calc(var(--neo-space-sm-rem) + 6px)' },
        '.MuiTooltip-popper[data-popper-placement*="left"] &.MuiTooltip-tooltipArrow':   { marginRight:  'calc(var(--neo-space-sm-rem) + 6px)' },
        '.MuiTooltip-popper[data-popper-placement*="right"] &.MuiTooltip-tooltipArrow':  { marginLeft:   'calc(var(--neo-space-sm-rem) + 6px)' },
        '@media (prefers-reduced-motion: reduce)': { transition: 'none !important' },
      }),
      arrow: {
          color: 'var(--fill--semantic--info--solid)',
        '[data-popper-placement*="top"] &, [data-popper-placement*="bottom"] &': { width: '12px', height: '6px' },
        '&::before': { transform: 'none', width: '100%', height: '100%', margin: 0 },
        '[data-popper-placement*="top"] &::before':    { clipPath: 'polygon(50% 100%, 0 0, 100% 0)' },
        '[data-popper-placement*="bottom"] &::before': { clipPath: 'polygon(50% 0, 0 100%, 100% 100%)' },
        '[data-popper-placement*="left"] &::before':   { clipPath: 'polygon(100% 50%, 0 0, 0 100%)' },
        '[data-popper-placement*="right"] &::before':  { clipPath: 'polygon(0 50%, 100% 0, 100% 100%)' },
      },
      popper: {
        '&[data-popper-placement*="left"] .MuiTooltip-arrow, &[data-popper-placement*="right"] .MuiTooltip-arrow': {
          width: '6px', height: '12px',
        },
        '&[data-popper-placement*="top"] .MuiTooltip-arrow':    { marginBottom: '-6px' },
        '&[data-popper-placement*="bottom"] .MuiTooltip-arrow': { marginTop: '-6px' },
        '&[data-popper-placement*="left"] .MuiTooltip-arrow':   { marginRight: '-6px' },
        '&[data-popper-placement*="right"] .MuiTooltip-arrow':  { marginLeft: '-6px' },
      },
    },
  },

  MuiSnackbar: {
    defaultProps: {
      autoHideDuration: 5000,
      TransitionComponent: SnackbarTransition,
      transitionDuration: { enter: 250, exit: 200 },
      anchorOrigin: { vertical: 'bottom', horizontal: 'right' },
    },
    styleOverrides: {
      root: ({ theme }) => ({
        [theme.breakpoints.up('sm')]: { right: 'var(--neo-space-2xl-rem)', bottom: 'var(--neo-space-2xl-rem)' },
        [theme.breakpoints.down('sm')]: { left: 'var(--neo-space-lg-rem)', right: 'var(--neo-space-lg-rem)', bottom: 'var(--neo-space-2xl-rem)' },
      }),
    },
  },
  MuiSnackbarContent: {
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundColor: 'var(--fill--base--inverse)',
        color: 'var(--text--base--contrast)',
        borderRadius: 'var(--neo-radius-lg)',
        paddingBlock: 'var(--neo-space-md-rem)',
        paddingInline: 'var(--neo-space-lg-rem)',
        gap: 'var(--neo-space-sm-rem)',
        flexWrap: 'nowrap',
        boxShadow: 'none',
        [theme.breakpoints.up('sm')]: { minWidth: 0 },
        [theme.breakpoints.down('sm')]: {
          display: 'grid',
          gridTemplateColumns: '1fr auto',
          gridTemplateRows: 'minmax(var(--neo-icon-size-lg-rem), auto)',
        },
      }),
      message: ({ theme }) => ({
        padding: 0,
        flex: '0 1 auto',
        minWidth: 0,
        minHeight: 'var(--neo-icon-size-lg-rem)',
        display: 'flex',
        alignItems: 'center',
        fontSize: 'var(--neo-type-body-lg-bold-size-rem)',
        fontWeight: 'var(--neo-type-body-lg-bold-weight)',
        lineHeight: 'var(--neo-type-body-lg-bold-line-height-rem)',
        '& .NeoSnackbar-message': { display: 'flex', alignItems: 'center', gap: 'var(--neo-space-sm-rem)' },
        '& .NeoSnackbar-icon': { display: 'inline-flex', flexShrink: 0, width: 'var(--neo-icon-size-md-rem)', height: 'var(--neo-icon-size-md-rem)' },
        [theme.breakpoints.down('sm')]: {
          gridColumn: 1,
          gridRow: 1,
          alignSelf: 'start',
          alignItems: 'flex-start',
          minHeight: 0,
          paddingTop: 'var(--neo-space-xs-rem)',
          '& .NeoSnackbar-message': { alignItems: 'flex-start' },
          '& .NeoSnackbar-text': { flex: 1, display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: 2, overflow: 'hidden' },
        },
        '& .NeoSnackbar-text': { minWidth: 0 },
      }),
      action: ({ theme }) => ({
        paddingLeft: 0,
        marginLeft: 0,
        marginRight: 0,
        gap: 'var(--neo-space-sm-rem)',
        color: 'var(--text--base--contrast)',
        '& > .NeoSnackbar-action': { display: 'inline-flex', alignItems: 'center', paddingLeft: 'var(--neo-space-sm-rem)' },
        [theme.breakpoints.down('sm')]: {
          display: 'contents',
          '& > .NeoSnackbar-action': { gridColumn: '1 / -1', gridRow: 2, justifySelf: 'end' },
          '& > .NeoSnackbar-close': { gridColumn: 2, gridRow: 1, alignSelf: 'start' },
        },
      }),
    },
  },

  MuiCircularProgress: {
    defaultProps: { size: 'var(--neo-icon-size-md-rem)', disableShrink: true },
    styleOverrides: {
      root: {
        flexShrink: 0,
        ...aroSpinner,
        '@media (prefers-reduced-motion: reduce)': { animation: 'none', '& .MuiCircularProgress-circle': { animation: 'none' } },
        variants: [
          { props: { color: 'primary' }, style: { color: 'var(--icon--base--default)' } },
          { props: { size: 'sm' }, style: { width: 'var(--neo-icon-size-sm-rem)', height: 'var(--neo-icon-size-sm-rem)' } },
          { props: { size: 'md' }, style: { width: 'var(--neo-icon-size-md-rem)', height: 'var(--neo-icon-size-md-rem)' } },
          { props: { size: 'lg' }, style: { width: 'var(--neo-icon-size-lg-rem)', height: 'var(--neo-icon-size-lg-rem)' } },
        ],
      },
    },
  },

  MuiSkeleton: {
    defaultProps: { animation: 'wave' },
    styleOverrides: {
      root: {
        backgroundColor: 'var(--fill--base--medium)',
        '@media (prefers-reduced-motion: reduce)': { animation: 'none', '&::after': { animation: 'none' } },
        variants: [
          { props: { variant: 'text' }, style: { borderRadius: 'var(--neo-radius-xs-rem) / calc(var(--neo-radius-xs-rem) / 0.6)' } },
          { props: { variant: 'circular' }, style: { width: '2.5rem', height: '2.5rem', borderRadius: 'var(--neo-radius-pill-rem)' } },
          { props: { variant: 'rounded' }, style: { height: '3.75rem', borderRadius: 'var(--neo-radius-xs-rem)' } },
          { props: { animation: 'wave' }, style: { '&::after': { background: 'linear-gradient(90deg, var(--fill--base--medium), var(--fill--base--light), var(--fill--base--medium))' } } },
        ],
      },
    },
  },

  MuiTabs: {
    defaultProps: { variant: 'scrollable', scrollButtons: false },
    styleOverrides: {
      root: {
        minHeight: 'auto', position: 'relative', backgroundColor: 'var(--surface--base--default)',
        '&[data-overflow~="end"]': { borderRightColor: 'transparent', borderTopRightRadius: 0 },
        '&[data-overflow~="start"]': { borderLeftColor: 'transparent', borderTopLeftRadius: 0 },
        '&[data-overflow="end"]': { clipPath: 'inset(-100vmax 0 -100vmax -100vmax)' },
        '&[data-overflow="start"]': { clipPath: 'inset(-100vmax -100vmax -100vmax 0)' },
        '&[data-overflow="start end"]': { clipPath: 'inset(-100vmax 0)' },
        alignItems: 'center',
        borderStyle: 'solid', borderWidth: 'var(--neo-stroke-xs)', borderColor: 'var(--border--base--secondary)',
        borderRadius: 'var(--neo-radius-sm) var(--neo-radius-sm) 0 0', boxShadow: 'var(--neo-elevation-md)',
        width: 'fit-content', maxWidth: '100%',
      },
      indicator: { display: 'none' },
    },
  },
  MuiTab: {
    defaultProps: { disableRipple: true },
    styleOverrides: {
      iconWrapper: { marginBottom: 0 },
      root: ({ theme }) => ({
        minHeight: 'auto', textTransform: 'none', gap: 'var(--neo-space-sm-rem)', paddingInline: 'var(--neo-space-lg-rem)', paddingBlock: 'var(--neo-space-md-rem)',
        flexDirection: 'row', alignItems: 'center',
        ...theme.typography.bodyLgMedium, color: 'var(--text--base--secondary)',
        backgroundColor: 'var(--fill--tertiary--default)', position: 'relative',
        '&:first-of-type': { borderTopLeftRadius: 'var(--neo-radius-sm)' },
        '&:last-of-type': { borderTopRightRadius: 'var(--neo-radius-sm)' },
        '&::before': { content: '""', position: 'absolute', top: 0, bottom: 0, right: 0, width: 'var(--neo-stroke-xs)',   backgroundColor: 'var(--border--base--secondary)', zIndex: 1 },
        '&:last-of-type::before': { display: 'none' },
        '&::after': { content: '""', position: 'absolute', bottom: 0, left: 0, right: 0, height: 'var(--neo-stroke-sm)',   backgroundColor: 'var(--border--base--default)' },
        '@media (hover: hover)': { '&:hover': { backgroundColor: 'var(--fill--tertiary--hover)', color: 'var(--text--base--default)' } },
        '&.Mui-selected': { backgroundColor: 'var(--fill--tertiary--active)', color: 'var(--text--base--default)', '&::after': {   backgroundColor: 'var(--border--base--focus)' } },
        '&.Mui-focusVisible': { outline: 'var(--neo-stroke-focus-ring-width) solid var(--focus--ring--default)', outlineOffset: 'calc(-1 * var(--neo-stroke-focus-ring-width))', boxShadow: 'inset 0 0 0 calc(var(--neo-stroke-focus-ring-width) * 2) var(--focus--gap--default)',
          isolation: 'isolate', '&::before, &::after': { zIndex: -1 } },
        '&.Mui-disabled, &:disabled': { color: 'var(--text--base--disabled)', '&::after': {   backgroundColor: 'var(--border--base--secondary)' } },
        '& svg': { color: 'var(--icon--base--secondary)', width: 'var(--neo-icon-size-sm-rem)', height: 'var(--neo-icon-size-sm-rem)', margin: 0, flexShrink: 0 },
        '&.Mui-selected svg': { color: 'var(--icon--base--default)' },
        '&.Mui-disabled svg, &:disabled svg': { color: 'var(--icon--base--disabled)' },
      }),
    },
  },

  MuiFormControl: {
    styleOverrides: {
      root: ({ theme }) => ({
        display: 'flex', flexDirection: 'column', gap: 'var(--neo-space-xs-rem)',
        '& .field__label-row, & .select__label-row, & .combobox__label-row': {
          display: 'block',
          '& label': { display: 'inline' },
          '& > :not(label):not(span)': { display: 'inline-flex', verticalAlign: 'top', marginBlock: 'calc((var(--neo-type-body-lg-medium-line-height-rem) - var(--neo-icon-size-xs-rem)) / 2)', marginLeft: 'var(--neo-space-xs-rem)' },
        },
        '& .field__label-tail, & .select__label-tail, & .combobox__label-tail': {
          whiteSpace: 'nowrap',
          '& > :not(label)': { display: 'inline-flex', verticalAlign: 'top', marginBlock: 'calc((var(--neo-type-body-lg-medium-line-height-rem) - var(--neo-icon-size-xs-rem)) / 2)', marginLeft: 'var(--neo-space-xs-rem)' },
        },
        '& .field__header, & .select__header, & .combobox__header': {
          display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto', columnGap: 'var(--neo-space-sm-rem)', rowGap: 'var(--neo-space-xs-rem)', alignItems: 'end',
          '& > :first-child': { gridColumn: 1, gridRow: 1 },
        },
        '& .field__header--description, & .select__header--description, & .combobox__header--description': { columnGap: 'var(--neo-space-lg-rem)', '& > :first-child': { gridColumn: '1 / -1' } },
        '& .field__description, & .select__description, & .combobox__description': { gridColumn: 1, gridRow: 2, ...theme.typography.bodyMdRegular, color: 'var(--text--base--secondary)' },
        '& .field__mark, & .select__mark, & .combobox__mark': { gridColumn: 2, gridRow: 1, ...theme.typography.captionSmRegular, color: 'var(--text--base--secondary)' },
        '& .field__header--description > .field__mark, & .select__header--description > .select__mark, & .combobox__header--description > .combobox__mark': { gridRow: 2 },
        '&:has(.Mui-disabled) .field__description, &:has(.Mui-disabled) .field__mark, &:has(.Mui-disabled) .select__description, &:has(.Mui-disabled) .select__mark, &:has(.Mui-disabled) .combobox__description, &:has(.Mui-disabled) .combobox__mark, fieldset:disabled & .field__description, fieldset:disabled & .field__mark, fieldset:disabled & .combobox__description, fieldset:disabled & .combobox__mark': { color: 'var(--text--base--disabled)' },
        '& .field__footer': { display: 'flex', alignItems: 'flex-start', justifyContent: 'flex-start', gap: 'var(--neo-space-sm-rem)' },
        '& .field__footer .MuiFormHelperText-root': { margin: 0, flex: 1 },
        '& .field__footer .field__counter': { marginLeft: 'auto' },
        '& .field__counter': {
          flexShrink: 0, ...theme.typography.bodyMdRegular, color: 'var(--text--base--secondary)',
        },
        '& .field__icon--tooltip, & .select__icon--tooltip, & .combobox__icon--tooltip': {
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          width: 'var(--neo-icon-size-xs-rem)', height: 'var(--neo-icon-size-xs-rem)',
          padding: 0, border: 'none', background: 'none', cursor: 'pointer',
          color: 'var(--icon--base--secondary)',
          position: 'relative',
          '&::after': {
            content: '""', position: 'absolute',
            inset: 'calc((var(--neo-icon-size-md-rem) - var(--neo-icon-size-xs-rem)) / -2)',
          },
        },
        '& .field__icon--tooltip .icon, & .select__icon--tooltip .icon, & .combobox__icon--tooltip .icon': { width: 'var(--neo-icon-size-xs-rem)', height: 'var(--neo-icon-size-xs-rem)' },
        '&:has(.Mui-disabled) .field__counter, fieldset:disabled & .field__counter': { color: 'var(--text--base--disabled)' },
        '& .NeoSelect-placeholder': { color: 'var(--text--base--secondary)' },
        '&:has(.Mui-disabled) .NeoSelect-placeholder': { color: 'var(--text--base--disabled)' },
        '&:has(.MuiInputBase-readOnly) .NeoSelect-placeholder': { color: 'var(--text--base--default)' },
      }),
    },
  },
  MuiFormLabel: {
    styleOverrides: {
      root: ({ theme }) => ({
        ...theme.typography.bodyLgMedium, color: 'var(--text--base--default)',
        '&.Mui-focused': { color: 'var(--text--base--default)' },
        '&&.Mui-error': { color: 'var(--text--semantic--error)' },
        '&.Mui-disabled, fieldset:disabled .MuiFormControl-root:not(:has(.MuiSelect-select)) &': { color: 'var(--text--base--disabled)' },
        '& .MuiFormLabel-asterisk': { display: 'none' },
      }),
    },
  },
  MuiOutlinedInput: {
    styleOverrides: {
      root: {
        minHeight: 'var(--neo-input-height)',
        borderRadius: 'var(--neo-radius-sm)', backgroundColor: 'var(--fill--base--default)',
        gap: 'var(--neo-space-sm-rem)',
        isolation: 'isolate',
        '& .MuiInputBase-input:not([aria-hidden="true"]), & .MuiInputAdornment-root': { position: 'relative', zIndex: 1 },
        '& .MuiInputBase-input:-webkit-autofill': { zIndex: 'auto' },
        '& .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--border--base--default)', borderWidth: 'var(--neo-stroke-xs)' },
        '@media (hover: hover)': { '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--border--base--focus)' } },
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--border--base--focus)', borderWidth: 'var(--neo-stroke-sm)' },
        '&.Mui-focused:has(.MuiSelect-select[aria-expanded="false"]) .MuiOutlinedInput-notchedOutline': {
          borderColor: 'var(--border--base--default)', borderWidth: 'var(--neo-stroke-xs)',
        },
        '&.field--focus': focusRingField,
        '&:has(.MuiSelect-select:focus-visible)': focusRingField,
        '&&.field--focus:not(.Mui-error), &&:has(.MuiSelect-select:focus-visible):not(.Mui-error)': focusRingFieldBorde,
        '&:has(.NeoInputFile-value[data-drag]) .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--border--base--focus)' },
        '&.Mui-error .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--border--semantic--error-solid)', borderWidth: 'var(--neo-stroke-sm)' },
        '&.Mui-disabled, fieldset:disabled &:not(:has(.MuiSelect-select))': {
          backgroundColor: 'var(--fill--base--disabled)',
          '& .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--border--base--disabled)' },
          '& .icon': { color: 'var(--icon--base--disabled)' },
          '& .field__prefix, & .field__suffix': { color: 'var(--text--base--disabled)' },
        },
        'fieldset:disabled &:not(:has(.MuiSelect-select))': { color: 'var(--text--base--disabled)', cursor: 'default' },
        '&.MuiInputBase-readOnly': {
          backgroundColor: 'var(--fill--base--medium)',
          borderColor: 'var(--border--base--default)',
          cursor: 'default',
          '& .MuiOutlinedInput-input': { color: 'var(--text--base--default)', cursor: 'default' },
          '& .MuiOutlinedInput-input::placeholder': { color: 'var(--text--base--default)', opacity: 1 },
          '& .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--border--base--default)' },
          '@media (hover: hover)': { '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--border--base--default)' } },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--border--base--default)', borderWidth: 'var(--neo-stroke-xs)' },
          '& .MuiSelect-icon': { color: 'var(--icon--base--secondary)' },
          '& .MuiSelect-select': { cursor: 'default' },
        },
        '&.MuiInputBase-adornedStart': { paddingLeft: 'var(--neo-space-md-rem)', '& .MuiOutlinedInput-input': { paddingLeft: 0 } },
        '&.MuiInputBase-adornedEnd': { paddingRight: 'var(--neo-space-md-rem)', '& .MuiOutlinedInput-input': { paddingRight: 0 } },
        '& .MuiInputAdornment-positionStart': { marginRight: 0 },
        '& .MuiInputAdornment-positionEnd': { marginLeft: 0 },
        '&.MuiInputBase-multiline': {
          minHeight: 112, padding: 'var(--neo-space-md-rem)',
          alignItems: 'flex-start',
          '& .MuiInputBase-inputMultiline': { padding: 0 },
        },
      },
      input: ({ theme }) => ({
        ...theme.typography.bodyLgRegular, color: 'var(--text--base--default)', paddingInline: 'var(--neo-space-md-rem)', paddingBlock: 'var(--neo-space-sm-rem)',
        flex: 1,
        '&::placeholder': { color: 'var(--text--base--secondary)', opacity: 1 },
        '&.Mui-disabled, &:disabled, fieldset:disabled &:not(input):not(textarea):not(.MuiSelect-select)': { WebkitTextFillColor: 'var(--text--base--disabled)' },
        '&:-webkit-autofill': {
            boxShadow: 'inset 0 0 0 100px var(--fill--base--default)', WebkitTextFillColor: 'var(--text--base--default)',
        },
        '&.NeoInputFile-value': {
          display: 'flex', alignItems: 'center', gap: 'var(--neo-space-sm-rem)', alignSelf: 'stretch',
          height: 'auto', boxSizing: 'border-box', minWidth: 0,
          '& .field__icon': { flex: 'none' },
          '& .NeoInputFile-placeholder, & .NeoInputFile-loadingText': {
            flex: 1, minWidth: 0, color: 'var(--text--base--secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          },
          '& .NeoInputFile-loadingText:empty': { position: 'absolute' },
          '& .NeoInputFile-fileName': { flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
          '& .NeoInputFile-fileEnd': { display: 'inline-flex', alignItems: 'center', gap: 'var(--neo-space-xs-rem)', flex: 'none' },
          '& .NeoInputFile-fileSize': { ...theme.typography.bodyMdRegular, color: 'var(--text--base--secondary)' },
          '& .NeoInputFile-remove, & .NeoInputFile-spinner': { flex: 'none', marginBlock: 'calc(-1 * var(--neo-space-xs-rem))' },
          '& .NeoInputFile-remove': { position: 'relative', zIndex: 2 },
          '& .NeoInputFile-spinner': { marginInline: '6px' },
          '& .NeoInputFile-nativeInput': {
            position: 'absolute', inset: 0, width: '100%', height: '100%', margin: 0, padding: 0,
            opacity: 0, cursor: 'pointer', zIndex: 1,
            '&::file-selector-button': { cursor: 'pointer' },
          },
          '&.Mui-disabled .NeoInputFile-nativeInput, & .NeoInputFile-nativeInput:disabled, &.MuiInputBase-readOnly .NeoInputFile-nativeInput, &[data-loading] .NeoInputFile-nativeInput': {
            cursor: 'default', '&::file-selector-button': { cursor: 'default' },
          },
        },
      }),
    },
  },
  MuiFormHelperText: {
    styleOverrides: {
      root: ({ theme }) => ({
        ...theme.typography.bodyMdRegular, color: 'var(--text--base--secondary)', marginInline: 0,
        minWidth: 0,

        '&&.Mui-error': {
          color: 'var(--text--semantic--error)', display: 'flex', alignItems: 'center', gap: 'var(--neo-space-xs-rem)',
          '&::before': {
            content: '""', flex: '0 0 auto', width: 'var(--neo-icon-size-xs-rem)', height: 'var(--neo-icon-size-xs-rem)',   backgroundColor: 'var(--icon--semantic--error)',
            maskImage: `url("data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path fill-rule='evenodd' d='M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12ZM11 12V8C11 7.44772 11.4477 7 12 7C12.5523 7 13 7.44772 13 8V12C13 12.5523 12.5523 13 12 13C11.4477 13 11 12.5523 11 12ZM12 15C12.5523 15 13 15.4477 13 16C13 16.5523 12.5523 17 12 17C11.4477 17 11 16.5523 11 16C11 15.4477 11.4477 15 12 15Z'/></svg>")}")`,
            WebkitMaskImage: `url("data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path fill-rule='evenodd' d='M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12ZM11 12V8C11 7.44772 11.4477 7 12 7C12.5523 7 13 7.44772 13 8V12C13 12.5523 12.5523 13 12 13C11.4477 13 11 12.5523 11 12ZM12 15C12.5523 15 13 15.4477 13 16C13 16.5523 12.5523 17 12 17C11.4477 17 11 16.5523 11 16C11 15.4477 11.4477 15 12 15Z'/></svg>")}")`,
            maskSize: 'contain', WebkitMaskSize: 'contain', maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat',
          },
        },
        '&.Mui-disabled, fieldset:disabled .MuiFormControl-root:not(:has(.MuiSelect-select)) &': { color: 'var(--text--base--disabled)' },
      }),
    },
  },

  MuiMenu: {
    defaultProps: { anchorOrigin: { vertical: 'bottom', horizontal: 'left' }, transformOrigin: { vertical: 'top', horizontal: 'left' } },
    styleOverrides: {
      paper: {
        marginTop: 'var(--neo-space-sm-rem)', minWidth: 'var(--neo-menu-min-width)', backgroundColor: 'var(--surface--base--default)',
        border: 'var(--neo-stroke-xs) solid var(--border--base--secondary)', borderRadius: 'var(--neo-radius-sm)',
        boxShadow: 'var(--neo-elevation-md)', overflowX: 'hidden', overflowY: 'auto',
        '& .MuiMenu-list': { paddingBlock: 0 },
        maxHeight: '260px',
        '@media (prefers-reduced-motion: reduce)': { transition: 'none !important' },
      },
    },
  },
  MuiMenuItem: {
    styleOverrides: {
      root: ({ theme }) => ({
        gap: 'var(--neo-space-md-rem)', minHeight: 'var(--neo-menu-item-min-height)', paddingBlock: 'var(--neo-space-sm-rem)', paddingInline: 'var(--neo-space-lg-rem)',
        ...theme.typography.bodyLgRegular, color: 'var(--text--base--default)', backgroundColor: 'var(--fill--tertiary--default)',
        '& .NeoMenu-label': { minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
        '&.Mui-selected, &.Mui-selected:hover': { backgroundColor: 'var(--fill--tertiary--active)' },
        '&.Mui-focusVisible': { ...focusRingInset, backgroundColor: 'var(--fill--tertiary--default)' },
        '@media (hover: hover)': { '&:hover': { backgroundColor: 'var(--fill--tertiary--hover)' }, '&.Mui-focusVisible:hover': { backgroundColor: 'var(--fill--tertiary--hover)' } },
        '&.Mui-selected.Mui-focusVisible, &.Mui-selected.Mui-focusVisible:hover': { backgroundColor: 'var(--fill--tertiary--active)' },
        '&.Mui-disabled': { opacity: 1, backgroundColor: 'var(--fill--base--disabled)', color: 'var(--text--base--disabled)',
          '& .menu-item__icon': { color: 'var(--icon--base--disabled)', fill: 'var(--icon--base--disabled)' } },
      }),
    },
  },

  MuiSelect: {
    defaultProps: { IconComponent: SelectChevronIcon },
    styleOverrides: {
      select: ({ theme }) => ({ ...theme.typography.bodyLgRegular, color: 'var(--text--base--default)', textAlign: 'left', paddingBlock: 'var(--neo-space-sm-rem)' }),
      icon: {
        width: 'var(--neo-icon-size-md-rem)', height: 'var(--neo-icon-size-md-rem)',
        top: 'calc(50% - (var(--neo-icon-size-md-rem) / 2))', color: 'var(--icon--base--secondary)',
        right: 'var(--neo-space-md-rem)',
        transition: 'transform 150ms ease',
        '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
        '&.Mui-disabled': { color: 'var(--icon--base--disabled)' },
      },
      iconOpen: { transform: 'rotate(180deg)' },
    },
  },

  MuiAutocomplete: {
    defaultProps: { popupIcon: _h(SelectChevronIcon), includeInputInList: true },
    styleOverrides: {
      inputRoot: {
        padding: 0,
        '& .MuiAutocomplete-input': { paddingBlock: 'var(--neo-space-sm-rem)', paddingLeft: 'var(--neo-space-md-rem)', paddingRight: 0 },
        '&.MuiInputBase-adornedStart .MuiAutocomplete-input': { paddingLeft: 0 },
        '.MuiAutocomplete-hasPopupIcon&, .MuiAutocomplete-hasClearIcon&': {
          paddingRight: 'calc(var(--neo-space-md-rem) + var(--neo-icon-size-md-rem) + var(--neo-space-sm-rem))',
        },
        '.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon&': {
          paddingRight: 'calc(var(--neo-space-md-rem) + var(--neo-icon-size-md-rem) + var(--neo-space-sm-rem) + var(--neo-icon-size-lg-rem) + var(--neo-space-sm-rem))',
        },
        '& .MuiAutocomplete-endAdornment': { right: 'var(--neo-space-md-rem)', top: 0, bottom: 0, transform: 'none', display: 'flex', alignItems: 'center', gap: 'var(--neo-space-sm-rem)' },
      },
      paper: {
        backgroundColor: 'var(--surface--base--default)', border: 'var(--neo-stroke-xs) solid var(--border--base--secondary)',
        borderRadius: 'var(--neo-radius-sm)', boxShadow: 'var(--neo-elevation-md)', marginTop: 'var(--neo-space-sm-rem)',
        overflow: 'hidden', maxHeight: '260px',
      },
      listbox: { paddingBlock: 0, maxHeight: '260px',
        '& .MuiAutocomplete-option': {
          backgroundColor: 'var(--fill--tertiary--default)',
          '&.Mui-focused': { backgroundColor: 'var(--fill--tertiary--hover)' },
          '&.Mui-focusVisible': { backgroundColor: 'var(--fill--tertiary--default)' },
          '@media (hover: hover)': { '&:hover': { backgroundColor: 'var(--fill--tertiary--hover)' }, '&.Mui-focusVisible:hover': { backgroundColor: 'var(--fill--tertiary--hover)' } },
          '&[aria-selected="true"]': { backgroundColor: 'var(--fill--tertiary--active)' },
          '&[aria-selected="true"].Mui-focused': { backgroundColor: 'var(--fill--tertiary--active)' },
          '&[aria-selected="true"].Mui-focusVisible': { backgroundColor: 'var(--fill--tertiary--active)' },
        },
      },
      option: ({ theme }) => ({
        gap: 'var(--neo-space-md-rem)', minHeight: 'var(--neo-menu-item-min-height)', paddingBlock: 'var(--neo-space-sm-rem)', paddingInline: 'var(--neo-space-lg-rem)',
        ...theme.typography.bodyLgRegular, color: 'var(--text--base--default)',
        '& .NeoMenu-label': { minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
        '&.Mui-focusVisible': focusRingInset,
        '&.Mui-disabled': { backgroundColor: 'var(--fill--base--disabled)', color: 'var(--text--base--disabled)', opacity: 1 },
        '& .MuiSvgIcon-root': { width: 'var(--neo-icon-size-md-rem)', height: 'var(--neo-icon-size-md-rem)' },
      }),
      noOptions: ({ theme }) => ({
        minHeight: 'var(--neo-menu-item-min-height)', paddingBlock: 'var(--neo-space-sm-rem)', paddingInline: 'var(--neo-space-lg-rem)',
        display: 'flex', alignItems: 'center',
        ...theme.typography.bodyLgRegular, color: 'var(--text--base--default)', backgroundColor: 'var(--fill--tertiary--default)',
      }),
      clearIndicator: {
        color: 'var(--icon--base--secondary)', padding: 'var(--neo-space-xs-rem)', margin: 0,
        '& svg': { width: 'var(--neo-icon-size-md-rem)', height: 'var(--neo-icon-size-md-rem)' },
        '.Mui-disabled &, &:disabled': { color: 'var(--icon--base--disabled)' },
      },
      popupIndicator: {
        color: 'var(--icon--base--secondary)', padding: 0, margin: 0,
        '& svg': { width: 'var(--neo-icon-size-md-rem)', height: 'var(--neo-icon-size-md-rem)' },
        '.Mui-disabled &, &:disabled': { color: 'var(--icon--base--disabled)' },
      },
    },
  },
};
