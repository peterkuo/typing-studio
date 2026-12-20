"""Check the attributed excerpt against the official CEEC PDF with pypdf 6.21.4."""
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
import re
import sys

from pypdf import PdfReader


def check(pdf):
    root = Path(__file__).resolve().parents[1]
    proof = json.loads((root / "docs/rights-evidence.json").read_text("utf-8"))
    if sha256(pdf).hexdigest() != proof["sources"]["ceec"]["sha256"]:
        raise ValueError("Unexpected CEEC PDF. Review its cover and edition first.")
    pages = PdfReader(BytesIO(pdf)).pages
    # Printed pages 53–103. Skip running titles, folios and alphabet dividers.
    records = []
    line = []
    for page in pages[64:115]:
        for part in page.extract_text().strip().splitlines()[2:]:
            part = part.strip()
            if not part or part == "依字母排序" or re.fullmatch("[A-Z]", part):
                continue
            line.append(part)
            if re.search(r"(?:^| )[1-6]$", part):
                row = " ".join(line).replace("/ ", "/").replace("sportswoma n ", "sportswoman ")
                records.append(row)
                line.clear()
    if line or len(records) != 6012:
        raise ValueError("Check the PDF layout and extraction version.")
    module = (root / "js/corpus_en.js").read_text("utf-8")
    excerpt = module.split("const CEEC_ENTRIES = `")[1].split("`")[0].strip()
    if sha256(excerpt.encode()).hexdigest() != proof["practice"]["excerptSha256"]:
        raise ValueError("Excerpt has changed.")
    remaining = iter(records)
    for row in excerpt.splitlines():
        if row not in remaining:
            raise ValueError("Missing or out-of-order CEEC entry: " + row)
    print(f"Verified {len(excerpt.splitlines())} ordered entries against {len(records)} PDF rows.")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("Usage: python tools/verify-ceec.py PDF_PATH (or - for stdin)")
    check(sys.stdin.buffer.read() if sys.argv[1] == "-" else Path(sys.argv[1]).read_bytes())
