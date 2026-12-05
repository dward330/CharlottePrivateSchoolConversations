# Episode craft: sounding like a real show, and fixing a take

Applies to every episode of *Charlotte Private School Conversations*: `/admissions-episode`,
`/learning-support-episode`, `/cup-episode` and any episode built by hand (such as the
eleven-school NC admit-rate episode, `reports/nc-admit-rates/build.mts`). It sits beside the
three hard rules in CLAUDE.md's *Podcast episode standard*; read both before writing or
revising a prompt.

Two standing rules from the user (2026-12-04):

1. **Every episode sounds like a real show.** A take that gets every figure right but plays
   as a recital of numbers is not done. Accuracy is the floor, not the goal.
2. **Fix a near-final take by editing the audio, not by regenerating.** When one or two
   lines are wrong, cut them from the audio. A new take puts every verified figure back to
   chance.

Both were learned on the NC admit-rate episode, which took six takes. Take 1 had the feel
and invented nine counts. Takes 2–4 fixed the counts and went flat; take 4 was accurate
but read as a list. Take 6 had both, and one wrong sentence was cut from its audio.

## 1. What makes it sound like a show

These are the prompt levers that produced take 6. Check every prompt against them before
handing it over, and judge every transcript on them as well as on its facts.

- **Give the hosts a relationship, not only a tone.** "Curious, quick, a little
  competitive with each other, the feel of two friends going through results night" worked.
  "Two warm hosts" alone gave a reading.
- **Let them explain how a number works, in everyday words.** Take 6's tug of war for a
  pooled rate and shopping cart for admitted versus enrolled were its best moments.
- **Never let them explain why a school or university shows a pattern.** That is where
  the invented claims came from: "musical chairs, the other chairs completely empty" (take
  3), "engineering job versus liberal arts" and "kids who want to live near the beach"
  (take 5). The prompt line that held: *explain in everyday words how a number works …
  never explain why a school or university shows a pattern.*
- **Give them a game.** A host guessing before the reveal, and teasing about the guess,
  carried two segments.
- **Leave room to react.** A short pause to react after each section. Do not script what
  they should say in it: a scripted "breather" was announced aloud.
- **Do not make them read a second figure after every row.** Take 4 read an enrolled count
  after each school and doubled the density. Save a secondary figure for its own beat.
- **Never put a phrase in the instructions that the hosts can copy aloud.** "In passing",
  "one-year list", "breather", "stop", "bit", "segment" and "lightning round" were each read
  aloud in some take. Name the behavior without a quotable phrase, and list such words as
  ones never to say.
- **Restate in the prompt any figure a take invented.** Take 1 invented nine five-year
  counts; listing those nine figures verbatim in the prompt stopped it in every later take.

## 2. Judging a take

Check claims against the source PDF (`pdftotext -layout`, then grep), as each skill says.
Then judge the sound separately:

- Does it play as conversation, or as a list read in turns?
- Are numbers explained, or only stated?
- Did any instruction get read aloud?
- Is every guess at *why* said as a take, and is it a guess the figures cannot contradict?

**Compare takes, never assume the newest is best.** Take 3 was worse than take 2 on facts,
and take 5 was worse than take 4.

## 3. Fixing a take: audio edit first

When a take is good except for a line or two, **offer to cut those lines from its audio**
before writing a new prompt version. Regenerate only when the defects are spread through
the episode or the cut would leave a gap the listener can hear.

The method uses only tools macOS already has:

1. **Find the line.** Estimate its position from the word count in the transcript, then
   ask the user to scrub the file (it is in `~/Downloads`) and give the start and end times.
   Confirm which words the start time marks: on the first edit it marked the sentence
   before the one meant, and the cut took one extra line.
2. **Convert to AIFF**: `afconvert -f AIFF -d BEI16 in.m4a out.aif`. WAV output is
   `WAVE_FORMAT_EXTENSIBLE`, which Python's `wave` module cannot read; use `aifc` and
   byteswap the samples.
3. **Map the pauses.** An RMS strip in 20–50 ms windows (quiet below about 300) around the
   given times shows where speech stops. Snap both edges into pauses, ideally at a change of
   speaker. Cut a host's reaction to the removed line along with it.
4. **Splice** in Python with a crossfade of about 12 ms, so the join does not click.
5. **Encode** with `afconvert -f m4af -d aac -b 128000` to a new file named
   `… (edited).m4a` beside the original. Never overwrite the original.
6. **Check the join** from a transcript of the edited file: no clipped word, no stray
   fragment, and the line before and after still make sense together.

Two dead ends, so nobody retries them: `brew install ffmpeg whisper-cpp` builds Rust and
LLVM from source on this machine (Homebrew lives in `/usr/local` on an Apple Silicon Mac),
which takes over an hour, and the macOS Speech framework aborts when called from a
command-line binary. Neither is needed.
