# Esencial's and the healthcare providers' logos

Esencial's own logo and the logos of the clinics, hospitals and medical centers it works with, as they are in the
**Logotype** page of the [Neo Design System](https://www.figma.com/design/9FoTERLTyDXz3gmPLjjJ09/) library.
Figma decides them; this folder is exported from there and is not edited by hand.

> **The marks are not Neo's.** Each logo belongs to the company that holds the mark and is shipped only so the app can show its
> own brand or which provider it is talking about. They are **not** covered by this package's MIT license: do not alter them,
> recolor them or use them for anything else.

## Use

Every logo is drawn **28 px tall** —Esencial's too—, its width follows the mark. The stacked one —`clinica-uandes`, the name above
the text— is drawn **40 px tall**, so its lettering stays readable; the `height` of each logo is in the index. Change the size by setting the height only:

```jsx
import logo from '@neo-design/foundations/logos/indisa.svg';

<img src={logo} alt="Clínica Indisa" height={28} />
```

The `alt` is the provider's name. A logo next to a text that already names the provider is decorative:
`alt=""`.

## Names

`esencial` is Esencial's logotype, with `esencial-isotype` (square) and `esencial-logotype-slogan` beside it.
`<network>` is the network's own logo, `<network>-<site>` the logo of one of its sites, and a provider
without a network goes by its own name:

| file | what it is |
|---|---|
| `esencial.svg` | Esencial's logotype |
| `esencial-isotype-inverse.svg` | Esencial's isotype, for a dark surface |
| `redsalud.svg` | the RedSalud network |
| `redsalud-elqui.png` | its Elqui site |
| `alemana-integral-inverse.svg` | Alemana Integral, for a dark surface |
| `indisa.svg` | a provider without a network |

## SVG or PNG

A logo is an SVG when Figma has it as a vector. When it only exists as an image —no official vector was
found— it ships as a **PNG at 3x** (84 px tall), so it stays sharp at its size on any screen. The format of each
one is in the index, and a PNG becomes an SVG with the same name only when the vector exists: that is a
change of extension, so it is announced in the changelog.

## The index

`@neo-design/foundations/logos.json` lists every logo:

```json
"redsalud-elqui": {
  "network": "redsalud", "site": "elqui",
  "format": "png", "file": "redsalud-elqui.png",
  "width": 93.87, "height": 28, "scale": 3, "sha": "…"
}
```

`network` is `null` for a provider without a network, which carries `provider` instead of `site`, and for
Esencial's own logos, which carry `"house": true`.
`width` and `height` are the size to draw it at, in px; `sha` is a fingerprint of the file.
