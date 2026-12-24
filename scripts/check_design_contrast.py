#!/usr/bin/env python3
"""Check WCAG AA contrast for the portfolio's shared color tokens."""

from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CSS_PATH = ROOT / "src" / "index.css"
TAILWIND_PATH = ROOT / "tailwind.config.js"
MIN_CONTRAST = 4.5


def parse_color_block(source: str, selector: str) -> dict[str, str]:
    match = re.search(re.escape(selector) + r"\s*\{([^}]*)\}", source, re.S)
    if not match:
        raise ValueError(f"CSS selector not found: {selector}")
    return dict(re.findall(r"--([a-z-]+):\s*(#[0-9a-fA-F]{6})\s*;", match.group(1)))


def parse_brand_palette(source: str) -> dict[int, str]:
    match = re.search(r"brand:\s*\{([^}]*)\}", source, re.S)
    if not match:
        raise ValueError("Tailwind brand palette was not found")
    return {
        int(step): color
        for step, color in re.findall(r"(\d+):\s*['\"](#[0-9a-fA-F]{6})['\"]", match.group(1))
    }


def luminance(color: str) -> float:
    channels = [int(color[index:index + 2], 16) / 255 for index in (1, 3, 5)]
    linear = [
        channel / 12.92 if channel <= 0.04045 else ((channel + 0.055) / 1.055) ** 2.4
        for channel in channels
    ]
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]


def contrast_ratio(foreground: str, background: str) -> float:
    lighter, darker = sorted((luminance(foreground), luminance(background)), reverse=True)
    return (lighter + 0.05) / (darker + 0.05)


def check_pair(errors: list[str], label: str, foreground: str, background: str) -> None:
    ratio = contrast_ratio(foreground, background)
    print(f"{label}: {ratio:.2f}:1")
    if ratio < MIN_CONTRAST:
        errors.append(f"{label} is {ratio:.2f}:1; expected at least {MIN_CONTRAST:.1f}:1")


def main() -> int:
    css = CSS_PATH.read_text(encoding="utf-8")
    tailwind = TAILWIND_PATH.read_text(encoding="utf-8")
    palettes = {
        "light": parse_color_block(css, ":root"),
        "dark": parse_color_block(css, ".dark"),
    }
    brand = parse_brand_palette(tailwind)
    errors: list[str] = []

    for theme, tokens in palettes.items():
        required = {
            "bg", "bg-alt", "surface", "surface-raised",
            "fg", "fg-soft", "fg-mute", "accent", "accent-strong", "on-accent",
        }
        missing = sorted(required - tokens.keys())
        if missing:
            errors.append(f"{theme} palette is missing tokens: {', '.join(missing)}")
            continue

        for foreground_key in ("fg", "fg-soft", "fg-mute", "accent-strong"):
            for background_key in ("bg", "bg-alt", "surface", "surface-raised"):
                check_pair(errors, f"{theme} {foreground_key} on {background_key}",
                           tokens[foreground_key], tokens[background_key])

        check_pair(errors, f"{theme} active filter text on accent",
                   tokens["on-accent"], tokens["accent"])

    for step, background, label in (
        (600, "#FFFFFF", "light CI/domain brand label on card"),
        (300, palettes["dark"]["surface"], "dark CI/domain brand label on card"),
    ):
        if step not in brand:
            errors.append(f"Tailwind brand palette is missing step {step}")
            continue
        check_pair(errors, label, brand[step], background)

    # Engineering Map uses the stronger semantic accent token on its tinted panel.
    check_pair(
        errors,
        "light Engineering Map principle label on tinted surface",
        palettes["light"]["accent-strong"],
        "#F4F0FF",
    )

    for step, foreground, label in (
        (500, "#090B12", "dark primary button text"),
        (400, "#090B12", "dark primary button hover text"),
        (600, "#FFFFFF", "light primary button text"),
        (700, "#FFFFFF", "light primary button hover text"),
    ):
        if step not in brand:
            errors.append(f"Tailwind brand palette is missing step {step}")
            continue
        check_pair(errors, label, foreground, brand[step])

    if errors:
        print("\nContrast check failed:")
        for error in errors:
            print(f"- {error}")
        return 1
    print("\nAll checked text and control color pairs meet WCAG AA contrast (4.5:1).")
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except (OSError, ValueError) as exc:
        print(f"Contrast check could not run: {exc}", file=sys.stderr)
        raise SystemExit(2)
