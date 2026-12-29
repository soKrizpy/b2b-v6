#!/usr/bin/env python3
"""Read-only syntax check for Python curriculum code fences.

This script parses Python examples from the curriculum Markdown files.
It never executes snippets, imports lesson modules, writes files, or connects
to a database/network. Run it with the target interpreter (Python 3.12+).
"""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

DOCS = {
    "intermediate": [
        "docs/PYTHON_INTERMEDIATE_BATCH_01_TOPICS_01-02.md",
        "docs/PYTHON_INTERMEDIATE_BATCH_02_TOPICS_03-04.md",
        "docs/PYTHON_INTERMEDIATE_BATCH_03_TOPICS_05-06.md",
        "docs/PYTHON_INTERMEDIATE_BATCH_04_TOPICS_07-08.md",
        "docs/PYTHON_INTERMEDIATE_BATCH_05_TOPICS_09-10.md",
        "docs/PYTHON_INTERMEDIATE_BATCH_06_TOPICS_11-12.md",
        "docs/PYTHON_INTERMEDIATE_BATCH_07_TOPICS_13-14.md",
        "docs/PYTHON_INTERMEDIATE_BATCH_08_TOPICS_15-16.md",
        "docs/PYTHON_INTERMEDIATE_FINAL_BOSS_20_QUESTIONS.md",
    ],
    "advance": [
        "docs/PYTHON_ADVANCE_BATCH_01_TOPICS_01-02.md",
        "docs/PYTHON_ADVANCE_BATCH_02_TOPICS_03-04.md",
        "docs/PYTHON_ADVANCE_BATCH_03_TOPICS_05-06.md",
        "docs/PYTHON_ADVANCE_BATCH_04_TOPICS_07-08.md",
        "docs/PYTHON_ADVANCE_BATCH_05_TOPICS_09-10.md",
        "docs/PYTHON_ADVANCE_BATCH_06_TOPICS_11-12.md",
        "docs/PYTHON_ADVANCE_BATCH_07_TOPICS_13-14.md",
        "docs/PYTHON_ADVANCE_BATCH_08_TOPICS_15-16.md",
        "docs/PYTHON_ADVANCE_FINAL_BOSS_20_QUESTIONS.md",
    ],
}

EXPECTED_BLOCKS = {"intermediate": 135, "advance": 53}
FENCE = re.compile(
    r"^(?P<fence>`{3,}|~{3,})python[^\r\n]*\r?\n"
    r"(?P<code>.*?)^(?P=fence)[ \t]*$",
    re.MULTILINE | re.DOTALL,
)


def check_module(root: Path, module: str) -> tuple[int, int]:
    total = 0
    errors = 0
    for relative_path in DOCS[module]:
        path = root / relative_path
        if not path.is_file():
            print(f"ERROR: missing curriculum file: {relative_path}")
            errors += 1
            continue

        source = path.read_text(encoding="utf-8")
        matches = list(FENCE.finditer(source))
        print(f"{relative_path}: {len(matches)} Python block(s)")
        for index, match in enumerate(matches, start=1):
            total += 1
            try:
                compile(
                    match.group("code"),
                    f"{relative_path}#python-block-{index}",
                    "exec",
                    dont_inherit=True,
                )
            except SyntaxError as exc:
                errors += 1
                print(
                    f"  FAIL block {index}, line {exc.lineno}: "
                    f"{exc.msg}"
                )

    expected = EXPECTED_BLOCKS[module]
    if total != expected:
        errors += 1
        print(
            f"ERROR: expected {expected} fenced Python blocks for "
            f"{module}, found {total}. Check the Markdown fences and update "
            "the expected count only after reviewing the source documents."
        )
    print(
        f"{module}: {total}/{expected} block(s) scanned; "
        f"{errors} error(s)."
    )
    return total, errors


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--module",
        choices=("intermediate", "advance", "both"),
        default="both",
        help="Curriculum module to scan (default: both).",
    )
    parser.add_argument(
        "--root",
        type=Path,
        default=Path(__file__).resolve().parents[2],
        help="Repository root (default: inferred from this script location).",
    )
    args = parser.parse_args()

    modules = (
        ("intermediate", "advance")
        if args.module == "both"
        else (args.module,)
    )
    print(f"Interpreter: {sys.version.split()[0]}")
    print("Mode: syntax compilation only; no code execution.")
    total_blocks = 0
    total_errors = 0
    for module in modules:
        count, errors = check_module(args.root.resolve(), module)
        total_blocks += count
        total_errors += errors

    print(
        f"TOTAL: {total_blocks} Python block(s); "
        f"{total_errors} error(s)."
    )
    return 1 if total_errors else 0


if __name__ == "__main__":
    raise SystemExit(main())
