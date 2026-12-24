> **OLD, NOT IN FORCE (owner, 2026-12-24).** Follow `SM3_RUNBOOK.md`. Only the tool notes in §2 and §4 are still useful; the series D to G, the four slots and "never Instagram" no longer apply.

# Something Mysterious — daily 3 multi-part horror Shorts, Season 2, "Horror Toon 2.5D" (runbook "TOON25D")

**Owner's order (2026-12-24): THIS replaces `TWIST_AUTOMATION.md` / `AUTOMATION.md` for the daily run.** Four ORIGINAL series (2 to 19 parts each, the writer decides, see the length rule below) (bible: `scripts/series-season2.md`,
why people watch: `scripts/viral-analysis.md`, state: `scripts/season2-state.json`), one new part per series per day, YouTube Shorts only, through Zernio.
The animation is the owner's skill **`anthropic-skills:horror-toon-2-5d`** (template + tools are already in `pipeline/toon25d/`). **Never** use the old animation
(Horror Cinema Toon, `pipeline/cinema/sm.js`, `horror-cinema-toon` skill) and never make Season 1 Part 3+ (A "Kuan", B "Dudh ke packet", C "Mannat ka dhaaga" stopped after Part 2 — owner's order).
Do not retell the owner's four reference stories (Chappal / Sonu / Rajai / Keshav Kaka): only the *pattern* in `viral-analysis.md` is used (copyright / reused-content strike risk).

The owner (Luckey) speaks Hindi. Every message to him is short, plain Hindi (Devanagari). He wants everything automatic: never tell him to "do it yourself".

---

## Series length rule (owner, 2026-12-24, final wording — this OVERRIDES every "15 parts" / "8 to 15" in this file, in `series-season2.md` and in the task prompt)

The owner leaves the length of each series entirely to the writer: **any number of parts from 2 to 19** (more than 1, fewer than 20), whatever the story needs. Never pad a series, never end it before the story is resolved.
The 15 beats in `scripts/series-season2.md` are only the starting plan: merge neighbouring beats to end sooner, or add new beats (a new clue, a new reversal, a deeper family secret) to go longer, up to 19 parts.
- Decide the real length of a series as soon as the story shows its end, and at the latest before Part 6 for a shorter plan / before Part 12 for a longer one; write it into `scripts/season2-state.json` (`parts`, between 2 and 19).
  When you shorten or extend, keep the rule, the hidden truth and every clue-table promise consistent (every planted clue must still be paid), and write the changed beat list into `series-season2.md`.
- Different lengths are good: the series then end on different days, so the long 16:9 videos (§7) arrive one by one.
- The final part has no "Part N+1 kal": last line + end card `NAYI KAHANI KAL`. Tell the owner in the daily Hindi message how many parts each series has (when it changes) and when it will end.

## 0. Fixed settings

| What | Value |
|---|---|
| YouTube channel (Zernio account) | id `6b2c2453c3092d9856170c7e`, `platformUserId` `UCvZbA4OKJh421rCrl9EAPLg` — "something mysterious" (@something_mysterious21). Check with `list_accounts` (platform youtube) each run: must be `connected`, `needsReconnection: false`; otherwise stop and tell the owner |
| NEVER | Instagram, any other channel, channel `6b15cf595ead0a865d38bf66`, Metricool, Buffer, the "Wheels of Creativity" task / Learn-ai- repo |
| Slots (Asia/Kolkata) | **D 18:00, E 18:10, F 18:30, G 18:40** — one part of each series a day (owner's order 2026-12-24: 4 videos a day). No other slot unless the owner names a 5th series |
| Video | 1080x1920, 30 fps, **≤ 50.0 s in total (end card included)**, about −14 LUFS. Voice ≈ 38–44 s (95–105 spoken words) + end card ≈ 3 s |
| Never say / show | "follow", "subscribe", "like" (in voice, captions, end card, title, description). A COMMENT question is allowed (parts 3, 6, 9, 12) |
| Sounds allowed | only the 13 Mixkit library files (fetched into the git-ignored `pipeline/toon25d/sfx/`, **never `dark_opener`**), sounds made in code by the template's SFX kit, and the channel's own Speko voices (processed with ffmpeg). Nothing from films / games / other channels |
| Voices | Speko `audio_synthesize`, model `gemini-3.8-flash-lite-tts`, `constraints.allowedProviders.tts ["google-tts"]`, `intent {language "hi", region "IN", optimizeFor "accuracy"}`. One voice per speaker (`pipeline/cinema/voices.json`: `TANYA` = Leda for series D, `DADDU`, `DAADI`, `DADI_SCREAM`, `GEN_*`…; add a new key for every new speaker, clearly different from the others; narrators: D `TANYA`, E `ARYAN` (Puck), F `DEV` (Fenrir), G `KABIR`; if Speko rejects a voice name use another and note it in voices.json). The same role keeps the same voice in all 15 parts |
| Speko balance | `credits_balance_get`; a part costs ≈ $0.02–0.05. Below $1 still make today's parts and tell the owner |
| Language of captions | Hinglish (Roman letters), word by word, `*red*` for the scary words |
| Hosting | Zernio takes the video by public URL: `https://raw.githubusercontent.com/luckeychaudhary07/Something-mysterious-/main/videos/<date>/<file>.mp4` (needs `git push`) |

## 1. Start of every run (before spending anything)

1. `git pull`. Read `scripts/season2-state.json`, `scripts/scheduled.json`, this file, `scripts/series-season2.md` (the bible of the four series D/E/F/G), `scripts/viral-analysis.md`.
2. **GitHub write check** (once): `gh api repos/luckeychaudhary07/Something-mysterious-  --jq .permissions.push` must print `true`. If it is `false` the run cannot publish anything (videos are hosted on GitHub):
   send ONE `PushNotification` (Hindi, first sentence = "GitHub में Write इजाज़त नहीं है, इसलिए आज कोई वीडियो अपलोड नहीं हो सकती"; the owner must add the connected GitHub account as collaborator with *Write* in
   Settings → Collaborators, or reconnect the right account at https://claude.ai/customize/connectors) and **stop** (do not render, do not spend Speko credits).
3. **Verify yesterday**: `mcp__Zernio_MCP__list_posts` (load the schema with ToolSearch `select:`; `status` published / scheduled, `platform youtube`) and `get_post` for every `zernioPostId` of the previous day in
   `season2-state.json`: `status` must be `published` with `platforms[0].platformPostId`. Write the `videoId` into the state. If a post is `failed`/`partial` read `platforms[0].error` (or `show_failed_posts`), fix the cause,
   schedule it again for the next free slot and `PushNotification` the owner at once. Open `https://www.youtube.com/shorts/<videoId>` (WebFetch) and check it is PUBLIC (not locked private by YouTube): if private → tell the owner.
4. Zernio is the source of truth for what is scheduled: `list_posts` with `externalId` `sm-s2-<D|E|F|G>-p<N>-<date>` (and `status scheduled`). A part that already has a post is NEVER made twice.
5. Decide today's work, per series X in D, E, F, G: `N = done + 1` from the state (skip a series that is finished: `done` = its `parts`).
   **Date rule:** part N goes live on `max(today, date of part N-1 + 1 day)` and in a slot nobody else uses (check `list_posts` for that day). Every part ends with "Part N+1 kal", so a part is never on the
   same day as its predecessor. (2026-12-24: Season 1 Part 2 A/B/C occupy 18:00/18:10/18:30 that day, so the first Season 2 parts, Part 1 of D/E/F/G, go out on 2026-12-25.)
   **Exactly one part per series per run:** if `season2-state.json` lists a *pending* part for the series (made earlier, story folder in the repo, not scheduled yet — Part 1 of series D is pending since 2026-12-24),
   that pending part is today's part: rebuild its MP4 from the folder (no new voice, no new story, see "Rebuild" below), publish and schedule it, and do NOT make another part of that series today. Otherwise make part `N = done + 1`.
   (Production runs one day ahead of the slot: the run of day X makes the parts that go live on X+1, unless the date rule says later.)

   **Rebuild a part from its story folder** `pipeline/toon25d/stories/<id>/`: `ffmpeg -y -i vo.mp3 -ar 48000 -ac 1 vo.wav`; sound names = the unique names in the `SAMPLE_CUES.push([...,'<name>',...])` lines of `story.js`;
   `python3 pipeline/toon25d/build_page.py story.js page.html --sfx <names comma separated> --vo vo.mp3`; contact sheet check of 4 frames; `node pipeline/toon25d/render.js video page.html out.mp4 vo.wav`; verify as in §4 step 7.

## 2. Setup (fresh session)

```
pip install --break-system-packages soundfile numpy         # for tighten.py / mkvo.py
ls pipeline/toon25d/horror-toon-2.5d.html                    # the template is in the repo
which ffmpeg node; ls /usr/bin/google-chrome; node -e "require('playwright')"      # render tools
```
**Sound library (NOT in git: Mixkit license forbids redistributing the files):** fetch only the sounds the story needs with the artifact tool `mcp__claude-artifacts__read_file` on slug
`81289409-771d-4f3c-a885-f4542b9342db` (`paths: ["sfx/hit_drum.mp3", …]`; load its schema with ToolSearch `select:mcp__claude-artifacts__read_file`). The tool saves each file under a random name: copy each one to
`pipeline/toon25d/sfx/<name>.mp3` (that folder is git-ignored) by matching its uri. The list of sounds with their `hit` seconds and use is `pipeline/toon25d/manifest.json` (in git). **Never fetch / use `dark_opener`.**
Load the skill `anthropic-skills:horror-toon-2-5d` (Skill tool) and read it fully once; it is the owner's style guide. If it cannot be loaded, continue with this file (the template in the repo is the same
one) and say so in the final message. `pipeline/toon25d/` has: `horror-toon-2.5d.html` (the template, never edit its kit blocks), `build_page.py`, `render.js`, `caps.py`, `embed_sfx.py`, `manifest.json` (sound list),
`sfx/` (git-ignored, fetched as above), `stories/` (every finished story: `story.js` + timing files, **the best examples**).
Read `pipeline/toon25d/stories/2026-12-24-D01/story.js` completely before writing a story (a finished 44-second Part 1 with a courtyard set, a seated family row, wall clock, hanging bulb, a lane walk,
close-ups, a wet ghost man and a scare face) and the demo story inside the template.

## 3. The writing of a part (what makes it work — see `viral-analysis.md`)

- Source = the numbered beat N of the series in `series-season2.md` (+ its cast, clue table, rule). Write 95–105 spoken Hindi words (Devanagari), plain spoken Hindi, short sentences, simple words a village audience says,
  real domestic objects, a clock time, a sound word, the folk rule with its cost.
- Part shape: **0–2 s hook** (pay off the last cliffhanger in one line; Part 1 opens on the series hook line) / one-line recap in the narrator's voice (not Part 1) / ONE new beat / last ~8 s a cliffhanger that changes the
  meaning of the part / the last spoken line is "Part N+1 kal." (the narrator says "पार्ट N+1, कल।"). Parts 3, 6, 9, 12 end with the story's comment question (in the voice and on the end card) before "Part N+1 kal".
  FINAL part (Part 15, or the last part of a shorter series): no "next part": a last line + end card `NAYI KAHANI KAL`.
- Keep the clue-table promises (plant in the right part, pay in the right part). Re-read the previous part's last cliffhanger in `stories/<previous>/script_hi.txt` so nothing repeats or contradicts.
- Scary but clean: no gore, no real names/places of crimes, no copyrighted characters.
- Script file `script_hi.txt`: one line per speaker turn, `KEY: Devanagari text`. Dialogue lines are their own turns (own voice). Numbers as words ("नौ बजकर दस मिनट"). Never "फ़ॉलो / सब्सक्राइब / लाइक".
- **Long-video-ready audio (owner's order 2026-12-24: when a series is finished, one full 16:9 video of the WHOLE series goes on YouTube, see §7).** The voice-over of every part is built so it can be played
  one part after the other WITHOUT a cut: (1) the story lines of a part (the new beat, the dialogue, the cliffhanger) are `scope: "core"` and must read as one continuous narration that picks up exactly where the previous part's last core line
  stopped; (2) anything that only helps a stand-alone Short — the one-line recap at the start of Parts 2-15, the comment question of Parts 3/6/9/12 and the closing "पार्ट N+1, कल।" — is its OWN clip (own speaker turn, never glued to a story line)
  and is marked `"scope": "short"` in that part's `manifest.json`; (3) the same speaker keeps the same voice in every part (already a rule); (4) never mention "Part N" or "kal" inside a core line.
- Keep every raw clip: after `mkvo.py` copy each Speko clip as 96 kbit mono mp3 to `<story folder>/clips/NN-<WHO>.mp3` and add `"clip": "clips/NN-WHO.mp3", "scope": "core"|"short"` to the entry of `manifest.json`
  (`mkvo.py` ignores the extra keys). Part 1s made on 2026-12-24 (D01/E01/F01/G01) have their clips stored, and the closing "पार्ट दो। कल।" is still the tail of their last clip: cut it at the word "पार्ट" using `stt.json`.
- Self-edit once: read it as the viewer: does the first line stop the thumb? is there one new wrong detail per 4–5 s? does the cliffhanger make them want tomorrow?

## 4. Make each part (work in `/home/claude/cinema/<series><NN>/`, e.g. `d02`)

1. **Voice.** For every turn call `mcp__Speko__audio_synthesize` with that speaker's `voice` + `instructions` from `voices.json` (merge consecutive turns of the SAME speaker into one call, but keep every quoted line of
   another speaker separate). The answer is huge, so the tool saves it to a file ("Output has been saved to …"): `python3 pipeline/cinema/getvo.py <that file> segNN.wav` (24 kHz mono) and note the `synthesis_id`
   (`grep -o 'synthesis_id[^,]*' <file>`). A very short clip comes back inline: its wav is in the `…/mcp-Speko-blob-….wav` file named in the answer, copy that.
   A counting / chanting segment with long gaps: `python3 pipeline/tools/tighten.py segNN.wav 0.18 1.15` (output `vo.wav`; rename it) and cut it with `ffmpeg -t` after the words you keep.
   `manifest.json` = `[{"who":"TANYA","wav":"s01.wav"}, …]` in story order →
   `python3 pipeline/cinema/mkvo.py manifest.json pipeline/cinema/voices.json raw.wav offsets.json 0.15` → `python3 pipeline/tools/tighten.py raw.wav 0.4 1.0` → `vo.wav`, `vo.mp3`.
   **`ffprobe vo.wav` must be ≤ 44.5 s**; if longer cut words (never faster than 1.1x, never 1.2x) and redo only the changed clips.
2. **Caption timings.** For every clip that holds more than one caption line: `mcp__Speko__audio_transcribe` (`synthesis_id`, `language hi`, `word_timestamps true`) → `stt.json` = `{"<clip index>": [[start_ms, end_ms], …]}`
   (one pair per word the transcript returned; the transcript may differ from the script — it does not matter, you cut by those word indexes). `lines.json` = `[{"seg": <clip index>, "w0": .., "w1": .., "cap": "Hinglish *red*"}, …]`, one entry per caption
   (≤ 7 words, wrapped by the template). Then `python3 pipeline/toon25d/caps.py raw.wav offsets.json stt.json lines.json vo.wav caps.json 0.4 1.0` (same cap/tempo as tighten) → `caps.json` (`D_voice`, `caps`, `clips`).
   The `D_voice` + 3.2 s is `TL.D` (≤ 48 s).
3. **Story block** `story.js` (replaces everything from the `DEMO STORY` comment down to the end of `function scoreSound`, see `build_page.py`): copy the newest `story.js` of the SAME series as the starting point (same cast
   constants = same look for the same character in all parts; new look only for a new character; the first part of a series defines the cast), then change `TL` (cuts at caption boundaries, scare time), `TITLE` (first shot only,
   Part 1: `l1 'PART 1'`, later parts `l1 'PART N'`, `l2` the series title), `CAPS` (paste from `caps.json`), `RULES` (chips for rule moments, else `[]`), `END`, `SAMPLE_CUES`, the scene functions, `SCENES`, `CUTS`, `scoreSound`.
   - `END`: `{ t: <last voice end + 0.2>, kicker: 'AGLA PART', l1: 'PART N+1:', l2: '<3–4 word teaser>', btn: 'KAL SHAAM 6 BAJE' }` (E: `'KAL SHAAM 6:10'`, F: `'KAL SHAAM 6:30'`). Parts 3/6/9/12: `kicker: 'COMMENT MEIN BATAO'`, `l1/l2` = the question in two short lines, `btn: 'PART N+1 KAL'`. Part 15: `kicker: 'NAYI KAHANI'`, `l1: 'NAYI KAHANI'`, `l2: 'KAL'`. **Never `FOLLOW KARO`.**
   - Picture must match what is said and be a place the viewer can read: inside the house vs outside, the right object on the right word (clock on "9:10", the bulb on "bijli", the gate on "phatak"). New picture every 2–5 s,
     camera always moving (`camAt`), parallax layers (sky d≈10, far houses 3, wall 1.2, props 1, floor 0.7, people 0.7, foreground negative), a hard cut mostly, a fade for time jumps, whip for sudden action,
     ONE scare (glitch + flash + face) at the cliffhanger. People and action between y 120 and y 1000, because the captions sit at y 1120 (the courtyard set in D01 is shifted up with `DY` for that reason).
   - Speaker on screen: when someone speaks show his mouth open / his face; the ghost's line on the ghost; the narrator's lines on the narrator or on what she describes.
   - Characters sitting on the floor: `pose 'sit'`, eyes `'shut'` when they must not look; walking: `pose 'walk'` with `ph` driven by position. New draw pieces (a new ghost, a train, a kite, a temple…) are written in the story file in the same ink-outline language
     and, if useful again, copied into the next story (the owner wants the kit to grow; do NOT edit the template's kit blocks).
   - Sound (`scoreSound` + `SAMPLE_CUES`): a quiet bed, a few sounds that match what is seen, crickets stop when the power goes, clock ticks, one scare hit (`hit_drum` at `hitAt 0.03` + stamp/boom), a soft final chord.
     Use 2–5 library sounds (`manifest.json` has `hit` times, uses, gains) and at most one library bed. With a voice-over: background ≥ 8 dB under the voice except for the scare (check in step 6).
4. **Build the page**: `python3 pipeline/toon25d/build_page.py story.js page.html --sfx hit_drum,graveyard_wind,… --vo vo.mp3` (embeds the sounds and the voice; every embedded sound needs a cue in `story.js`).
5. **Contact sheet and LOOK at it (Read the PNG)**: `node pipeline/toon25d/render.js sheet page.html sheet.png t1,t2,…` (8 times per sheet, at least one per shot plus the scare and the end card, 2–3 sheets).
   Check: no caption over a face or an important object, titles fit, the family/people read correctly (sitting, eyes), nobody cut by the frame edge, scene = what is said, the scare frame, the end card. Fix `story.js`, rebuild, re-check.
6. **Sound check by levels** (you cannot listen): `node render.js fx page.html fx.wav` then compare 2-s RMS of `vo.wav` against `fx.wav × 0.7`: `fx − voice` should be −8 dB or lower except in the 1–2 s of the scare; lower the offending gains in `scoreSound`/`SAMPLE_CUES` and re-check.
7. **Render**: `node pipeline/toon25d/render.js video page.html out.mp4 vo.wav` (≈ 1 minute; `CRF` env, default 22; run in the background and poll `render.log`). Verify with `ffprobe` + `ffmpeg -i out.mp4 -af ebur128=peak=true -f null -`:
   1080x1920, 30 fps, h264 + aac, **duration ≤ 50.0 s**, integrated loudness −14 ± 1 LUFS, true peak ≤ −1.0 dBFS, file ≤ ~12 MB. If longer than 50 s: cut words, re-do from step 1 for the changed clips.
8. **Keep the story** in the repo: `pipeline/toon25d/stories/<YYYY-MM-DD>-<series><NN>/` with `story.js`, `script_hi.txt`, `caps.json`, `stt.json`, `lines.json`, `manifest.json`, `offsets.json` and `vo.mp3` (the next runs learn from it and can re-render without new voice cost).

## 5. Upload + schedule + record

1. `videos/<YYYY-MM-DD>/<NN>-<series>-p<NN>.mp4` (date = the day it goes live; e.g. `videos/2026-12-25/01-D-dus-minute-p01.mp4`), commit, `git -c push.negotiate=true push origin HEAD:main`
   (if the push is rejected with 403 → `PushNotification` as in §1.2, keep going with the rest of the preparation, schedule nothing). `curl -sI <raw URL>` must be HTTP 200 before scheduling.
2. Schedule with `mcp__Zernio_MCP__create_post` exactly as `TWIST_AUTOMATION.md` §4.2 step 2 (body template, no `profileId`, no `publishNow`, `platformOptions` for YouTube, `visibility public`, `categoryId 24`, `madeForKids false`),
   `scheduledFor "<date>T18:00:00"` (D) / `T18:10:00` (E) / `T18:30:00` (F) / `T18:40:00` (G), `timezone Asia/Kolkata`, `externalId "sm-s2-<D|E|F|G>-p<N>-<date>"`. Check the answer: `status scheduled`, `scheduledFor` = 12:30Z / 12:40Z / 13:00Z / 13:10Z.
3. YouTube text (Hinglish, title ≤ 100 chars counting an emoji as 2; no follow/subscribe/like anywhere):
   - title: `<hook of the part in Hinglish> 😨 | <Series title> Part N #shorts`
   - description: hook line 😨 / 2 lines that tease this part without the cliffhanger / `Part N+1 kal shaam <slot> baje.` / `💬 <comment question of the story> Comment mein batao.` (every part, not only 3/6/9/12) / hashtags
     `#horrorstory #hindihorror #bhootkikahani #horrorshorts #scarystories #somethingmysterious #<seriestag> #shorts`
   - tags: `horror story, hindi horror, bhoot ki kahani, horror shorts, scary stories, something mysterious, <series title>`
4. Record: `scripts/season2-state.json` (`done` +1, `zernioPostIds[<N>]`, `videoIds[<N>]` filled next morning from `get_post`), `scripts/scheduled.json` (`{date, slot, title, videoId:null, zernioPostId, file, series, part}`, drop entries older than ~10 days),
   commit, push.
6. Never delete a video file whose post is not yet `published`. Videos older than 14 days may be removed in one commit (the story folders stay).

## 6. If something fails

Never skip the whole day for one problem: finish and schedule every part that is ready; the missing one is made the next day (the date rule then pushes its successors). Retry a failed Zernio call once; a 400 means read the error and fix the body.
If `horror-toon-2-5d` or the template cannot be used, stop and tell the owner (do NOT fall back to the old animation silently). Never post to Instagram or another channel.
End the run with a short Hindi message: what was scheduled (series, part, time, title), what happens in the next part of each series (one line), Speko balance, any problem (PushNotification only when the owner must act or something failed).


## 7. The long 16:9 video of a finished series (owner's order 2026-12-24 — build it step by step, do not skip the rules)

**Goal:** when all parts of a series are out, ONE full-screen 16:9 (1920x1080) video of the whole story goes on YouTube (not a Short) with its own thumbnail, title, description and tags. Series D/E/F/G all started on 2026-12-25, so
the last part of a 15-part series goes live on 2027-01-08 (a shorter series ends earlier, so the long videos arrive on different days) and the first long videos are due from 2027-01-09. **Timing (owner, 2026-12-24): the long video goes on YouTube the DAY AFTER the series ends** — i.e. the day after its last part's Short goes live (`last part date + 1 day`), at **19:30 IST** (after the 18:00–18:40 Shorts). Because series have different lengths they end on different days; if two end on the same day, put the second at 20:30 IST. New series that start later should be staggered so they do not all end on the same day.
**Rules from the owner:**
- It is NOT the 9:16 video turned into 16:9 (no crop, no letterbox, no blurred sides, no stretching). Every scene is staged again for the wide frame, in the same Horror Toon 2.5D animation style, with the same cast, voices and story.
- Audio is NOT made again: the Speko clips of every part (`clips/`, `scope core` only, all parts in order) are joined with `mkvo.py`-style leveling and short gaps (0.3 s, 0.8 s at a night/day break) so the series plays on as one continuous story. One continuous sound bed (made in code,
  library sounds only as in §0) runs across the whole video; the scare hits stay where the story has them.
- Length ≈ 5–11 minutes (parts x ~30–35 s of core narration + the quiet shots between). No "Part N kal", no end card per part; one closing card at the very end (the next series' name, never follow/subscribe/like).
**How (plan, to be built and tested once, then repeated per series):**
1. The template has a portrait stage (720x1280). A landscape build needs a landscape stage (1280x720, rendered at 1920x1080) in `pipeline/toon25d/` (copy the template to `horror-toon-2.5d-wide.html`, change only the canvas size, `W/H`, the camera helpers' centre and the caption/end-card/title positions; the style kit stays). Each part gets a
   `story_wide.js` next to its `story.js`: the same beats and the same timings (`TL`), but every shot recomposed for 16:9 (people side by side, panoramic sets, camera trucks along the room), captions one line at the bottom (CAP_Y near 940), no rule-chip/end card of the Shorts.
2. The `story_wide.js` of a part is written one or two days after its Short (a second scheduled task does it, 4 parts a day), so all 60 are ready by the end of the series. Keep each in `pipeline/toon25d/stories/<id>/`.
3. Assembly at the end of a series: join the `story_wide.js` scene lists of all parts (one `TL` per part, offsets from the joined audio), render in chunks of ≤ 3 minutes (`render.js video` per chunk, `CRF 24`), concatenate with ffmpeg, check duration, 1920x1080, ~-14 LUFS, true peak ≤ -1 dBFS, size ≤ ~90 MB (GitHub files must stay under 100 MB).
4. Thumbnail: 1280x720 PNG made from the series' strongest frame (the scare or the rule card) with the series title in big yellow/red Nunito, rendered with the same template. Title ≤ 100 characters (Hinglish hook + series name + "Full Story"), description (hook, the story in 4 lines without the ending, chapter timestamps for the 15 parts, comment question), tags, `categoryId 24`.
5. Upload by Zernio `create_post` with the public raw URL, `mediaItems[0].thumbnail` = the raw URL of the thumbnail, `platformOptions` title / visibility public / `madeForKids false`, a normal (not "#shorts") title; check `list_accounts` `youtubeLongUploadsStatus` is `allowed`. The owner confirmed on 2026-12-24 that the channel is phone-verified, so custom thumbnails work; after the video is published check that the thumbnail really shows (get_post / the YouTube page) and tell the owner only if it was ignored.
**Preview, not a gate:** when a long video is scheduled, send the MP4 to the owner (SendUserFile) and a short Hindi message ("यह शेड्यूल हो गई है, रोकना हो तो बताओ"); do NOT wait for an answer, the upload happens at the scheduled time anyway (the owner wants it automatic).
**Second scheduled task "16:9 builder" (owner agreed 2026-12-24)** does §7 every day at 12:37 IST, after the 08:47 task has finished the day's Shorts:
- Phase A (once): until the file `pipeline/toon25d/wide/READY` exists, build and test the wide stage + `story_wide.js` for D01 (steps 1), look at the contact sheets, render the D01 wide scene and send it to the owner as a sample, then create `wide/READY` and push.
- Phase B (every run): build the `story_wide.js` of every part whose Short story exists but has no wide version yet (oldest first, up to 4 per run, each checked with contact sheets), commit + push; record in `scripts/season2-state.json` `series[].wide_done` (list of part numbers).
- Phase C (every run): for a series whose last part is scheduled and whose `wide_done` covers all parts and has no `long` post yet: assemble, render, make the thumbnail, schedule on Zernio for `last part date + 1 day` 19:30 IST with `externalId sm-s2-<series>-long-<date>`, record it in the state (`series[].long = {zernioPostId, date}`) and `scripts/scheduled.json`, push.
- If a series' long video cannot be ready in time, say so in the Hindi message and publish it as soon as it is ready; never publish a Short-format file as the long video.

### §7 tooling notes (built 2026-12-24, Phase A done)
- Wide template: `pipeline/toon25d/horror-toon-2.5d-wide.html` (1280x720, CAP_Y 668, CAP_PX 38, title/end card repositioned; kit untouched). Build: `python3 pipeline/toon25d/build_page.py stories/<id>/story_wide.js page.html --template pipeline/toon25d/horror-toon-2.5d-wide.html --sfx ... --vo <core audio mp3>`.
- `render.js` now reads the canvas size from the page (portrait 1080x1920, wide 1920x1080; sheet tiles 3 per row for wide).
- `story_wide.js` example: `stories/2026-12-24-D01/story_wide.js` (same TL/CAPS as the Short minus the "Part N kal" caption and rule chips; `RULES = []`, `END = null`; people at FY 585 with scale ~1.1, captions below y 650; kit pieces copied from story.js). Cast stays at y <= 640 so captions at 668 are clear.
- State: `series[].wide_done` = list of part numbers that have a `story_wide.js`.
- Phase B note (2026-12-24): wide stories keep the Short's cut times; their `TL.D` ends with the voice (no end card). Phase C must re-time them onto the joined core audio (drop recap span at the start of Parts 2+, trim "Part N kal" tails: E01 and F01 core clips still hold the spoken "Part 2 kal" tail, cut it using stt.json; F01 manifest marks the "Part 2" DEV clip core but it is short).
