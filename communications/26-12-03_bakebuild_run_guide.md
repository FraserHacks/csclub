# Meeting 7: BakeBuild run guide

Thu Dec 3 · 11:05 AM · Rm 183. Members trace an outline in Onshape, extrude it into a cookie cutter and submit it to Hack Club's BakeBuild YSWS, who ship it to their house.

- Member page: https://cs.fraserhacks.dev/meeting6 (put this on the projector)
- Instagram post: https://cs.fraserhacks.dev/meeting6/post (screenshot at 1080 × 1080)
- Original guide: https://bakebuild.hackclub.com/guide · Slides: https://user-cdn.hackclub-assets.com/019ee9f0-4584-7836-a0b9-316d40a5b0da/bakebuildguidev4.pdf
- Program: https://bakebuild.hackclub.com · Submit: https://forms.hackclub.com/t/cecBQMan6Jus · Club workshops: https://clubs.hackclub.com/workshops

## Rules to repeat out loud

- Maximum 100x100x100mm on each cutter.
- Any CAD software accepted, but Onshape preferred!
- Up to 3 cutters per person for clubs! 3 cutters REQUIRED for individuals.
- Time tracking not required!

## This week

- [ ] **Tue:** to run a workshop you must have first completed BakeBuild. Do the guide yourself and submit.
- [ ] **Tue:** apply for the BakeBuild workshop at clubs.hackclub.com/workshops and follow the steps there. Note what it asks you to do after the meeting here.
- [ ] **Tue:** post the announcement (`26-12-01_bakebuild_announcement.md`) in Classroom and Instagram, and send in the morning announcement.
- [ ] **Wed:** check Onshape, 3dviewer.net and the submit form load on a school laptop on school wifi.
- [ ] **Wed:** keep your test document open for live demos.
- [ ] **Wed:** print your test cutter to pass around.
- [ ] Print the usual trinkets.
- [ ] Bring every spare mouse we have.
- [ ] Power bar + extension cord.

## Room setup (before 11:05)

1. Projector on cs.fraserhacks.dev/meeting6, Start tab open.
2. Your Onshape document open in another tab for live demos.
3. Mice and power bar out on the front table, test cutter next to them.
4. Write on the board: `cs.fraserhacks.dev/meeting6` and `Max 100x100x100mm`.

## Run of show (~55 min)

| Time | What | Notes |
| --- | --- | --- |
| 0:00 | Intro (3 min) | Pass the test cutter around. Rules. Everyone opens the page. |
| 0:03 | 01 Start (7 min) | Onshape accounts, new "Cookie Cutter" document. Anyone without an outline sketches one now. Keep it simple. |
| 0:10 | 02 Import (7 min) | Import the image, Sketch on Top plane, Insert image. Do not confirm the sketch yet. |
| 0:17 | 03 Dimension (4 min) | Under 100mm x 100mm. |
| 0:21 | 04 Trace (12 min) | Spline tool. Do not undo while making the outline. |
| 0:33 | 05 3D time (8 min) | Thin extrude 2mm thick, 12.7mm deep. Border ~5mm thick, ~2mm deep. |
| 0:41 | 06 Export (5 min) | Screenshot, then STEP export. |
| 0:46 | 07 Check (4 min) | 3dviewer.net, XYZ under 100mm. |
| 0:50 | 08 Bake it (4 min) | Submit form. Can be done at home. |
| 0:54 | Wrap | Trinkets, photos of screens for Instagram, remind them to submit. |

## Common problems

From the guide:

- **Can't find Insert image.** Click "Sketch" in the top left, then the "Top" plane. Insert image is under the folder icon (top middle).
- **Confirmed the sketch too early.** Do not press the green checkmark until the image is inserted, dimensioned and traced.
- **Messed up the spline.** Do not try undoing while making the outline. You can edit the points of your spline after confirming it.
- **Too big.** Make sure the XYZ sizes don't exceed 100mm. Reshape it with https://www.youtube.com/watch?v=_cFTrdposH0

## After the meeting

- [ ] Post photos to Instagram.
- [ ] Do whatever the clubs portal asks for workshop submissions.
- [ ] Get people to add their cutter at cs.fraserhacks.dev/submit?meeting=7 so it shows on the meeting page and home page.
- [ ] Once the meeting is done, move `upcoming: true` in `src/lib/data.js` to the next meeting.
