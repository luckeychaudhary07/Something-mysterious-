# Something Mysterious — daily 4 horror shorts (automation runbook)

Every day this run makes **4 new Hindi horror twist shorts** in the channel's *Horror Toon 2.5D* style and schedules each one on
**YouTube Shorts + Instagram Reels** at **7:00, 7:10, 7:20 and 7:30 PM IST** of the same day, through Buffer.
Quality comes first: take as long as needed, but every video must be finished and scheduled before 7:00 PM IST.

The owner (Luckey) speaks Hindi. Any message to him is in short, plain Hindi (Devanagari).

---

## 0. Fixed settings (do not change without the owner)

| What | Value |
|---|---|
| Buffer organization | `6b130227ac328e2006711183` ("My organization") |
| YouTube channel ("something mysterious") | `6b15ceed5ead0a865d38b127` |
| Instagram ("something_mysterious21") | `6b15ced05ead0a865d38af5d` |
| NEVER post to | `6b15cf595ead0a865d38bf66` (luckey_techlab) |
| Slots (Asia/Kolkata) | Instagram: 19:00, 19:10, 19:20, 19:30 — today's shorts 1..4. YouTube: same slots, but see the limit below |
| **YouTube limit** | Buffer refuses more than **3 YouTube posts per calendar day**. The owner's rule: whatever does not fit goes to YouTube on the next day(s) — see §4.2 (YouTube queue) |
| Voice | Speko `audio_synthesize`, Google **Charon**, model `gemini-3.8-flash-lite-tts`, `constraints.allowedProviders.tts: ["google-tts"]`, `intent: {language: "hi", region: "IN", optimizeFor: "accuracy"}` |
| Voice speed | natural **1.0x**. Only if a short would pass 120 s, use 1.1x. **Never 1.2x.** |
| AI label | **off** everywhere: YouTube `isAiGenerated: false`, Instagram `isAiGenerated: false` |
| End card | button `➕ FOLLOW KARO`, channel `SOMETHING MYSTERIOUS` — never "subscribe" |
| Captions in video | Hinglish (Roman letters), small, word by word |
| Speko budget | check `credits_balance_get`; if below $1, still make today's shorts and tell the owner in the final message |

Voice `instructions` template (adapt the character lines per story):
> Hindi horror-movie trailer narrator: deep, dark, suspenseful and gripping, with tension in every line. Keep a steady, fairly brisk storytelling pace (about 170 words per minute) like a YouTube Shorts horror narrator: short pauses only, at most half a second at '...'. Drop to a tense hush on the scary lines. *(one sentence per special voice: ghost line cold whisper, old man raspy, etc.)* The final two sentences in a normal, friendly narrator tone.

Send the script text with the `[tags]` removed (they would be spoken). Keep "Something Mysterious" in Latin letters.

---

## 1. Setup (fresh session) — do §2's "already done" check before this

1. `bash pipeline/setup.sh` (links `pipeline/` to `/home/claude/build` and `/home/claude/shorts`, installs sherpa-onnx/playwright, Whisper model, fonts).
2. Sound files: they are NOT in git (license). Read them from the owner's SFX library artifact `81289409-771d-4f3c-a885-f4542b9342db`
   with the artifact `read_file` tool, `paths: ["sfx/horror_swish.mp3", "sfx/hit_drum.mp3", "sfx/graveyard_wind.mp3", "manifest.json", ...]`
   (only the ones you will use; the tool saves under random names — copy each to `pipeline/build/sfx/<name>.mp3` by matching the uri).
3. Load the skill **`anthropic-skills:horror-toon-2-5d`** and follow it for every short (cast per story, layered sets, moving camera,
   contact-sheet check, subtle sound, exactly one big scare). The four finished examples are in `pipeline/stories/s01..s04/story.js`
   — read at least two before writing a new one; match their quality and structure.

## 2. Pick today's 4 scripts

- **First check if today is already done**: if `scripts/status.json` already has 4 entries with today's date, today's shorts are
  made and scheduled — stop here, change nothing, and end the run with one short line (no long report).

- Scripts live in `scripts/backlog-NNN.md` (each `**शॉर्ट N**` block: a `टाइटल:` line + a code block). `scripts/status.json` records
  which ones are done (`"<file>#<N>": "<date>"`).
- Take the next 4 not in `status.json`, in order.
- **If fewer than 4 are left**, first write **50 new scripts** into the next `scripts/backlog-NNN.md` (rules in §6), commit, then pick.

## 3. Make each short (work in `/home/claude/shorts/dNN/`, NN = 01..04)

1. `script.txt` = the code block with `[tags]` removed. Speko voice → save the WAV as `raw.wav`.
2. `python3 ../tools/tighten.py raw.wav 0.5 1.0` (pauses ≤ 0.5 s, speed 1.0) → `vo.wav` + `vo.mp3`. If > 120 s, rerun with `1.1`.
3. `cd /home/claude/shorts && python3 asr.py dNN` → `dNN/asr.json` line segments. Also run
   `ffmpeg -i dNN/vo.wav -af silencedetect=noise=-38dB:d=0.1 -f null -` for inner pauses. The script text is known — use the
   segments only for timing; captions are the script lines in Hinglish.
