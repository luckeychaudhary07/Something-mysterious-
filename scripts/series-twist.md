# TWIST SERIES — relatable Indian home/village horror, 3–4 parts each (owner's order, 2026-12-21)

Why: viewers love the standalone twist shorts "Maa ne teen thaali lagayi" and "ambulance" (relatable, everyday setting + cold twist). Now every such story becomes a
3–4 part series in the SAME template (Horror Cinema Toon 9:16, ≤ 50 s, 85–95 words, multi-voice, loud mix).

## Every part
- Hook in the first 2 s (a normal thing + an impossible truth), a creeping wrong detail every 4–5 s, ONE big scare, then a CLIFFHANGER in the last 5 s that stops at the most frightening point.
- Start with a ONE-line recap ("Kal ki raat...") only for parts 2+.
- End card = `smEndPart(c, t, a, 'AGLA EPISODE ZAROOR DEKHNA', '💬 COMMENT KARO: PART 2', 'PART 2 KAL', at('Something Mysterious', a))` — NO follow/subscribe. Last spoken line:
  "Agle episode mein pata chalega... Part 2 chahiye toh comment karo Part 2." The FINAL part: no comment ask, closing line only ("Kahani khatam... ya shayad nahi.") and end card `smEnd`-free:
  just `SOMETHING MYSTERIOUS` + "NAYI KAHANI KAL".
- YouTube title: `<Series name> Part N: <hook>... par <impossible truth in CAPS> 😨 #horror`; description ends with "Part N+1 kal 6 baje. Dekhne ke liye comment karo: Part N+1".
- Release rhythm: each day's three slots (18:00 / 18:10 / 18:30) carry Part N of three DIFFERENT series; the next part of each goes out the next day in the same slot.
- Do not repeat a ghost behaviour; keep the cast and look of a series the same in all its parts (cast constants copied from part 1's story.js).

## What the best-selling horror books teach (research 2026-12-21: BookRiot, Goodreads, Penguin Random House, Medium)
- **Ordinary setting turned wrong** (Rosemary's Baby, We Have Always Lived in the Castle, The Shining): a home, a kitchen, a family — the scare is that nobody believes you / you cannot leave.
- **Slow gaslighting**: the reader doubts what is real (Rosemary's Baby, Come Closer, Turn of the Screw) → in our shorts the proof is always small and checkable (a log, a mark, a plate).
- **Isolation + a house that "chooses"** (Hill House, The Shining, Flowers in the Attic): one house, few people, one rule that gets broken.
- **A rule + a counter** (Ring: seven days, a tape): countdowns and numbers (13, 14, 15; 3:10) make viewers want the next number.
- **Folklore in the modern day** (The Changeling, The Devourers, Indian ghost stories): village/home beliefs (barsi, thaali for the dead, hukka baba) → relatable for our audience.
- **Subtle over gory** (Ruskin Bond's ghost stories): suggestion, a cold twist, no gore.

## SERIES A — "Teen Thaali" (4 parts)  [part 1 = 2026-12-20, 01-teen-thaali.mp4]
Cast: Sonu (civil, brown shirt), Maa (saree), later Bunty (small child ghost, GEN_CHILD voice). Set: dining room (rasoiArt + table), dark door.
1. (aired) Maa lays 3 thalis, "tere bhai ki barsi" — Sonu has no brother; Maa puts his thali before the empty chair → Sonu is the dead one.
2. "Maa ko sab dikhta hai?" Sonu walks the house as a ghost: calendar = 3 years ago, his garlanded photo, and beside it a second photo of a small boy. Maa to the empty chair: "Bunty, tu bhi kha le."
   CLIFF: a small cold hand grips Sonu's wrist: "Bhaiya, ab tum meri jagah baithoge."
3. "Bunty" — Bunty is the brother who died before Sonu was born; Maa hid it. Lonely, Bunty called Sonu on the same night 3 years ago. Now he wants Maa too.
   CLIFF: Maa's own thali is empty, she lies on the floor, Bunty on her chest: "Ab Maa bhi hamare saath khaana khayegi."
4. "Chauthi Thaali" — Sonu must pay to make Bunty let go (gives up his place/memory). Maa lives. Cold twist: next barsi Maa lays FOUR thalis and the door knocks for a fourth guest (not Sonu, not Bunty).

## SERIES B — "3:10 Ki Call" (4 parts)  [part 1 = 2026-12-15, 02-ambulance-wali-call.mp4]
Cast: narrator Raj + Papa + Dadaji; the ambulance driver (no reflection, no shadow). Set: house at night, gate, phone screens.
1. (aired) Ambulance arrives at 3:05 for a call made at 3:10 in the narrator's own voice; Dadaji saved from the angeethi smoke.
2. "Doosri Call" — next night 3:10 the phone rings by itself, number = his own, his own crying voice: "Papa seedhiyon se gir gaye". He saves Papa.
   CLIFF: the call log shows a third entry dated TOMORROW 3:10.
3. "Kal Ki Call" — the third call, live: his own voice sobbing "ghar mein koi nahi bacha". He tracks the ambulance: its number plate belongs to a vehicle scrapped 5 years ago; the driver casts no reflection.
   CLIFF: at 3:00 the driver already stands at the gate: "Aaj call ki zaroorat nahi padi. Tumne do jaan bachayi... ab hisaab."
4. "Hisaab" — every saved life has a price; one person must go. Cold twist: the last call comes in Dadaji's voice: "Beta, ab main call kar raha hoon."

## SERIES C — "Deewar Ki Ginti" (3 parts)  [part 1 = 2026-12-20, 02-deewar-ki-ginti.mp4]
Cast: Neha (green kurta), the pale child ghost (KID). Set: rented flat, pencil height chart, charpai.
1. (aired) pencil marks 1–12, paint, 13 at her waist, 14 at her shoulder, 15 above her head.
2. "Neha Ke Baal Safed" — her hair greys in the mirror; the old landlord: every number is a year the wall takes. CLIFF: number 16 appears and her hands are wrinkled.
3. "Neha — 1" — a new mark appears with her name: "Neha, 1". She becomes small; the grown-up in the mirror is the child. Cold final: the family that moves in next finds marks 1…12 again.

## Later series (same rules)
D "Ulti Ghadi" (3): the reversed watch drags him to the day Pitaji died; the medicine bottle is in someone else's hand. E "Paanchvi Roti" (series-001, parts 1–3 are 90 s; finish it in ≤ 50 s parts if the owner asks).
Then new series from `scripts/backlog-002.md` (e.g. #1 lift 13th floor, #30 papa's call from my own number, #45 intercom "guard bol raha hoon").
