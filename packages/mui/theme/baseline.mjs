// packages/mui/theme/baseline.mjs — emitted without comments. The reasoning behind each decision lives in Neo's source repository.
import { cssVars as breakpoints } from '@neo-design/foundations/tokens/breakpoints.mjs';
import { cssVars as container } from '@neo-design/foundations/tokens/container.mjs';
import { cssVars as spacing } from '@neo-design/foundations/tokens/spacing.mjs';
import { cssVars as radius } from '@neo-design/foundations/tokens/radius.mjs';
import { cssVars as stroke } from '@neo-design/foundations/tokens/stroke.mjs';
import { cssVars as iconSize } from '@neo-design/foundations/tokens/iconSize.mjs';
import { cssVars as elevation } from '@neo-design/foundations/tokens/shadows.mjs';
import { cssVars as type } from '@neo-design/foundations/tokens/typography.mjs';
import { cssVars as color } from '@neo-design/foundations/tokens/color-semantic.mjs';
import { cssVars as component } from '@neo-design/foundations/tokens/component-tokens.mjs';

export const rootVars = { ...breakpoints, ...container, ...spacing, ...radius, ...stroke, ...iconSize, ...elevation, ...type, ...color, ...component };

export const themeSlice = {
  components: { MuiCssBaseline: { styleOverrides: { ':root': rootVars } } },
};

const avisados = new WeakSet();
const igual = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase();

export const warnOnRoleOverride = (theme) => {
  const raiz = theme?.components?.MuiCssBaseline?.styleOverrides?.[':root'];
  if (process.env.NODE_ENV !== 'production' && raiz && typeof raiz === 'object' && !avisados.has(raiz)) {
    avisados.add(raiz);
    const pisados = Object.keys(color).filter((k) => k in raiz && !igual(raiz[k], color[k]));
    if (pisados.length) {
      console.warn(`[Neo] The theme overrides ${pisados.length} color role(s) in ':root': `
        + pisados.map((k) => `${k} (${raiz[k]} instead of ${color[k]})`).join(', ')
        + '. Neo has one brand, and overriding a role is not supported: if a color is missing, ask for a role. '
        + 'A variable of your own needs a name of your own.');
    }
  }
  return {};
};
