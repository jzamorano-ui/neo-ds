'use client';
// packages/mui/ui/RadioButton.mjs — emitted without comments. The reasoning behind each decision lives in Neo's source repository.
import React from 'react';
import { FormControlLabel, Radio } from '@mui/material';
import { useId } from './_use-id.mjs';
import { splitAria } from './_aria.mjs';
import { innerInputProps } from './_inner-input.mjs';
import { hasAccessibleName } from './_warn.mjs';
const h = React.createElement;

export const NeoRadioButton = React.forwardRef(function NeoRadioButton({ label, checked, defaultChecked, disabled, onChange, id, hideLabel = false, ...rest }, ref) {
  const autoId = useId();
  const fieldId = id || autoId;
  hasAccessibleName('NeoRadioButton', label, rest, ['inputProps']);
  const { className, style, sx, inputProps, ...others } = rest;
  const [consumerAria, toControl] = splitAria(others);
  return h(FormControlLabel, {
    ref,
    htmlFor: fieldId, label, className: [hideLabel ? 'neo-label-hidden' : null, className].filter(Boolean).join(' ') || undefined, style, sx,
    control: h(Radio, {
      id: fieldId, disabled,
      ...(checked !== undefined ? { checked } : {}),
      ...(defaultChecked !== undefined ? { defaultChecked } : {}),
      onChange,
      ...toControl,
      ...innerInputProps(consumerAria, inputProps, toControl.slotProps),
    }),
  });
});
