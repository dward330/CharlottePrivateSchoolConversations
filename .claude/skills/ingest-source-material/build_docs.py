#!/usr/bin/env python3
"""
Rebuild distilled research notes (.claude/docs/) and the app manifest
(src/data/schools.json) from raw files in source-material/.

Discovery-based: any topic folder and any school folder under
source-material/<topic>/<school>/ is picked up automatically, so new
drops need no code changes. Re-run this whenever source-material changes.

Usage:
    python .claude/skills/ingest-source-material/build_docs.py            # rebuild everything
    python .claude/skills/ingest-source-material/build_docs.py the-arts   # rebuild one topic

Requires: pdfplumber  (pip install pdfplumber --break-system-packages)
"""
import os, re, sys, json, datetime
try:
    import pdfplumber
except ImportError:
    sys.exit("Missing dependency: pip install pdfplumber --break-system-packages")

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".."))
SM   = os.path.join(ROOT, "source-material")
DOCS = os.path.join(ROOT, ".claude", "docs")
DATADIR = os.path.join(ROOT, "src", "data")

# Pretty names for known slugs; anything unknown falls back to Title Case.
TOPIC_NAMES = {
    "the-arts": "The Arts", "sports": "Sports",
    "college-support": "College Support", "student-clubs": "Student Clubs",
    "after-school": "After School", "financial-aid-tuition": "Financial Aid & Tuition",
    "course-offerings": "Course Offerings",
    "summer-programs": "Summer Programs",
    "admissions": "Admissions",
    "high-school-placement": "High School Placement",
    "international-travel": "Global Exposure",
    "learning-support": "Learning Support & Student Services",
    "read-reviews": "Read Reviews",
    "faith-spiritual-life": "Faith & Spiritual Life",
    "school-at-a-glance": "School at a Glance",
    "transportation": "Transportation & Carpool",
}
SCHOOL_NAMES = {
    "cannon": "Cannon School",
    "carmel-christian": "Carmel Christian School",
    "charlotte-catholic": "Charlotte Catholic High School",
    "charlotte-christian": "Charlotte Christian School",
    "charlotte-country-day": "Charlotte Country Day School",
    "charlotte-latin": "Charlotte Latin School",
    "charlotte-prep": "Charlotte Preparatory School",
    "covenant-day": "Covenant Day School",
    "davidson-day": "Davidson Day School",
    "gaston-day": "Gaston Day School",
    "hickory-grove-christian": "Hickory Grove Christian School",
    "providence-day": "Providence Day School",
    "southlake-christian": "SouthLake Christian Academy",
    "trinity-episcopal": "Trinity Episcopal School",
}
pretty = lambda slug, table: table.get(slug, slug.replace("-", " ").title())

# Internal-only source-material folders: kept as committed provenance (logo
# sourcing, trademark notes) per the data-provenance standard, but NOT rendered
# as a public explore topic / Compare surface. Anything here is skipped when the
# manifest is built. `branding` holds where each school's header logo came from —
# reference material, never a page section.
#
# `news` is the same kind of thing and MUST stay here: those files record each
# school's news-board HTML structure so a parser can be written against it
# (.claude/skills/add-school-news/SKILL.md), and the Latest News section renders
# from a LIVE fetch at runtime, not from ingested prose. Without this exclusion a
# full rebuild silently adds a "News" research area to all ten schools that have
# a board note — an unapproved section on ten pages, which is exactly what the
# UX-design standard in CLAUDE.md forbids.
#
# Found 2026-09-16: the `news` folders predate this list and had never been
# ingested, because no FULL rebuild had run since they were added. A single-topic
# rebuild would never have surfaced it. That is the trap worth remembering — this
# script is discovery-based, so any topic folder added since the last full run is
# a pending unapproved research area.
INTERNAL_TOPICS = {"branding", "news"}

# A table header cell that wraps inside its own column comes out of pdfplumber as a
# split word: the header row on one line, then the tail of the wrapped word alone on
# the next ("Sectio Subject Confidence" / "n"). Text order alone can't say which word
# the tail belongs to, so the repairs are listed explicitly. `warn_fragments` flags any
# new occurrence so an unlisted one shows up at build time instead of on the page.
HEADER_SPLITS = [
    ("Sectio Subject Confidence\nn", "Section Subject Confidence"),
    ("Name Clas College Level\ns", "Name Class College Level"),
    ("Secti Topic Answered The limiting factor\non",
     "Section Topic Answered The limiting factor"),
]
FRAGMENT_LINE = re.compile(r"^(.+)\n([a-z]{1,2})$", re.MULTILINE)

