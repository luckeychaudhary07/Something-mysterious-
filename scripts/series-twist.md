# TWIST SERIES — relatable Indian home/village horror (owner's orders 2026-12-21)

Template = the SAME as the loved standalone shorts (Horror Cinema Toon 9:16, ≤ 50 s, 85–95 spoken words, multi-voice, loud mix).
The old series (Teen Thaali, 3:10 Ki Call, Deewar Ki Ginti, Ulti Ghadi) are DROPPED by the owner: never make Part 2+ of them.

## ROTATION (owner's rule)
- A SEASON = three different series (A, B, C), each exactly 5 parts (owner allows 4–6; keep the three equal).
- Each day makes 3 shorts: the NEXT part of A (18:00), B (18:10), C (18:30). Day 1 = Part 1 of A, B, C; day 2 = Part 2 of A, B, C; … day 5 = Part 5.
- State lives in `scripts/series-state.json` (done = parts already made/scheduled). Update it after every upload.
- When all three reach their last part, FIRST write the next season (3 new series with outline + a cliffhanger per part, different from every earlier series, using the lessons below), commit it, then make its Part 1s the next day.

## END OF EVERY PART (owner's rule)
- Part N is not the last part and Part N+1 is NOT yet scheduled (normal case, because Part N+1 goes out tomorrow):
  last spoken line "Agle part mein pata chalega... Part N+1 kal aayega, dekhna hai toh comment karo Part N+1."
  End card `smEndPart(c,t,a,'AGLA PART ZAROOR DEKHNA','💬 COMMENT KARO: PART N+1','PART N+1 KAL', at('Something Mysterious',a))`.
