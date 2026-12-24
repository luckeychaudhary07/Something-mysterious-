> **OLD, NOT IN FORCE (owner, 2026-12-24).** Follow `SM3_RUNBOOK.md`. Do not run anything from this file.

# Something Mysterious — daily 3 standalone twist horror shorts, YouTube only (runbook "TWIST")

**This is the SECOND automation** (owner's order, 2026-12-14). The first one (`AUTOMATION.md`) makes the multi-part SERIES with happy endings and is
paused until the owner switches it on. THIS one keeps making the classic **standalone twist horror shorts** (one complete story each, very scary, a cold
final twist, from `scripts/backlog-NNN.md`) in the channel's **Horror Cinema Toon** style, but now:
- **3 shorts a day**, scheduled on **YouTube Shorts ONLY — NOT Instagram** (the owner does not want these on Instagram), at **6:00, 6:10 and 6:30 PM IST** through Zernio (`create_post` with `scheduledFor`; Zapier only as fallback);
- every speaking character has his own voice and the sound is the louder horror mix (the owner's later orders, §3 and §3a);
- if the SERIES automation is switched on too, keep the three TWIST slots at 18:00 / 18:10 / 18:30 and check for duplicates before scheduling (§4.2).
- **Every short is AT MOST 50 SECONDS long in total (end card included) and VERY TERRIFYING** (owner, 2026-12-14). Voice ≈ 42–46 s, so **85–95 spoken words**, ~14–18 shots,
  hook in the first 2 s, a creeping wrong detail every 4–5 s, one cold twist, ONE huge scare, end card ≤ 3 s. Check `ffprobe` on `out.mp4`: duration ≤ 50.0 s; if it is longer, cut words or pauses
  (tighten.py cap 0.4, or 1.1x at most — never 1.2x) and re-render. Scripts in `backlog-NNN.md` are 170–220 words: **do not use them as they are** — rewrite each one into a 85–95-word version
  that keeps the premise and the twist and is even scarier (cut the middle, keep the dread), and write the rewritten text into the story folder (`script_hi.txt`).
Quality comes first: take as long as needed, but every short must be scheduled before 7:00 PM IST.

**⚠ SERIES MODE (owner's orders, 2026-12-21) overrides the "standalone" and end-card parts of this file.** The daily 3 shorts are the NEXT parts of three different series (season in `scripts/series-twist.md`, state in `scripts/series-state.json`): Part 1 of A, B, C on day 1, Part 2 of A, B, C on day 2, and so on (5 parts per series); same slot each day (A 18:00, B 18:10, C 18:30). Same template (≤ 50 s / 85–95 words / multi-voice / loud mix). Every part ends on a cliffhanger; end card `smEndPart(...)`, NO follow/subscribe. The end line depends on whether the next part is already out (rules in series-twist.md). The old series (Teen Thaali, 3:10 Ki Call, Deewar Ki Ginti, Ulti Ghadi) are dropped. When a season is finished, write the next season (3 new series, 5 parts each) into series-twist.md and commit it first. Tell the owner in the summary what each next part will be.

(Everywhere below, references to "AUTOMATION.md §N" mean the series runbook next to this file; its §3a, §3 step 7 and §5b apply here too.)

The owner (Luckey) speaks Hindi. Any message to him is in short, plain Hindi (Devanagari).

---

## 0. Fixed settings (do not change without the owner)

| What | Value |
|---|---|
| YouTube channel (Zernio account `6b2c2453c3092d9856170c7e`) | `UCvZbA4OKJh421rCrl9EAPLg` — "something mysterious" (@something_mysterious21) |
| YouTube channel ("something mysterious") | `6b15ceed5ead0a865d38b127` |
| Instagram ("something_mysterious21") | `6b15ced05ead0a865d38af5d` — **NOT used by this automation (owner, 2026-12-14)** |
| NEVER post to | `6b15cf595ead0a865d38bf66` (luckey_techlab) |
| Slots (Asia/Kolkata) | 18:00, 18:10, 18:30 on YouTube only (owner, 2026-12-15; before that 19:00/19:10/19:20) |
| **YouTube limit** | Zapier/YouTube take all 3 posts a day. Whatever cannot be finished goes to YouTube on the next day(s) — see §4.2 (YouTube queue) |
| Animation | skill **`anthropic-skills:horror-cinema-toon`**, format **9:16**, plus the channel add-ons `pipeline/cinema/sm.js` |
| Voice | Speko `audio_synthesize`, Google **Charon**, model `gemini-3.8-flash-lite-tts`, `constraints.allowedProviders.tts: ["google-tts"]`, `intent: {language: "hi", region: "IN", optimizeFor: "accuracy"}` |
| Length | **≤ 50 s per short** (owner, 2026-12-14), see the top of this file |
| Voice speed | natural **1.0x**; 1.1x at most when the 50 s limit needs it. **Never 1.2x.** |
| AI label | **off**: YouTube `isAiGenerated: false` |
| Character voices | every speaking character has his OWN voice (owner, 2026-12-13): narrator Charon, others from `pipeline/cinema/voices.json` (generic `GEN_*` entries: man, woman, girl, elder man, ghost woman, child, ghost man; the `DAADI/BAABA/KAMLA/BALAK/PRETA` keys belong to the series). Built with `mkvo.py`, procedure in `AUTOMATION.md` §3a |
| Story quality | the story comes first (owner, 2026-12-13): maximum fear, suspense and a real twist; take extra time, credits may be spent freely; rewrite weak scripts (`AUTOMATION.md` §5b) |
| End card | `smEnd(...)` from `sm.js`: question, `COMMENT KARO`, red `+ FOLLOW KARO` button, `SOMETHING MYSTERIOUS` — never "subscribe" |
| Captions in video | **Hinglish** (Roman letters), word by word, `*red*` scary words |
| Sounds | **Horror, not noisy** (owner, 2026-12-07: the background was too noisy, esp. at the start). Only monetization-safe audio: (1) the channel's OWN beds made in code by `pipeline/cinema/own_sfx.py` (`sm_dark_bed`, `sm_tension_bed`); (2) the 14 **Mixkit** sounds of the owner's SFX library (artifact `81289409-771d-4f3c-a885-f4542b9342db`; Mixkit Free License: commercial/monetized YouTube allowed, no credit); (3) the engine's synth sounds. **Never** `dark_opener` (a Pixabay music track — Pixabay tracks can carry Content ID claims), never clips from myinstants or other soundboards, games (Granny etc.), films or channels. Cue them in `sound.json`, mix with `sfxmix.py` (voice on top, beds ducked, −14 LUFS). Never commit library mp3s to git |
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

## 2. How many to make today, and which scripts

- First read `scripts/youtube_queue.json` (finished shorts waiting for a YouTube slot; three shorts of 2026-12-09 are in it) and check what is already uploaded or scheduled on YouTube (§4.2).
  `free` = YouTube slots still free today (cap 3, minus every YouTube post already due today, from any automation or posted by the owner).
  Queue items are scheduled FIRST, oldest first, **but only if the video is ≤ 50 s (`ffprobe`); longer ones (the three of 2026-12-09 are 86–91 s) are skipped and stay in the queue untouched** — they do not count as used slots. Then **make only `free − (queue items used)` new shorts**, never more. If that is 0, today is finished:
  schedule the queue items, push, end the run with one short line (no new video, no spending).
  (A short may already have been made earlier today. That is normal: make the rest.)
- Scripts live in `scripts/backlog-NNN.md` (each `**शॉर्ट N**` block: a `टाइटल:` line + a code block). `scripts/status.json`
  records which ones are done (`"<file>#<N>": "<date the short goes live on YouTube>"`).
- Take the next ones not in `status.json`, in order.
- **If too few are left**, first write **50 new scripts** into the next `scripts/backlog-NNN.md` (rules in §6), commit, then pick.

## 2b. Overrides to §3 (the owner's later orders — they win over the older text below)

- **Voice**: not one voice. Segment the script per speaker and build it with `mkvo.py` as in `AUTOMATION.md` §3a (narrator Charon + `GEN_*` voices from `voices.json`
  for every character who speaks; add a new key for a new kind of character, always clearly different from the others; ghost lines through the ghost fx).
  The character on screen must talk while his voice plays.
- **Sound**: louder, much more horror: after writing `sound.json` run `python3 ../loud.py sound.json` ONCE and mix with `bash ../fin2.sh NN` (instead of the plain `sfxmix.py` line in step 7;
  the level table then shows the background ~8–12 dB under the voice, a few "background too loud" flags where the voice dips are accepted). Many more cues than the old list:
  a bed all the time, wind/howl outdoors, swish/gasp/growl/static where the picture shows them, a hit on each reveal, ONE big scare. Ghostly vocal effects come from Speko voices
  processed with ffmpeg into `../sfx/gv_*.mp3` (see §3a point 5); everything else is the allowed own/Mixkit sound.
- **Story**: apply `AUTOMATION.md` §5b (maximum fear, a real twist, self-edit). The classic ending of these shorts stays a cold twist (no forced happy ending); every short is complete in itself.
- Setup: `setup.sh` now also links `loud.py`, `fin2.sh`, `mkvo.py`, `getvo.py`, `voices.json` into `/home/claude/cinema`.

## 3. Make each short (work in `/home/claude/cinema/dNN/`, NN = 01..03)

1. **Voice.** `script_hi.txt` = the code block with `[tags]` removed (Devanagari). Speko voice → save as `raw.wav`.
   `python3 ../tighten.py raw.wav 0.5 1.0` → `vo.wav` + `vo.mp3` (pauses ≤ 0.5 s, speed 1.0; if the finished video would pass 50 s rerun with cap 0.4 and/or `1.1`).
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
   - Sound, part 1 (`scoreSound`, synth): NO `HS.bed`, no `smBed` under speech, no long hiss or drones. Only soft sounds that
     match the picture (`SND.beep` ≤ 0.06, `HS.step` ≤ 0.3, `HS.heart` ≤ 0.35, `HS.whisper` ≤ 0.3, crickets ≤ 0.4), exactly ONE
     `HS.scare`, `HS.end` on the end card.
   - Sound, part 2 (`sound.json`, the owner's horror library — copy the shape of the channel example's `sound.json`):
     · start calm: no hit or whoosh in the first 3 s; the own bed `sm_dark_bed` (from 0) fading in over ~1.2 s, gain 0.26–0.32;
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
   background drown the voice). Read its level table: the background must stay ~12 dB or more under the voice everywhere except
   the scare, and the first seconds very quiet behind the voice; if a row says "background too loud" outside the scare, lower
   that cue's gain (or `--fxgain`) and rerun. Verify: duration ≈ voice + tail, 1080x1920, final ≈ −14 LUFS, true peak < −0.5 dBFS.
8. Copy `story.js`, `sound.json`, `script.txt`, `script_hi.txt` to `pipeline/cinema/stories/<date>-NN/` (so the next runs can learn from it).
   Generic new drawing pieces (sets, props, poses) go into `pipeline/cinema/sm.js` so the kit keeps growing.

## 4. Upload + schedule

1. Copy each `out.mp4` to `videos/<YYYY-MM-DD>/NN-<slug>.mp4`, commit, push (`git -c push.negotiate=true push origin main`).
   Public URL: `https://raw.githubusercontent.com/luckeychaudhary07/Something-mysterious-/main/videos/<date>/<file>.mp4`
   (check `curl -sI` → HTTP 200).
2. Schedule each short on YouTube **through Zernio** (owner, 2026-12-24: Zapier's `upload_video` was throttled for days — 429 /
   `system_throttled_error` — so posting moved to the Zernio MCP, free for the first 2 connected accounts, no monthly post cap;
   Buffer is not used either). Zapier is only the fallback (see below).
   - Tools: `mcp__Zernio_MCP__create_post`, `get_post`, `get_job`, `list_posts` (load their schemas with ToolSearch `select:`).
     Zernio takes the video **by public URL** (the raw.githubusercontent.com URL from step 1), so no file is uploaded by Claude.
   - Account (fixed, check once per run with `list_accounts` platform youtube): id **`6b2c2453c3092d9856170c7e`**,
     `platformUserId` **`UCvZbA4OKJh421rCrl9EAPLg`** — "something mysterious" (@something_mysterious21). If `list_accounts` does not
     return that exact channel as `connected` / `needsReconnection: false`, stop and tell the owner. Never post to any other account.
   - The three slots are 18:00 (series A), 18:10 (B) and 18:30 (C) IST. **Date rule:** Part N of a series goes out on
     `max(today, date of Part N-1 + 1 day)` — read the dates from `scripts/scheduled.json`; every part's closing line promises
     "Part N+1 kal", so a part is never on the same day as its predecessor, and a part is never put into a slot that
     `scheduled.json` already holds. (2026-12-24: Part 2 A/B/C go out at 18:00/18:10/18:30; the 08:47 run that day makes Part 3 for 2026-12-25.)
     Queue items (`scripts/youtube_queue.json`, oldest first) and unposted parts take the earliest free slots first.
   - **2b. Record what you scheduled** in `scripts/scheduled.json`: `{date, slot, title, videoId, zernioPostId, file, series, part}`.
     `videoId` is not known until Zernio uploads (it uploads **at the scheduled time**), so write `null` and fill it in on the next run
     with `get_post` → `platforms[0].platformPostId`, also into `scripts/series-state.json` (`videoIds`). Drop entries older than ~10 days.
   - **Cost:** nothing per post (Zernio free tier). Do not spend Zapier actions.
   - One `create_post` per short (parallel is fine; each has a unique `externalId`, so a retry cannot double-post):
     ```
     body = {
       "title":        "<YouTube title, see step 3>",
       "content":      "<the description text of step 3>",
       "tags":         ["horror story","hindi horror","bhoot ki kahani","horror shorts","scary stories","something mysterious","<series name>"],
       "visibility":   "public",
       "scheduledFor": "<date>T18:00:00",            # 18:10 / 18:30 for B / C; local time of "timezone"
       "timezone":     "Asia/Kolkata",
       "mediaItems":   [{"type":"video","url":"<raw URL>","mimeType":"video/mp4","filename":"<file>.mp4"}],
       "platforms":    [{"platform":"youtube","accountId":"6b2c2453c3092d9856170c7e",
                         "platformOptions":{"title":"<same title>","visibility":"public","categoryId":"24","madeForKids":false}}],
       "externalId":   "sm-s<season>-<A|B|C>-p<part>-<date>"
     }
     ```
     Do NOT send `profileId` (it is for drafts only) and not `publishNow` (that posts immediately). The answer is `status: "scheduled"` with the
     post id; `scheduledFor` comes back in UTC (18:00 IST = 12:30Z) — check it is the slot you asked for.
     Title must be at most 100 characters (count the emoji as 2): shorten the CAPS part if needed.
   - **Verify the next morning** (first thing, 1 call per post, free): `get_post` for every `zernioPostId` of the previous day:
     `status` must be `published` with a `platformPostId`. If one is `failed`/`partial`, call `show_failed_posts` (or read `platforms[0].error`),
     fix the cause, create it again for the next free slot and tell the owner at once with PushNotification. Once a video is published,
     open `https://www.youtube.com/shorts/<platformPostId>` and check it is public (not locked private by YouTube); if it is private, tell the owner.
   - **Fallback only if Zernio is down** (account `needsReconnection`, repeated 5xx): Zapier `youtube_upload_video` (private + `publish_at`,
     `connection_id` 028f30a8-b68e-8683-bf07-35a034f058e8 = the right channel; never the "Wheels Of Creativity" connection), or put the short in
     `scripts/youtube_queue.json` and tell the owner.
   - Never post to Instagram, and never to any other YouTube channel.
3. Text (Hinglish; last hashtag `#shorts`):
   ```
   <hook line in Hinglish = the script's first line> 😨

   <2–3 lines teasing the story without giving the final twist>

   <one "watch till the end" line> 👀

   💬 <the script's CTA question>? Comment mein batao.
   ➕ Aisi hi rahasyamayi kahaniyon ke liye Something Mysterious ko follow karo.

   #horrorstory #hindihorror #bhootkikahani #horrorshorts #scarystories #ghoststory #<topic>horror #somethingmysterious #darrawnikahani #shorts
   ```
   YouTube title ≤ 100 chars: `<hook>... par <impossible twist in CAPS> 😨 #horror`.
4. Update `scripts/status.json` (date = the day it goes live on YouTube), commit, push.
5. Clean-up: delete a video file only when it is NOT in `youtube_queue.json` and its YouTube video is already public; commit.

## 5. If something fails

Never skip the whole day for one problem. Schedule every short that is ready; if a short cannot be finished, schedule the ready
ones in the earliest free slots and tell the owner which one is missing and why. If Zernio or YouTube rejects an upload, read the error, fix,
retry once. If the horror-cinema-toon skill cannot be loaded at all, stop and tell the owner (do not fall back to the old style
silently). End the run with a short Hindi summary: what was scheduled (time + title), Speko balance, any problem.

## 6. Writing new scripts (when the backlog runs out)

Write 50 at once, numbered, same format as `backlog-001.md` (`**शॉर्ट N**`, `टाइटल: \`...\``, a code block). Rules:
- Hindi Devanagari narration with ElevenLabs-style tags (`[whispers]`, `[scared]`, `[creepy]`, `[gasps]`, `[calm]`, `[nervous]`, `[sighs]`).
- Title formula: *an ordinary thing* + "... par" + *an impossible truth* (e.g. "Raat 2 baje khana deliver hua... par maine order kiya hi nahi tha").
  The first spoken line = the title.
- **85–95 spoken words (≈ 42–46 s at 1.0x, total video ≤ 50 s)** — owner's rule since 2026-12-14; older backlog scripts have 170–220 words and must be condensed first. Real, relatable Indian settings (flats, hostels, villages, trains, buses, hospitals,
  schools, offices, highways, weddings, temples, phones/apps). Proof in the middle that makes it more impossible, then a final cold twist.
  More twist and more fear than the previous batch; no gore, no real names, no copyrighted characters.
- Write stories that animate well: 2–4 characters, 2–3 places, clear visible actions (a door, a photo, a phone screen, a mirror).
- Every story different: setting, cast, ghost type, twist. Do not repeat any earlier premise (check all backlog files).
- Last lines: a comment question + "और ऐसी ही रहस्यमयी कहानियों के लिए Something Mysterious को फ़ॉलो कर लो।"