def clean(t):
    if not t: return ""
    t = t.replace("\x00", " ")
    t = re.sub(r"[ \t]+\n", "\n", t)
    t = re.sub(r"\n{3,}", "\n\n", t)
    t = re.sub(r"[ \t]{2,}", " ", t)
    for broken, fixed in HEADER_SPLITS:
        t = t.replace(broken, fixed)
    return t.strip()

def warn_fragments(text, path):
    """Report split-word leftovers that HEADER_SPLITS doesn't cover yet."""
    for m in FRAGMENT_LINE.finditer(text):
        print(f"  ! split-word fragment {m.group(2)!r} after {m.group(1)[:60]!r} "
              f"in {os.path.basename(path)}")

def extract(path):
    ext = os.path.splitext(path)[1].lower()
    if ext in (".md", ".txt"):
        try:
            return clean(open(path, encoding="utf-8", errors="ignore").read())
        except Exception as e:
            return f"[could not read: {e}]"
    if ext == ".pdf":
        out = []
        try:
            with pdfplumber.open(path) as pdf:
                for pg in pdf.pages:
                    out.append(pg.extract_text() or "")
        except Exception as e:
            return f"[extraction error: {e}]"
        return clean("\n".join(out))
    return ""

def subtopic(fn):
    base = os.path.splitext(fn)[0].replace("__", " - ").replace("_", " ")
    return base.split(" - ")[-1].strip()

# Non-athlete student names are never published (HARD rule, user 2026-11-22), and this
# script's output is committed and shipped. The raw PDFs keep the names, so each
# extracted text passes through a list of them. The list holds the names, so it must
# never be committed: `source-material/**` ignores every non-.md file, this one included.
REDACTIONS = os.path.join(SM, "_name_redactions.json")
WITHHELD = "[name withheld]"

def load_redactions():
    if not os.path.exists(REDACTIONS):
        # Markdown is committed already clean. Only the local raw files need the list.
        for base, _, files in os.walk(SM):
            if any(f.lower().endswith((".pdf", ".txt")) for f in files):
                sys.exit(f"Refusing to ingest: raw files are present but {REDACTIONS} is missing, "
                         "so student names in them would be published.")
        return []
    rules = json.load(open(REDACTIONS, encoding="utf-8"))["rules"]
    return [(re.compile(r["re"]),
             re.compile(r["paths"]) if r.get("paths") else None,
             re.compile(r["line"], re.I) if r.get("line") else None,
             r.get("to")) for r in rules]

def redact(text, relpath, rules):
    """Withhold each listed name. A match inside a URL gets a URL-safe token."""
    for rx, paths, line, to in rules:
        if paths and not paths.search(relpath):
            continue
        def swap(m):
            s, start = m.string, m.start()
            if line:
                a = s.rfind("\n", 0, start) + 1
                b = s.find("\n", m.end())
                if not line.search(s[a:b if b != -1 else len(s)]):
                    return m.group(0)
            if to is not None:
                return to
            run = re.search(r"[^\s\"'<>()\[\]`]*$", s[max(0, start - 300):start]).group(0)
            return "name-withheld" if "://" in run else WITHHELD
        text = rx.sub(swap, text)
    return text

def find_urls(text):
    seen, out = set(), []
    for u in re.findall(r"https?://[^\s\)\]]+", text):
        u = u.rstrip(".,);]")
        if u not in seen:
            seen.add(u); out.append(u)
    return out

def list_dirs(p):
    # Skip dotfiles and underscore-prefixed folders. `_`-prefixed dirs (e.g.
    # `_shared`) are deliberate non-school holders — shared denominators and
    # reference tables that must never surface as a school in the manifest, or
    # they would render as an extra school card/page on the site.
    return sorted(d for d in os.listdir(p)
                  if os.path.isdir(os.path.join(p, d))
                  and not d.startswith(".") and not d.startswith("_"))

