'use client';
// packages/mui/ui/Toggle.mjs — emitted without comments. The reasoning behind each decision lives in Neo's source repository.
import React from 'react';
import { Box, Switch } from '@mui/material';
import { useId } from './_use-id.mjs';
import { hasAccessibleName } from './_warn.mjs';
import { splitAria } from './_aria.mjs';
import { innerInputProps } from './_inner-input.mjs';
const h = React.createElement;

export const NeoToggle = React.forwardRef(function NeoToggle({ label, checked, defaultChecked, disabled, onChange, id, 'aria-label': ariaLabel, ...rest }, ref) {
  const autoId = useId();
  const fieldId = id || autoId;
  const labelId = fieldId ? `${fieldId}-label` : undefined;
  const hasText = label !== undefined && label !== null && String(label).trim() !== '';
  const inputAria = hasText ? { 'aria-labelledby': labelId } : ariaLabel ? { 'aria-label': ariaLabel } : {};
  hasAccessibleName('NeoToggle', label, { ...rest, 'aria-label': ariaLabel }, ['inputProps']);
  const { className, style, sx, inputProps, ...others } = rest;
  const [consumerAria, toControl] = splitAria(others);
  return h(Box, { component: 'span', className: ['neo-toggle-field', className].filter(Boolean).join(' '), style, sx, ref },
    hasText ? h('span', { id: labelId }, label) : null,
    h(Switch, {
      id: fieldId, disabled,
      ...(checked !== undefined ? { checked } : {}),
      ...(defaultChecked !== undefined ? { defaultChecked } : {}),
      onChange,
      ...toControl,
      ...innerInputProps({ role: 'switch', ...inputAria, ...consumerAria }, inputProps, toControl.slotProps),
    }),
  );
});
