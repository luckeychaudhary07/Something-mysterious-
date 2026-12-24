> **OLD, NOT IN FORCE (owner, 2026-12-24).** Follow `SM3_RUNBOOK.md`. Do not run anything from this file.

# Something Mysterious — daily 3 horror series episodes (automation runbook)

**NEW MODE from 2026-12-13 (owner's order):** the channel now publishes **SERIES**. Every story is a scary twist story with a very
frightening ghost (chudail, backwards feet, the 5th roti, a voice from under the floor, someone standing outside, a child calling from
outside, a preta on the peepal, Baba who comes to smoke the hukka ...), told in **5–6 episodes** (parts). Every series has a
**HAPPY ENDING** in its last part: the hero escapes AND the ghost gets *mukti*, or is killed, or is driven off by the **Hanuman Chalisa**,
or **Ganesh ji's grace** saves him (use one or more). The horror stays strong all the way; the relief comes only in the final part.
Each run makes **3 new episodes** and schedules them on **YouTube Shorts AND Instagram Reels** (owner, 2026-12-13: both platforms again) at **7:00, 7:10 and 7:20 PM IST**
of the same day, through Buffer. A 6-part series therefore takes 2 days (parts 1–3, then 4–6); a 5-part series: 3 + 2, and the
next series' part 1 fills the 3rd slot. Style: **Horror Cinema Toon** (since 2026-12-08). The **sound is much louder and richer
than before** (§3 step 7). Quality comes first: take as long as needed, but every episode must be scheduled before 7:00 PM IST.

The owner (Luckey) speaks Hindi. Any message to him is in short, plain Hindi (Devanagari).

---

## 0. Fixed settings (do not change without the owner)

| What | Value |
|---|---|
| Buffer organization | `6b130227ac328e2006711183` ("My organization") |
| YouTube channel ("something mysterious") | `6b15ceed5ead0a865d38b127` |
| Instagram ("something_mysterious21") | `6b15ced05ead0a865d38af5d` — used again (owner, 2026-12-13: both platforms) |
| NEVER post to | `6b15cf595ead0a865d38bf66` (luckey_techlab) |
| Slots (Asia/Kolkata) | 19:00, 19:10, 19:20 on YouTube AND Instagram |
| **YouTube limit** | Buffer refuses more than **3 YouTube posts per calendar day**. The owner's rule: whatever does not fit goes to YouTube on the next day(s) — see §4.2 (YouTube queue) |
| Animation | skill **`anthropic-skills:horror-cinema-toon`**, format **9:16**, plus the channel add-ons `pipeline/cinema/sm.js` |
| Voice | Speko `audio_synthesize`, Google **Charon**, model `gemini-3.8-flash-lite-tts`, `constraints.allowedProviders.tts: ["google-tts"]`, `intent: {language: "hi", region: "IN", optimizeFor: "accuracy"}` |
| Character voices | **From 2026-12-14 every speaking character has his OWN voice** (owner's order, so viewers stay engaged): the narrator stays Charon, others from `pipeline/cinema/voices.json` (Daadi = Kore, Baba = Puck pitched down, ghost woman Kamla = Aoede whisper + echo, ghost child = Zephyr pitched up + echo, preta = Puck very low growl). All Speko `audio_synthesize`, google-tts, same model/intent. Built with `pipeline/cinema/mkvo.py` — see §3a. A new series keeps the same voice for the same ROLE and gives each new character a clearly different voice/fx (add them to voices.json) |
| Voice speed | natural **1.0x**. Only if a short would pass 120 s, use 1.1x. **Never 1.2x.** |
| AI label | **off** everywhere: YouTube and Instagram `isAiGenerated: false` |
| End card | `smEnd(...)` from `sm.js`: question, `COMMENT KARO`, red `+ FOLLOW KARO` button, `SOMETHING MYSTERIOUS` — never "subscribe" |
| Captions in video | **Hinglish** (Roman letters), word by word, `*red*` scary words |
| Sounds | **Horror, not noisy** (owner, 2026-12-07: the background was too noisy, esp. at the start). Only monetization-safe audio: (1) the channel's OWN beds made in code by `pipeline/cinema/own_sfx.py` (`sm_dark_bed`, `sm_tension_bed`); (2) the 14 **Mixkit** sounds of the owner's SFX library (artifact `81289409-771d-4f3c-a885-f4542b9342db`; Mixkit Free License: commercial/monetized YouTube allowed, no credit); (3) the engine's synth sounds. **Never** `dark_opener` (a Pixabay music track — Pixabay tracks can carry Content ID claims), never clips from myinstants or other soundboards, games (Granny etc.), films or channels. Cue them in `sound.json`, mix with `sfxmix.py` (voice on top, beds ducked, −14 LUFS). Never commit library mp3s to git |
| Series | `scripts/series-NNN.md` holds the plan of each series (6 parts, cast, cliffhangers, the happy ending). Cast and look stay the SAME through a series, a NEW series gets a new cast/village. Every part: a new scare image, exactly ONE `HS.scare`, an end card with the cliffhanger question and "Part N kal." (the last part: announce the next series). |
| Speko budget | check `credits_balance_get`; if below $1, still make today's shorts and tell the owner in the final message |

Voice `instructions` template (adapt the character lines per story):
> Hindi horror-movie trailer narrator: deep, dark, suspenseful and gripping, with tension in every line. Keep a steady, fairly brisk storytelling pace (about 170 words per minute) like a YouTube Shorts horror narrator: short pauses only, at most half a second at '...'. Drop to a tense hush on the scary lines. *(one sentence per special voice: ghost line cold whisper, old man raspy, etc.)* The final two sentences in a normal, friendly narrator tone.

Send the script text with the `[tags]` removed (they would be spoken). Keep "Something Mysterious" in Latin letters.
The `speed` parameter is ignored by this voice; pace is fixed afterwards with `tighten.py`.

---

## 1. Setup (fresh session) — do §2's "how many are left" check before this

1. Load the skill **`anthropic-skills:horror-cinema-toon`** with the Skill tool and read its SKILL.md fully.
2. `SKILL_DIR=<the skill's "Base directory"> bash pipeline/cinema/setup.sh` → `/home/claude/cinema/sk` (engine copy),
   `/home/claude/cinema/sm.js`, `tighten.py`, `sfxmix.py`, folder `sfx/`. Below, `SK=/home/claude/cinema/sk`.
   **Sound library** (not in git, license): artifact `read_file` on slug `81289409-771d-4f3c-a885-f4542b9342db` with
   `paths: ["manifest.json", "sfx/haunted_orchestra.mp3", "sfx/hit_drum.mp3", "sfx/terror_transition.mp3",
   "sfx/horror_swish.mp3", "sfx/zombie_gasp.mp3", "sfx/radio_static.mp3", "sfx/wolf_howl.mp3", "sfx/graveyard_wind.mp3",
   "sfx/wolves_forest.mp3", "sfx/trailer_sweep.mp3", "sfx/dragon_growl.mp3", "sfx/monster_laugh.mp3", "sfx/zombie_growl.mp3", "sfx/blood_pop.mp3"]`.
   The tool saves each under a random name: copy each to `/home/claude/cinema/sfx/<name>` by matching its uri.
   (`setup.sh` also builds the channel's own beds `sm_dark_bed.mp3` / `sm_tension_bed.mp3` there with `own_sfx.py`, ~1 min.)
3. Read before writing any story: `$SK/examples/demo.js` + `demo.txt`, the channel example
   `pipeline/cinema/stories/2026-12-08-01/story.js` + `sound.json` + `script.txt` (a finished short: hospital, sitting son, nurse, scare, end card),
   and the newest story in `pipeline/cinema/stories/`. Search `$SK/examples/hospital-mystery.js` for staging ideas.
   Match that quality and structure.

## 2. How many to make today, and which episodes

- `done` = number of entries in `scripts/status.json` whose date is today. **Make `3 − done` episodes.** If that is 0, today is
  finished — stop here, change nothing, end the run with one short line.
- Episodes come from the **current series**: `scripts/series-NNN.md` (the newest one) lists the parts; `status.json` records
  `"series-001#N": "<date it goes live>"` (series 1 parts 1–3 are recorded as `series-001#1..3`). Make the next parts not yet in
  `status.json`, in order (part 4, 5, 6 ...).
- When a series has fewer than `3 − done` parts left, **write the next series bible first** (§6: `scripts/series-NNN+1.md`, new cast,
  village and ghost, 5–6 parts, happy ending; commit it), then fill the remaining slots with its part 1, 2 ... Parts must go out in
  order, never skip or reorder.
- The old standalone queue `scripts/youtube_queue.json` (shorts of 2026-12-09) is **paused**: do not schedule from it while series
  are running; leave the file untouched. Old `backlog-001.md` scripts are no longer used.
- Reuse a series' cast constants exactly in every part (series 1: `AMAN DAADI BAABA KAMLA BALAK PRETA` in `sm.js`); put each new series'
  cast and props into a new `KIT SERIES N` block of `sm.js`.

## 3a. Multi-character voice-over and ghost voice effects (new, owner's order 2026-12-13)

Write the Devanagari script as a list of **segments**: one segment = one speaker (`NARR` for the narrator, or a character key from `voices.json`),
each line of dialogue that the story shows in a character's mouth (Daadi's warning, Baba's riddle, the ghost's whisper, the child's call, the preta's growl) is its OWN segment.
1. For every segment call Speko `audio_synthesize` with that character's `voice` and `instructions` from `voices.json` (+ `model gemini-3.8-flash-lite-tts`,
   `constraints.allowedProviders.tts ["google-tts"]`, intent hi/IN/accuracy). Save each result with `getvo.py <result file> segNN.wav` (24 kHz wav).
   Keep the narrator's own sentences long (one segment per paragraph) and only cut out the quoted lines. Keep each `synthesis_id`.
2. `manifest.json` = `[{"who":"NARR","wav":"seg01.wav"},{"who":"DAADI","wav":"seg02.wav"}, ...]` in story order, then
   `python3 ../mkvo.py manifest.json ../voices.json raw.wav offsets.json` → `raw.wav` (each character's fx chain applied, levelled, 0.3 s between clips) + `offsets.json`.
3. Word times: Speko `audio_transcribe` each segment by its `synthesis_id` (language hi, `word_timestamps true`), add the segment's `start` from `offsets.json`
   to every word time, write all words in order to `stt.txt` (`start_ms end_ms`), then `tighten.py raw.wav 0.5 1.0` and `stt_words.py` exactly as before.
   (If a segment's word count differs from the script, fix by hand as before.)
4. The picture must match the voice: when a character speaks, show that character talking (`talk`), and on ghost lines the ghost's face or a dark close-up.
5. **Ghost voice effects** ("very ghostly" moments: whispering "bhookh... bhookh...", a lori from under the floor, a child laughing or calling "Aman bhaiya", a growl):
   Speko has no sound-effect generator, so make them from Speko voices: synthesize the short line with the ghost's voice (Aoede/Zephyr/Puck + the `instructions` of
   that character, or even more extreme: "whispering, trembling, barely audible"), process it with ffmpeg (`aecho`, `asetrate` pitch shift, `areverse` for a backwards
   whisper, `tremolo`, `lowpass`), export it as `../sfx/gv_<name>.mp3` and cue it in `sound.json` like any library file (gain 0.5–0.9, placed on the visible moment).
   All other horror sounds (heartbeat, creaks, scrapes, drones, rumble, wind) are made by us in code (`own_sfx.py`, the engine's `HS.*`/`SND.*`; add new generators there).
   Only own/own-voice sounds and the 14 Mixkit library files — nothing from films, games or other channels.

## 3. Make each episode (work in `/home/claude/cinema/dNN/`, NN = 01..03)

1. **Voice.** `script_hi.txt` = the story text (Devanagari, no `[tags]`). **Multi-character: follow §3a** (narrator + a separate voice per character). Single voice only for a story with no dialogue. Result → `raw.wav`.
   `python3 ../tighten.py raw.wav 0.5 1.0` → `vo.wav` + `vo.mp3` (pauses ≤ 0.5 s, speed 1.0; if > 120 s rerun with `1.1`).
2. **Captions.** `script.txt` = the same story in **Hinglish** (Roman letters), **one spoken phrase per line** (split wherever the
   narrator pauses), ending in `. ? ! ,`. `*Stars*` make a word red (names, the impossible detail, the twist).
   `python3 $SK/scripts/words.py script.txt words.json --audio vo.wav --tail 1.5` — it prints each line's time; compare with the
   voice (`ffmpeg -i vo.wav -af silencedetect=noise=-38dB:d=0.25 -f null -`) and join/split lines until the boundaries match.
   Word-exact alternative (used 2026-12-08, better): Speko `audio_transcribe` (language hi, `word_timestamps: true`) on the raw voice URL right after
   synthesis, write one `start_ms end_ms` line per script word to `stt.txt` (fix count differences by hand, no stand-alone "—" in script.txt), then
   `python3 <repo>/pipeline/cinema/stt_words.py raw.wav stt.txt script.txt vo.wav words.json`.
3. **story.js** (shape of the channel example): cast constants with a NEW look per story (`fit`, `hs`, colours, extras — never
   reuse the last lead), sets (`KAMRA`, `GAON`, hospital sets, or a new cached `LAY` set), scene functions `S.name = (c,t,a,b)`,
   `SHOTS`, `scoreSound(k)`. Every moment cued with `at('spoken words', a)`. Rules that matter most:
   - **Sitting** — always use `SIT.chair` / `SIT.bed` / `SIT.berth` from `sm.js` (`{...PERSON, ...SIT.chair, x, y, ...}`) and draw the
     seat (`chairS`, `deskS`, charpai, berth) under the hips. Thighs level, feet on the floor in front. Never `hip: [0, 40]`-style
     standing-sits. At a desk: chair preset + `lean: 0.1–0.14` + hands on the desk top. Falling from a chair: blend from the
     sitting pose (see SKILL.md "Falling").
   - **Framing (9:16)** — key action within x 560–1360; nobody cut in half by the frame edge except while entering/leaving;
     text labels at the top (y −90 / −20), never over faces; captions own y 1150; camera z ≥ 0.04 and always moving.
   - A new picture every 2–5 s; action lands on the spoken word; show the ghost early as a small detail, fully only once.
   - Night: `darkness(c, 0.6–0.8, lights)`, but faces must stay readable on a phone.
   - Sound, part 1 (`scoreSound`, synth) — **series mode: richer than this old list, add more steps/whispers/heartbeat/creaks/knocks to match every beat**; still NO `HS.bed`, no `smBed` under speech, no long hiss or drones. Only soft sounds that
     match the picture (`SND.beep` ≤ 0.06, `HS.step` ≤ 0.3, `HS.heart` ≤ 0.35, `HS.whisper` ≤ 0.3, crickets ≤ 0.4), exactly ONE
     `HS.scare`, `HS.end` on the end card.
   - Sound, part 2 (`sound.json`, the owner's horror library — copy the shape of the channel example's `sound.json`):
     · open with atmosphere, not a hit: no hit or whoosh in the first 3 s; the own bed `sm_dark_bed` (from 0) fading in over ~1.2 s, gain 0.26–0.32;
     · one bed at a time under the story: `sm_dark_bed` (0.22–0.32), `haunted_orchestra` (0.18–0.26), `sm_tension_bed` for a long
       build (`"off": -30` on the scare puts its peak there, 0.2–0.28); outdoors `graveyard_wind` ≤ 0.12
       or `wolves_forest` ≤ 0.15; a calm daytime scene may have no bed;
     · 1–3 library fx only where the picture shows it (`horror_swish` ghost passing, `zombie_gasp` breathing behind someone,
       `radio_static` phone/radio/TV, `wolf_howl` night exterior), gain 0.2–0.3;
     · the ONE scare: `hit_drum` (hitAt, 0.85) + `terror_transition` (hitAt, from ~6, 0.2–0.25); `haunted_orchestra` with
       `"off": -21.91` puts its swell on the scare; after it a soft tail bed (0.15–0.2) until the end card.
   - Story globals must not reuse engine names (e.g. `ME` is taken — `page.py check` shows such clashes).
   - Last shot = end card: `smEnd(c, t, a, '<CTA QUESTION IN HINGLISH CAPS>', at('Something Mysterious', a))` over a dim scene.
4. Build: `cat ../sm.js story.js > full.js && python3 $SK/scripts/build.py full.js words.json page.html --format 9:16 --vo vo.mp3 --title "<2-4 word title>"`
5. `python3 $SK/scripts/page.py check page.html` until **NO ERRORS**.
6. Contact sheets: `python3 $SK/scripts/page.py shots page.html s.jpg 6 t1 t2 ...` — at least one frame per shot, plus 4–6
   frames in a row for every walk-in, sit-down, fall, turn or grab, the scare and the end card. LOOK at them (Read tool) and
   check: every sitting person reads as sitting; hands reach what they touch; nobody floats or hides behind props; nothing cut by
   the frame edge; no text over faces; title fits; end card clean. Fix and re-check until it is right.
   9:16 close-ups need `face(...)` scale 3–4 (2–2.5 shows half the body); scare faces 6–7 with `smGrin`. Fade people with `fadeDraw`, never with
   `c.filter`/`globalAlpha` around an actor.
7. Level the voice first (the TTS starts at a whisper, up to 14 dB quieter than its end), and use `vol.wav` instead of `vo.wav` in the mix:
   `ffmpeg -y -i vo.wav -af "dynaudnorm=f=400:g=21:p=0.7:m=3.5:r=0.12,alimiter=limit=0.8:level=0,aresample=48000" -ac 1 vol.wav`
   Render: `python3 $SK/scripts/page.py render page.html v.mp4` (run in the background and poll), then
   `python3 $SK/scripts/page.py fx page.html fx.wav` and
   `python3 ../sfxmix.py v.mp4 vol.wav fx.wav words.json sound.json ../sfx out.mp4` (NOT the skill's mix.sh: it lets the
   background drown the voice). Read its level table. **New louder horror mix (series mode)**: run `python3 ../loud.py sound.json` ONCE on the `sound.json` you wrote
   (beds ×1.7 capped 0.7, hits ×1.05, other fx ×1.4 capped 0.6) and mix with `bash ../fin2.sh NN` (= level voice, render, fx, then `sfxmix.py ... --bedduck 3.0 --fxgain 0.8`).
   The background then sits ~8–12 dB under the voice, a few "background too loud" flags where the voice dips are accepted; the voice must stay clearly understandable.
   Use **many more horror cues than before**: a bed all the time (`sm_dark_bed` / `haunted_orchestra` / `sm_tension_bed`), `graveyard_wind` and `wolf_howl` outdoors,
   `horror_swish`, `zombie_gasp`, `zombie_growl`, `dragon_growl`, `radio_static`, `trailer_sweep`, `wolves_forest`, a hit on every reveal, plus the ONE big scare
   (`hit_drum` + `terror_transition`). Still only the allowed sources (own beds, 14 Mixkit sounds, engine synth). Targets: duration ≈ voice + tail, 1080x1920, ≈ −14 LUFS, true peak < −0.5 dBFS.
   (Old rule, kept for reference: the background ~12 dB under the voice.) Verify: duration ≈ voice + tail, 1080x1920, final ≈ −14 LUFS, true peak < −0.5 dBFS.
8. Copy `story.js`, `sound.json`, `script.txt`, `script_hi.txt` to `pipeline/cinema/stories/<date>-NN/` (so the next runs can learn from it).
   Generic new drawing pieces (sets, props, poses) go into `pipeline/cinema/sm.js` so the kit keeps growing.

## 4. Upload + schedule (YouTube + Instagram)

1. Copy each `out.mp4` to `videos/<YYYY-MM-DD>/NN-<slug>.mp4`, commit, push (`git -c push.negotiate=true push origin main`).
   Public URL: `https://raw.githubusercontent.com/luckeychaudhary07/Something-mysterious-/main/videos/<date>/<file>.mp4`
   (check `curl -sI` → HTTP 200). Never rename or delete a file a scheduled post uses.
2. `get_account` for the time, then `list_posts` for today (00:00–23:59 IST, any status, YouTube channel `6b15ceed5ead0a865d38b127`).
   **Buffer allows max 3 YouTube posts per calendar day, and videos the owner posts directly on YouTube also count.** Free slots =
   `3 − used`, at the first times among 19:00 / 19:10 / 19:20 that are not taken. Give them to the new episodes in series order.
   Anything that does not fit goes to the next day's slots (at the same times) in the same order — never post a later part before an earlier one.
   If Buffer says the daily limit is reached, move that episode to the next day with `edit_post` and tell the owner.
   **Instagram** (`6b15ced05ead0a865d38af5d`) has no such cap: schedule every episode on it at the same slot as its YouTube post (if a slot is already past, use the next free minute). If YouTube had to postpone an episode, still post the Instagram reel as planned (it may go out earlier than the YouTube one).
   Each YouTube post: `create_post` (YouTube channel) with `schedulingType: automatic`, `mode: customScheduled`, `dueAt: <date>T19:N0:00+05:30`:
   - `metadata.youtube = { type: "short", title, categoryId: "24", madeForKids: false, isAiGenerated: false, privacy: "public", notifySubscribers: true }`
   - `assets: [{ video: { url, metadata: { title } } }]`
   Each Instagram post: same text and video, `metadata.instagram = { type: "reel", shouldShareToFeed: true, isAiGenerated: false }`.
3. Text (Hinglish; last hashtag `#shorts` on YouTube, `#horrorreels` on Instagram):
   ```
   <hook line in Hinglish> 😨

   <2–3 lines teasing this part without the twist; say "Part N of 6">

   <one "watch till the end" line> 👀

   💬 <the end-card question>? Comment mein batao.
   ➕ Aisi hi rahasyamayi kahaniyon ke liye Something Mysterious ko follow karo. Agla part kal!

   #horrorstory #hindihorror #bhootkikahani #horrorshorts #scarystories #ghoststory #<series topic>horror #somethingmysterious #darrawnikahani #shorts
   ```
   YouTube title ≤ 100 chars: `<Series title> Part N: <hook / what happens> 😨 #horror` (the series name and the part number come first, so viewers find the order).
4. Update `scripts/status.json` (`"series-NNN#N": "<date>"`), commit, push.
5. Clean-up: never delete a video that a scheduled post uses; delete old ones only when their post shows `sent` and the owner has not asked to keep them.

## 5. If something fails

Never skip the whole day for one problem. Schedule every short that is ready; if a short cannot be finished, schedule the ready
ones in the earliest free slots and tell the owner which one is missing and why. If Buffer rejects a post, read the error, fix,
retry once. If the horror-cinema-toon skill cannot be loaded at all, stop and tell the owner (do not fall back to the old style
silently). End the run with a short Hindi summary: what was scheduled (time + title), Speko balance, any problem.

## 5b. STORY QUALITY — the most important rule (owner's order, 2026-12-13)

The story comes first. **Spend as much time, thinking and Speko/Claude credit as it takes** — the owner explicitly allows it. A weak, rushed or
repeated story is worse than a late one (but still schedule before 19:00 IST; start the story work first thing).
- **Maximum fear**: very scary, ghostly, mysterious, with real suspense, thriller and drama, never comic. Every ~5–8 s a new wrong detail or a fresh dread;
  each part has one unforgettable scare image, ghosts shown first as small details, then in full.
- **Parts are directly linked**: part N starts exactly where part N−1 stopped (same night/room/moment, the cliffhanger is answered in the first 10 s after a
  one-line "Pichle part mein..." recap), carries forward every object, rule, wound, clue and promise, and ends on a hook that part N+1 picks up. Plant a clue
  in early parts that pays off later (e.g. the 5 diyas, the footprints, the dhoti). No part may stand alone or contradict an earlier one; re-read the previous
  parts' `script_hi.txt` before writing.
- **Survival thriller with a real happy ending**: stakes rise part by part, the hero is truly in danger, the final part pays everything off with a clever
  survival and mukti / the ghost's end / Hanuman Chalisa / Ganesh ji's grace.
- **Process**: write the whole series bible first (every part, clues, twist, ending), then for each part write a full draft, then reread it as a harsh editor
  (is it scary enough? is it linked? is there a twist? is every line visual and animatable?), rewrite weak spots at least once, only then voice it.
  Make the contact-sheet and mix checks thorough; remake voice lines or shots that are weak, even if it costs more credit.

## 6. Writing a new series (when the current one is finished)

Write the bible into `scripts/series-NNN.md` (copy the shape of `series-001.md`): title, hero + cast (reuse nothing from the last series),
a **table of 5–6 parts** (title, what happens, cliffhanger question) and the **happy ending**. Rules:
- Ghost stories only, very scary, with twists: choose a NEW core from e.g. backwards feet, a chudail who ate the food, a voice from under
  the room, someone standing outside, a child calling from outside, a preta on the peepal, Baba who comes to smoke the hukka, the secret of
  5 diyas, a well, a train, a school at night. Do not repeat an earlier series' premise or ghost behaviour.
- Escalate every part (new scare image each part, a wrong detail every 5–8 s, one cliffhanger each), no filler parts.
- **Happy ending in the last part** (hero escapes + at least one of: the ghost gets mukti / the ghost is killed / Hanuman Chalisa drives it
  away / Ganesh ji's grace saves him). Show it visibly (light, folded hands, diyas, ghosts fading, sunrise). No gore, no real names,
  no copyrighted characters, no mockery of any religion — treat Hanuman ji and Ganesh ji with respect.
- Each part is a complete mini-story with its own twist and also ends with a question to comment on.
- Narration: Hindi Devanagari, 170–220 spoken words per part (≈ 90–115 s at 1.0x, the Speko voice, no `[tags]` in the text sent to TTS), then `script.txt`
  Hinglish captions as before (§3). Keep Part 1's first 2 s a hook; for parts 2+ start with a one-line recap ("Pichle part mein...").
- Daily mix: today's three slots may hold the end of one series and the start of the next; each post's title carries its series name and part number.