4. Write `dNN/story.js` (TL / TITLE / CAPS / cast / sets / shots / SCENES / CUTS / `explainer` with
   `{ q: '<CTA QUESTION>', btn: '➕ FOLLOW KARO', chan: 'SOMETHING MYSTERIOUS' }` / `scoreSound` / `SAMPLE_CUES`).
   New drawing pieces go into `pipeline/shorts_kit.js` (keep them generic and reusable; ink outline, flat fill + one shade).
5. `python3 tools/mk.py dNN "<title>"` → `dNN/page.html`.
6. Contact sheet: `python3 tools/shot.py /home/claude/shorts/dNN/page.html <10-20 times> dNN/f && python3 tools/sheet.py dNN/f <times> dNN/sheet.jpg`
   and LOOK at it (Read tool). Check: characters not hidden behind props, faces readable, captions not covering faces, props held
   in hands (use `handPos`), the scare frame strong, CTA clean. Fix and re-check until it is right.
7. Render: `python3 tools/render.py /home/claude/shorts/dNN/page.html /home/claude/shorts/dNN` (run in background, poll the log).
   Verify duration and loudness (`ffmpeg -i final.mp4 -af ebur128 -f null -` ≈ −14 LUFS).
8. Copy the story to `pipeline/stories/<date>-NN/story.js` (so the next runs can learn from it).

## 4. Upload + schedule

1. Copy each `final.mp4` to `videos/<YYYY-MM-DD>/NN-<slug>.mp4`, commit, push (`git -c push.negotiate=true push origin main`).
   Public URL: `https://raw.githubusercontent.com/luckeychaudhary07/Something-mysterious-/main/videos/<date>/<file>.mp4`
   (check `curl -sI` → HTTP 200).
2. **Instagram**: all 4 of today's shorts, slots 19:00/19:10/19:20/19:30 in order.
   **YouTube queue** (`scripts/youtube_queue.json`, a list of shorts made but not yet scheduled on YouTube: `{made, file, url, title, text}`):
   - `list_posts` for the YouTube channel with `dueAt` = today 00:00–23:59 IST → `used` = how many YouTube posts today already has
     (any status). Free YouTube slots today = `3 - used`, at the first free times among 19:00, 19:10, 19:20, 19:30.
   - Fill them oldest-first: queue items first, then today's shorts 1..4. Remove what you scheduled from the queue; append today's
     shorts that did not fit. The queue grows by about one short a day — that is expected and agreed with the owner.
   - If Buffer still says the daily limit is reached, put that short back in the queue (do not try another tool).
   Each post: `create_post` with `schedulingType: automatic`, `mode: customScheduled`, `dueAt: <date>T19:N0:00+05:30`:
   - YouTube: `metadata.youtube = { type: "short", title, categoryId: "24", madeForKids: false, isAiGenerated: false, privacy: "public", notifySubscribers: true }`
   - Instagram: `metadata.instagram = { type: "reel", shouldShareToFeed: true, isAiGenerated: false }`
   - `assets: [{ video: { url, metadata: { title } } }]`
3. Text (same for both; last hashtag `#shorts` on YouTube, `#horrorreels` on Instagram):
   ```
   <hook line in Hinglish = the script's first line> 😨

   <2–3 lines teasing the story without giving the final twist>

   <one "watch till the end" line> 👀

   💬 <the script's CTA question>? Comment mein batao.
   ➕ Aisi hi rahasyamayi kahaniyon ke liye Something Mysterious ko follow karo.

   #horrorstory #hindihorror #bhootkikahani #horrorshorts #scarystories #ghoststory #<topic>horror #somethingmysterious #darrawnikahani #shorts
   ```
   YouTube title ≤ 100 chars: `<hook>... par <impossible twist in CAPS> 😨 #horror`.
4. Update `scripts/status.json`, commit, push.
5. Clean-up: delete a video file only when it is NOT in `youtube_queue.json` and both its posts show `sent` in `list_posts`; commit.

## 5. If something fails

Never skip the whole day for one problem. Schedule every short that is ready; if a short cannot be finished, schedule the ready
ones in the earliest slots and tell the owner which one is missing and why. If Buffer rejects a post, read the error, fix, retry once.
End the run with a short Hindi summary: what was scheduled (time + title), Speko balance, any problem.

## 6. Writing new scripts (when the backlog runs out)

Write 50 at once, numbered, same format as `backlog-001.md` (`**शॉर्ट N**`, `टाइटल: \`...\``, a code block). Rules:
- Hindi Devanagari narration with ElevenLabs-style tags (`[whispers]`, `[scared]`, `[creepy]`, `[gasps]`, `[calm]`, `[nervous]`, `[sighs]`).
- Title formula: *an ordinary thing* + "... par" + *an impossible truth* (e.g. "Raat 2 baje khana deliver hua... par maine order kiya hi nahi tha").
  The first spoken line = the title.
- 170–220 spoken words (≈ 75–100 s at 1.0x). Real, relatable Indian settings (flats, hostels, villages, trains, buses, hospitals,
  schools, offices, highways, weddings, temples, phones/apps). Proof in the middle that makes it more impossible, then a final cold twist.
  More twist and more fear than the previous batch; no gore, no real names, no copyrighted characters.
- Every story different: setting, cast, ghost type, twist. Do not repeat any earlier premise (check all backlog files).
- Last lines: a comment question + "और ऐसी ही रहस्यमयी कहानियों के लिए Something Mysterious को फ़ॉलो कर लो।"
