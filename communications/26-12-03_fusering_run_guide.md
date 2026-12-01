# Meeting 7: Fusering run guide

Thu Dec 3 · 11:05 AM · Rm 183. Members design a keyring in Figma + Onshape and submit it to Hack Club's Fusering YSWS, who print and ship it with a carabiner and stickers.

- Member page: https://cs.fraserhacks.dev/meeting5 (put this on the projector, not the Figma deck)
- Instagram post: https://cs.fraserhacks.dev/meeting5/post (screenshot at 1080 × 1080)
- Original deck: https://www.figma.com/deck/gX6MAxP5ipzvqXmF9K3tIt/Fusering-Workshop---Onshape-Edition
- Program: https://fusering.hackclub.com · Submit: https://submit.hackclub.com/fusering-v2 · Club workshops: https://clubs.hackclub.com/workshops

## Rules to repeat out loud

- Own art only. No AI at any step, no logos they didn't make. Hack Club rejects these.
- Max 80 × 80 × 6 mm, at least 2.5 mm thick everywhere, flat bottom.
- Made in Onshape (or Fusion). Tinkercad and plain "rectangle with a name" designs get rejected.
- Ages 13 to 18. Submitting asks for legal name, birthday, email and home address, and needs identity verification.

## This week

- [ ] **Tue:** sign in at clubs.hackclub.com/workshops and apply for the Fusering workshop. Workshop members can skip the ID check, and the club gets everyone's designs bundled with extra stickers. Read what it asks you to do after the meeting (roster, bulk submission, etc.) and note it here.
- [ ] **Tue:** post the announcement (`26-12-01_fusering_announcement.md`) in Classroom and Instagram, and send in the morning announcement.
- [ ] **Wed:** do the whole guide yourself on a school laptop on school wifi. Check Figma, Onshape, cloudconvert and printables.com all load (some school filters block one of them). Time yourself, members will take about 2×.
- [ ] **Wed:** keep your test document open. If something breaks for someone you can show the fix in yours.
- [ ] **Wed:** print your test keyring (and a carabiner if we have any) to pass around. Seeing the real thing sells it.
- [ ] Print the usual trinkets.
- [ ] Bring every spare mouse we have. Trackpad users struggle hardest with orbit and pan.
- [ ] Power bar + extension cord. Onshape and Figma drain batteries fast.

## Room setup (before 11:05)

1. Projector on cs.fraserhacks.dev/meeting5, Draw tab open.
2. Your Figma file and Onshape document open in other tabs for live demos.
3. Mice and power bar out on the front table, test keyring next to them.
4. Write on the board: `cs.fraserhacks.dev/meeting5` and `Max 80 × 80 × 6 mm · 2.5 mm min · your own art`.

## Run of show (~55 min)

| Time | What | Notes |
| --- | --- | --- |
| 0:00 | Intro (3 min) | Pass the test keyring around. "Draw it, CAD it, Hack Club mails it to you free." Rules. Everyone opens the page. |
| 0:03 | Accounts (5 min) | Anyone without Onshape + Figma signs up now. Personal email, not pdsb.net (school accounts can block sign-ups). One exec walks the room. |
| 0:08 | 01 Draw (12 min) | Demo live: text in a thick font, duplicate, fat stroke, Outline stroke, Flatten. Tell them to keep it simple. A name plus one small icon is plenty for today. |
| 0:20 | 02 DXF + 03 Import (6 min) | Fast. Watch for anyone importing the SVG directly. |
| 0:26 | Moving around (2 min) | Show orbit, pan, zoom and the view cube on the projector. |
| 0:28 | 04 Extrude + 05 Details (8 min) | Body 2.5–3 mm, letters ~4 mm. |
| 0:36 | 06 Scale (6 min) | Calculator is on the page. Common stuck point, walk around. |
| 0:42 | 07 Hole (7 min) | Second most common stuck point. |
| 0:49 | 08 Ship it (5 min) | Export STEP + STL. Printables and submitting can be done at home, just make sure they know where. |
| 0:54 | Wrap | Trinkets, photos of screens for Instagram, remind them to submit by tonight. |

If they're behind at 0:36, stop demoing and walk the room. Anyone who doesn't finish can follow the page at home, it's the full guide.

## Common problems

- **DXF imports as hundreds of tiny pieces / weird lines.** The outline wasn't outlined and flattened in Figma. Back to Figma: select the outline → Outline stroke → Ctrl + E, re-export.
- **Letters are missing or hollow after import.** Same fix. Also make sure the text layer isn't hidden when exporting.
- **Import DXF button isn't there.** They're not inside a sketch. Click Sketch first, then the Top plane.
- **Can't click the letters after the first extrude.** The sketch got hidden. Eye icon next to it in Features.
- **Letters became a separate part.** Extrude was on New instead of Add. Edit the extrude and switch it to Add.
- **Keyring is 2 metres long.** Normal before step 06. That's what the scale step is for.
- **Scale squished the thickness.** Z wasn't 1. Edit the Transform and set Z scale to 1.
- **Hole doesn't go all the way through.** Edit the Remove extrude and set the end to Through all.
- **Can't rotate on a trackpad.** Hand them a mouse, or use the view cube corners.
- **Figma or Onshape won't load.** School filter. Try a phone hotspot or have them pair with someone.
- **"Can I trace a logo / use AI art?"** No. It will be rejected.

## After the meeting

- [ ] Post photos to Instagram.
- [ ] Do whatever the clubs portal asks for workshop submissions.
- [ ] Get people to add their keyring at cs.fraserhacks.dev/submit?meeting=7 so it shows on the meeting page and home page.
- [ ] Once the meeting is done, move `upcoming: true` in `src/lib/data.js` to the next meeting.
- [ ] Optional: print the best few designs at club next week for the "Club trinket" challenge.
