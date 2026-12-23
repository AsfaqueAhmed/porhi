"""Adds superscript and subscript digits, plus and minus to the bundled Noto Sans Bengali.

The original font has none, so H₂O, Na⁺ or 3d⁶ fell back to a different, thinner font on each
phone. Each new glyph is a scaled copy of the font's own digit and follows its weight axis.

Usage: python3 tool/add_chemistry_glyphs.py <original.ttf> <output.ttf>   (needs fontTools)
"""

import sys

from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables.TupleVariation import TupleVariation
from fontTools.varLib.hvar import add_HVAR

SCALE = 0.66
SUPERSCRIPT_Y = 330
SUBSCRIPT_Y = -135
BASES = "0123456789+\u2212"
SETS = [("superior", "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻", SUPERSCRIPT_Y), ("inferior", "₀₁₂₃₄₅₆₇₈₉₊₋", SUBSCRIPT_Y)]


def main(source: str, target: str) -> None:
    font = TTFont(source)
    cmap = font.getBestCmap()
    glyf, hmtx, gvar = font["glyf"], font["hmtx"], font["gvar"]

    for suffix, characters, y in SETS:
        for base_char, char in zip(BASES, characters):
            if ord(char) in cmap:
                continue
            base = cmap[ord(base_char)]
            name = f"{base}.{suffix}"
            pen = TTGlyphPen(font.getGlyphSet())
            pen.addComponent(base, (SCALE, 0, 0, SCALE, 0, y))
            glyf[name] = pen.glyph()
            glyf[name].recalcBounds(glyf)
            advance, bearing = hmtx[base]
            hmtx[name] = (round(advance * SCALE), round(bearing * SCALE))
            # One entry for the component offset, then the four phantom points that carry the width.
            gvar.variations[name] = [
                TupleVariation(
                    dict(v.axes),
                    [(0, 0)] + [tuple(round(d * SCALE) for d in p or (0, 0)) for p in v.coordinates[-4:]],
                )
                for v in gvar.variations.get(base, [])
            ]
            if "GDEF" in font and font["GDEF"].table.GlyphClassDef:
                font["GDEF"].table.GlyphClassDef.classDefs[name] = 1
            for table in font["cmap"].tables:
                if table.isUnicode():
                    table.cmap[ord(char)] = name

    del font["HVAR"]
    add_HVAR(font)
    font.save(target)


if __name__ == "__main__":
    main(*sys.argv[1:3])