- If scripts/scheduled.json already shows Part N+1 of this series as uploaded (catch-up/re-make): say "Part N+1 aa chuka hai, channel par dekh lo." and the card `'AGLA PART AA CHUKA HAI','▶ DEKHO: PART N+1','PART N+1 OUT'`. Never ask for a comment then.
- FINAL part: no comment ask. One closing line (cold twist), card with SOMETHING MYSTERIOUS + "NAYI KAHANI KAL".
- NEVER say follow / subscribe / like.
- YouTube title: `<Series name> Part N: <hook>... par <impossible truth in CAPS> 😨 #horror`. Description: Hinglish teaser, a line `Pichla part: https://youtube.com/shorts/<videoId of Part N-1>` (from scheduled.json; none for Part 1), and for non-final parts `Part N+1 kal 6 baje. Dekhne ke liye comment karo: Part N+1`; #shorts.
  (Old parts' descriptions are NOT edited later: it would cost extra Zapier tasks; the budget is exactly 3 a day.)

## EVERY PART
- Hook in the first 2 s (a familiar thing + an impossible truth), a creeping wrong detail every 4–5 s, ONE big scare, then a CLIFFHANGER in the last 5 s at the most frightening point.
- Parts 2+ start with a ONE-line recap ("Kal raat...").
- Keep cast and look identical across parts (copy the cast constants from Part 1's story.js). Never repeat a ghost behaviour. No gore: suggestion, cold detail, checkable proof.

## What the best-selling horror books teach (research 2026-12-21: BookRiot, Goodreads, Penguin Random House, Medium) — the owner liked all of these
- Familiar thing suddenly wrong (a well, milk packet, a thread) — the home is the horror.
- Slow gaslighting with small checkable proof (a footprint, a date, a count) — others doubt the hero.
- A rule + a counter (Ring: 7 days; here 3 calls, dates, 9 threads) so viewers wait for the next number.
- Old folk belief in a modern home (kuan, mannat ka dhaaga, dudhwala ki adhoori round).
- Subtle beats gory: a cold twist, a wet footprint, a voice that is almost right.

## SEASON 1

### SERIES A — "Kuan Bulata Hai" (18:00, 5 parts)
Cast: Aman (19, blue hoodie, city boy), Dadi (white saree, old voice), Maa (GEN_WOMAN; only a voice/phone at first), the Kuan (well in the aangan, its voice = Maa's voice). Set: old village house, aangan, well with rope, night.
RULE (Dadi): "Suraj dubne ke baad kuan jo bhi pukare, jawab mat dena. Teen baar jawab diya toh kuan le jaata hai."
1. Hook "Gaon ke kuen se meri Maa ne awaaz di... par Maa toh Delhi mein thi." Aman answers "Haan Maa?" (answer 1). Dadi screams. CLIFF: the rope pulls up by itself, a wet palm on the rim: "Ek."
2. Wet footprints from the well to his bed every morning (count = answers). Dadi locks the well with a stone; at night Maa's voice comes from INSIDE the house — from Dadi's room while Dadi's lips don't move. CLIFF: he stays silent but his own mouth says "Haan Maa" in the dark: "Do."
3. Dadi's secret: her sister Kamla answered three times fifty years ago; the photo shows a wet-haired girl by the well. Aman phones Maa: "Beta, main toh kuen ke paas khadi hoon, tere saath" — Maa reached the village by night bus. CLIFF: two Maas: one at the gate holding his hand, one calling from the well, both: "Aman."
4. Test: ask what only Maa knows (her lori / his nickname). The one holding his hand answers wrong, no shadow, wet palm: "Aman... ek baar aur bol de." The real Maa is down the well, her voice through the phone. CLIFF: the fake Maa grips him: "Teesra jawab de."
5. FINAL: Dadi tells him to answer the well with Kamla's name instead of "haan" — the well must give back one. Real Maa is pulled out alive. Cold twist: the well calls once more, in Dadi's voice; Dadi, standing beside him, whispers "Mat bol... wo Kamla nahi, main hoon jo wapas aayi thi."

### SERIES B — "Dudh Ke Packet" (18:10, 5 parts)
Cast: Riya (22, yellow kurta), Mummy, Papa, Chhotu (little brother), Sharma Aunty (neighbour, elder voice), the Dudhwala (cap, face never shown, steel can). Set: a flat, front door, fridge, dawn.
RULE (Sharma Aunty): "Jis packet par naam likha ho, usey kabhi garam mat karna."
1. Hook "Subah darwaze par dudh ke 5 packet the... aur hum sirf 4 log hain." Names in red marker: Papa, Mummy, Riya, Chhotu with dates; the 5th has no name, date = TODAY. Bill says 4. CLIFF: night knock, the cap-wala man with a steel can: "Mera packet wapas de do, mujhe aaj hi ghar jaana hai." Under the cap: nothing.
2. Papa's packet date = tomorrow; thrown away, it is back in the fridge. CCTV shows no one. Chhotu boils the wrong packet by mistake. CLIFF: Papa's packet curdles into lumps at 3 pm and white milk runs from Papa's ear.
3. Sharma Aunty: twenty years ago milkman Ramu died on his 4 am round; the last packet was refused; since then each family in this flat gets packets. Old bills in the meter box show 5 packets for every family. CLIFF: Riya's own packet date has moved to TODAY and the 5th packet now has Aunty's name.
4. They try to return packets with money; the money comes back in the fridge. "Ek packet, ek jaan." Papa is dragged to the door by an unseen hand; Riya pours her packet's milk on the doorstep as an offering. CLIFF: Papa breathes — and every packet in the fridge now reads Riya, TODAY.
5. FINAL: Riya meets the Dudhwala at 4 am; he wants only to finish his round: deliver the last (5th) packet to the next flat. She does. Cold twist: the next morning the new tenants' door has 6 packets, the 6th in Riya's own handwriting: "Riya — kal."

### SERIES C — "Mannat Ka Dhaaga" (18:30, 5 parts)
Cast: Meera (17, orange dupatta), Baba (sick father, later recovered), Buddhiya (old woman at the peepal, elder voice), the Peepal woman (ghost, Maa's face). Set: village, big peepal with red threads, Meera's courtyard, night.
RULE (Buddhiya): "Har mannat ka dhaaga ek karz hai. Nau dhaage poore hue toh peepal ghar le jaata hai."
1. Hook "Maine peepal par dhaaga bandha... Baba theek ho gaye... par ab mere haath mein ek dhaaga bandha hai, jo maine bandha hi nahi." CLIFF: 3 am, Baba stands in the courtyard facing the peepal, eyes unblinking: "Meera... ek dhaaga aur."
2. Baba never blinks, eats only raw rice, no shadow in the lamp. Wrist threads: 2. She cuts one; Baba falls ill; the thread grows back. CLIFF: counting — three threads, and the tree outside her window has one loose red thread pointing at her door.
3. Folklore: thirty years ago her own mother tied threads for Meera's birth; Maa is the 9th thread, the peepal "rakh gaya". CLIFF: the bark opens into Maa's face: "Meri bachchi, mere dhaage utaar de."
4. She unties her mother's eight threads; each thread undone takes back one granted wish from the village (rain, a harvest, a child's fever). CLIFF: the child of the village collapses — she must choose between Maa and the child.
5. FINAL: she ties the 9th thread on herself willingly: "Maa ko chhod do." Maa walks out of the tree. Cold twist: next full moon a new girl ties a thread for her sick brother — and the peepal's bark now shows MEERA's face: "Mat bandh."