def main():
    only = sys.argv[1] if len(sys.argv) > 1 else None
    if not os.path.isdir(SM):
        sys.exit(f"No source-material dir at {SM}")

    os.makedirs(DATADIR, exist_ok=True)
    manifest_docs, counts = [], {}
    redactions = load_redactions()
    topics = [t for t in list_dirs(SM)
              if (not only or t == only) and t not in INTERNAL_TOPICS]

    for tslug in topics:
        tname = pretty(tslug, TOPIC_NAMES)
        for sslug in list_dirs(os.path.join(SM, tslug)):
            sname = pretty(sslug, SCHOOL_NAMES)
            sdir = os.path.join(SM, tslug, sslug)
            files = sorted(f for f in os.listdir(sdir) if not f.startswith("."))
            if not files:
                continue
            outdir = os.path.join(DOCS, tslug); os.makedirs(outdir, exist_ok=True)
            parts = [f"# {sname} — {tname}\n",
                     f"> Distilled from {len(files)} source document(s) in "
                     f"`source-material/{tslug}/{sslug}/`. Auto-extracted full text, "
                     f"lightly cleaned. Rebuilt {datetime.date.today().isoformat()}.\n",
                     "**Documents:** " + ", ".join(subtopic(f) for f in files) + "\n"]
            urls = set()
            for f in files:
                st = subtopic(f)
                text = extract(os.path.join(sdir, f))
                warn_fragments(text, f)
                if len(text) > 45000:
                    text = text[:45000] + "\n\n…[truncated]"
                # After the cut, so withholding a name never pulls more raw text into the note.
                text = redact(text, f"source-material/{tslug}/{sslug}/{f}", redactions)
                urls.update(find_urls(text))
                parts.append(f"\n\n---\n\n## {st}\n\n*Source file: `{f}`*\n\n{text}\n")
                manifest_docs.append({
                    "school_slug": sslug, "school": sname,
                    "topic_slug": tslug, "topic": tname, "subtopic": st,
                    "source_file": f"source-material/{tslug}/{sslug}/{f}",
                    "note_file": f".claude/docs/{tslug}/{sslug}.md",
                    "type": os.path.splitext(f)[1].lstrip("."),
                })
            if urls:
                parts.append("\n\n---\n\n## Sources referenced across these documents\n\n")
                parts.append("\n".join(f"- {u}" for u in sorted(urls)) + "\n")
            open(os.path.join(outdir, f"{sslug}.md"), "w", encoding="utf-8").write("".join(parts))
            counts[(tslug, sslug)] = len(files)

    # Merge into manifest (preserve other topics when rebuilding just one)
    mpath = os.path.join(DATADIR, "schools.json")
    if only and os.path.exists(mpath):
        old = json.load(open(mpath, encoding="utf-8"))
        kept = [d for d in old.get("documents", []) if d["topic_slug"] != only]
        manifest_docs = kept + manifest_docs
        for d in old.get("matrix", []):
            if d["topic_slug"] != only:
                counts.setdefault((d["topic_slug"], d["school_slug"]), d["doc_count"])

    all_topics = sorted({d["topic_slug"] for d in manifest_docs})
    all_schools = sorted({d["school_slug"] for d in manifest_docs})
    manifest = {
        "generated": datetime.date.today().isoformat(),
        "description": "Charlotte private-school research manifest. Topics x schools x documents.",
        "schools": [{"slug": s, "name": pretty(s, SCHOOL_NAMES)} for s in all_schools],
        "topics": [{"slug": t, "name": pretty(t, TOPIC_NAMES)} for t in all_topics],
        "matrix": [{"topic_slug": t, "school_slug": s, "doc_count": c}
                   for (t, s), c in sorted(counts.items())],
        "documents": manifest_docs,
    }
    json.dump(manifest, open(mpath, "w", encoding="utf-8"), indent=2, ensure_ascii=False)

    # Rebuild docs index
    idx = ["# .claude/docs — Distilled Research Notes\n",
           "Consolidated, cheap-to-read markdown distilled from the raw PDFs in "
           "`source-material/`. One note per **school × topic**. Machine-readable "
           "manifest: `src/data/schools.json`.\n", "## Notes by topic\n"]
    for t in all_topics:
        idx.append(f"\n### {pretty(t, TOPIC_NAMES)} (`{t}/`)\n")
        for s in all_schools:
            if (t, s) in counts:
                idx.append(f"- [{pretty(s, SCHOOL_NAMES)}]({t}/{s}.md) — {counts[(t, s)]} docs")
    idx.append(f"\n\n## Data layer\n- `src/data/schools.json` — {len(manifest_docs)} documents "
               f"across {len(all_topics)} topics and {len(all_schools)} schools.\n")
    open(os.path.join(DOCS, "INDEX.md"), "w", encoding="utf-8").write("\n".join(idx))

    print(f"Rebuilt {len(counts)} school×topic notes, {len(manifest_docs)} documents "
          f"({'topic: '+only if only else 'all topics'}).")

if __name__ == "__main__":
    main()
