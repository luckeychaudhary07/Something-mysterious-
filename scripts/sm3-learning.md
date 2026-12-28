# What the numbers say (one line per part, 3 days after it went out)

Before SM3 (Dec 2026): YouTube daily Shorts kept 46-65 % at 12 s, average viewed 49 %; the one story that kept 96 % at 12 s was a "somebody of your own" story with a new fright every 3-4 s. Instagram: the 14-part "Khidki" (voting in the comments) had 29.5 lakh views and a 3-s skip of 23 %, daily single stories about 60 % skip. Long recaps and "comment karo" at the end lose people.

| date | part | YT views | YT avg viewed | YT at 12 s | IG views | IG 3-s skip | IG comments | votes A/B | note |
|---|---|---|---|---|---|---|---|---|---|

Notes 2026-12-25: Part 2 openings (N/A/B) of different natural length: fit by slowing/speeding only the opening head to one common length (all three same length), the rest of the voice is identical. Final audio peak must be <= -1 dBFS: if render gives -0.7, re-encode with volume -0.6 dB + alimiter (H02 did).

- 2026-12-26: Part 1 votes were under 10 (K1 one comment, H1 none), so the neutral version stays. Part 3 made: K03 openings fit via fit_open.py (pre-tighten + tempo-fit); H03 needed an extra TANYA line to reach 40 s. Screen is 720x1280 inside story.js (not 1080): place new scenes in those units. K03 B true peak was -1.0, fixed with -0.5 dB.
- 2026-12-27: Part 2 votes: K2 had no comments, H2 one heart emoji, so neutral stays. Part 4 made (K04, H04), scheduled 28 Dec 12:30 / 18:30 on both platforms. Opening fit is now scripted: pipeline/tools/pretight.py (inner pauses <= 0.3 s) + build_audio.py (tempo fit, then equalise opening end of A/B to N). STT can mishear "ज़्यादातर ने कहा"; write "ज़्यादातर लोगों ने कहा". A Speko PADOSI line with "..." gets a 1.5 s pause: leave the dots out. Sheets: keep the child/hand clear of caption band (y ~1060-1110 of 1280).

- 2026-12-28 (numbers read for the owner): Instagram Khidki parts 1-14: 9.0, 5.4, 5.3, 1.5, 1.5 lakh, then 0.5 to 0.95 lakh each; 3-s skip 18-30 %. YouTube Dadi parts 1-3: 6,132 / 5,792 / 6,371. K on YouTube 1,212 / 1,094 / 887 and H 1,039 / 985 / 633 after 1 to 3 days; on Instagram K 3,800 / 2,646 / 2,339, H 4,223 / 1,839 / 948, 3-s skip 44-62 %. So neither K nor H is a hit yet, and both fall from part to part. What Khidki had and K/H do not: a story that MOVES (new place and new clue in every part), a helper, a clock of five nights, a choice that really changes the next scene. Runbook §7a uses that.

- 2026-12-28: Part 3 votes: K3 and H3 had no comments at all, neutral stays for Part 4. Part 5 made (K05, H05) by parallel forks: caption timings come from silence-weighted word lengths (no audio_transcribe) and looked synced; H05 voice was only 39.8 s so two short TANYA lines were added; A/B opening peaks needed alimiter. Descriptions of K04/H04 (still unpublished) were rewritten new per runbook 6a. Series L (Aakhri Naap, APNA) and M (Aakhri Phera, BAHAR) written into bible + variety before any voice. TODO before L01/M01: add 8 new voice keys to voices.json. Speko balance about $6.
