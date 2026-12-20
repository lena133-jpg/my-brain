# Animated reel reference: "This is Lenka" narrator reels and the Mini Lenka character

Written 2026-12-20 from the transcript of Claude Code Remote session `session_01BaPcvVtsjesSLwKQVWoqEh` ("Instagram reel", runs on Lenka's Mac, project `/Users/lenkamerkova/Projekty/Personal Brand`). Events read: all 27 pages, from the first message (2026-12-19 07:19 UTC) to the last (2026-12-20 06:07 UTC).

**How to read the source marks.** Every claim below comes from the transcript. The mark says which part of it:

- **[L]** Lenka's own message (quoted in the original Slovak, typos and dictation errors kept).
- **[A]** a text reply of the session's Claude to Lenka.
- **[C]** a tool call made in the session (shell command, file write, image prompt) or its printed result.
- **[S]** one of the five compaction summaries inside the transcript (written by the session's Claude about its own earlier work; second-hand).
- **[R]** a report from a reviewing subagent inside the session (not Lenka's words).

Nothing here was checked on her Mac. I saw no image and no video and heard no audio; every description of how something looks is the session's own wording or the wording of an image prompt. Gaps are listed in section 8 and not filled.

---

## 1. What the animated reel format is

- **Name and origin.** "This is Lenka" narrator reels, modelled on @thesillyduck's "This is Dixita" (reference R14, `https://www.instagram.com/reel/Dg0CpS2CuUZ/`). A male AI narrator introduces her in the third person with dry humour; she appears as a big-head doll ("Mini Lenka") in an animated story. [A][S]
- **Aspect and size.** 1080×1920, 30 fps, H.264 + AAC. [C]
- **Length.** Part 1 "This is Lenka": 41.15 s. "Seventh child": 42 s (v1–v5), 44.8 s (v6). The review team asked for about 35 s; not done. [C][A]
- **Structure of the current template (v6, composition `Seventh`).** About 20 short shots per episode, each with its own background, a slow camera push, the doll or a head close-up or an object-only shot, props that pop in, stamps that slam in, word-by-word captions. v2 had 9 scenes in 42 s; from v3 it is 20–21 shots. [A][C]
- **Voice.** Not her voice and not a clone. An ElevenLabs stock voice, "Adam - Dominant, Firm", model Eleven v4, stability 50, similarity 75, steering tags `[deadpan]`, `[short pause]`, `[dry]` (not spoken). Generated in her Chrome extension where she is logged in, free plan (10,000 credits a month, about 670–680 per script; 9,338 left before the v4 take). Each generation gives two takes; the session picked one by transcript. [A][S][C]
  - Earlier voices: macOS "Daniel" placeholder (never meant for release), Instagram Edits TTS "calm" (rejected by Lenka as too slow and strange). [A][L]
  - The doll does not speak in these reels. A lip-synced talking head (her own voice driving the doll's mouth) was built earlier as a separate test and is not used in the narrator format. [A][S]
- **Music.** None in any delivered version. Only a reviewer suggested a music-box bed. [R]
- **Sound effects.** From v5: a synthetic SFX track (pop on every appearance, whoosh on cuts, thud on stamps, ding, sparkle, alarm ring, click on follow), mixed quietly under the voice. Nobody has heard it; the session cannot hear audio. [A][C]
- **Captions.** Burned in, word by word, chunks of up to 4 words. Normal words in Inter Tight 800 (84 px, off-white with a dark outline); accent words in Gaegu Bold (150 px, butter yellow, dark outline, rotated −3°). Position: `top: 370–380` px, moved down from 210 after her feedback; from v6 a per-shot `cap` value moves them off the face on close-ups. [C][A]
- **Caption text under the post.** On the ElevenLabs free plan the session told her to add "voice: elevenlabs.io". The session says this term is its own understanding and was not verified. [A]
- **Typical episode.** One topic, one punchline, told as a family story: her six businesses are the "older children", her Instagram profile is the "seventh child" (a phone swaddled like a baby). Ends with a follow line and, from v6, "next: no. 1". [A][C]

Approved script of part 1 (v3 script, Adam voice) [C]:

```
This is Lenka.
She's an ex-auditor whose ambitions are slightly bigger than her calm.
One day, while everything was perfectly fine, she quit her nine-to-five and moved to Asia.
Because apparently, a calm life was never an option.
Now she lives in a new city every couple of weeks, treats the gym like therapy, and reads psychology books on the beach and calls it research.
She has seventeen tabs open in her head. At all times.
She romanticises everything. Even her to-do list.
Is she trying to slow down? Yes.
Is it going well? Absolutely not.
Anyway, that's Lenka. Maybe follow along before she opens another tab.
```

Script of "Seventh child" v6 (the latest render) [C]:

```
Lenka has six children that pay for her life. They're businesses. This is her seventh child. It's an Instagram profile. It's three weeks old. It earns nothing. It has never once offered to. And it takes more of her time than she'd ever admit. It cannot be left alone for one hour. She has tried. She checks its views. Constantly. For research. Her older children are not impressed. They were never checked on like this. Etsy has worked for three years. Nobody ever asked how its day was going. The coloring books sell while she sleeps. She does not sleep. She checks views. Will it ever pay for her life in Asia? Lenka says yes. The narrator has seen the numbers. Follow along. Someone should witness this.
```

---

## 2. Her character ("Mini Lenka")

### 2.1 What it is technically

**It is not drawn.** There is no vector drawing, no SVG, no rig, no Lottie, no canvas drawing of the character. The character is a set of **AI-generated raster images** (PNG with transparency) made with Canva's `generate-image` tool in her Canva account, cut out, and then moved around as flat stickers in **Remotion** (React, rendered to MP4). Expression changes are image swaps. [C][S]

### 2.2 Look, as defined by the image prompts

The base prompt that produced doll v1 (the one she accepted with "Áno, pokračuj") [C]:

> A photorealistic "mini me" bobblehead character of the woman in reference image 1, full body, standing straight and facing the camera, arms relaxed at her sides, feet together. Proportions: an oversized head, about one third of the total height and wider than her shoulders, on a small, short, doll-like body with short legs. The face must be exactly her face from reference image 1 (same eyes, nose, lips, brows, skin tone), looking straight into the camera with a soft, confident half-smile. Her long, wavy dark-brown hair falls in big volume around the head down to her chest. Outfit taken from reference image 2: a white crinkled linen halter top tied at the front and wide-leg white linen trousers, a delicate pearl necklace, black oval sunglasses pushed up on top of her head, simple white sneakers. Style: realistic photo texture with a soft, polished, slightly 3D-rendered finish, like a premium collectible figurine. Soft even studio light from the front, gentle shadows. The figure is cut out as a sticker with a clean, thick white outline around the whole silhouette, centered on a plain solid light grey background with generous space around it. No text, no watermark, no logos.

Pattern for every later outfit and pose (references: her face photo + doll v1) [C]:

> The exact same "mini me" figurine character as in reference image 2, with the face of the woman in reference image 1 (same green eyes, brows, nose, lips, skin), in a new outfit. Full body, standing straight, facing the camera, … Proportions: an even bigger head than in reference image 2, about one third of the total height and clearly wider than her shoulders, on a small, short, doll-like body. Long wavy dark-brown hair with big volume falling to her chest. Small gold hoop earrings. Soft, confident half-smile, looking into the camera. Outfit: … Style: same as reference image 2, realistic photo texture with a soft polished 3D figurine finish, soft even studio light from the front. The figure has a clean thick white sticker outline and stands centered on a plain white background with generous space around. No text, no watermark, no logos.

So, per the prompts: [C]

- **Proportions:** head about one third of total height, wider than the shoulders; small, short, doll-like body with short legs; front-facing, standing straight.
- **Face:** her real face (green eyes), photoreal texture with a polished "collectible figurine" 3D finish. The session noted the face came out "trochu uhladená". [A]
- **Hair:** long, wavy, dark brown, big volume, to the chest. The head-only version has shorter hair than the body dolls. [S]
- **Jewellery:** small gold hoop earrings.
- **Line weight:** there are no drawn lines. The only "line" is the white sticker outline: baked into the generated image ("clean thick white outline") and reinforced in code by `STK` = four white 5 px `drop-shadow`s plus a soft brown shadow `drop-shadow(0 14px 14px rgba(66,43,35,.35))`. [C]
- **Colours of the character itself:** no hex values exist anywhere in the transcript. Colours are only words in prompts (white linen, mocha brown, butter yellow, cream, dark-brown hair, green eyes).

### 2.3 Outfits and poses that exist

Standing dolls, `/Users/lenkamerkova/Projekty/Personal Brand/studio/public/minime/` [C]:

| File | Size | Outfit (from prompt or reply) |
|---|---|---|
| `mini-lenka-v1.png` | 673×1597 | white linen halter set, sunglasses on head |
| `mini-lenka-gym.png` | 648×1651 | mocha gym set, tote, water bottle |
| `mini-lenka-coffee.png` | 691×1646 | cream knit sweater, iced latte, notebook |
| `mini-lenka-travel.png` | 747×1611 | hoodie, belt bag, passport, turquoise suitcase |
| `mini-lenka-sundress.png` | 1080×1920 | butter-yellow linen sundress, straw tote |
| `mini-lenka-scooter.png` | 1080×1920 | shorts, iced coffee, helmet |
| `mini-lenka-pilates.png` | 1080×1920 | pilates set, smoothie, mat |
| `mini-lenka-beach.png` | 1080×1920 | straw hat, white linen shirt and shorts, coconut |
| `mini-lenka-sunset.png` | 1080×1920 | mocha satin slip dress |

Single-image poses with the expression baked in, `/Users/lenkamerkova/Projekty/Personal Brand/studio/public/seventh/` [C]:

- `doll_cradle.png` (729×1688): cradles a phone swaddled in a muslin blanket, "proud, slightly smug closed-mouth smile and one raised eyebrow". Canva asset `MAHeO5Z8fMI`.
- `doll_floor.png` (1000×1700): slumped on the floor, exhausted, baby bottle and phone.
- `doll_bed.png` (818×1700): top-down in bed, sleep mask on forehead, phone above face.

Prompts written but with no evidence of a finished file: lifting the bundle overhead, pushing a pram. [C]

### 2.4 Expressions

Head-only stickers, all on the same 1080×1350 page and aligned to each other, `/Users/lenkamerkova/Projekty/Personal Brand/studio/public/minime/faces/` [C]:

`neutral, smile, laugh, smirk, surprised, worried, eyeroll, wink, blink, talk-a, talk-e, talk-o, talk-s` (13 files).

- Made by generating a neutral head (Canva asset `MAHeK6taH58`, prompt: "Only the head of the 'mini me' figurine character… cut off just under the chin with no neck and no shoulders, exactly like a head sticker… calm and neutral"), then one edit prompt per expression: "Edit the reference image: keep the exact same head sticker, same face, same hair… Change only the facial expression: …". [C]
- Expression wording used: big happy smile with upper teeth; surprised, brows high, round "oh" mouth; worried, inner brows up, awkward sideways grimace; sceptical, one brow raised, one-sided closed smirk; laughing out loud, eyes almost shut; wink (left eye closed); eye-roll with flat mouth; blink; mouth shapes slightly open / "ah" / "ee" / "oo". [C]

**Expressions on the body dolls.** The body dolls came out with a slightly different face than the head, so each expression is composited onto each doll: [S][C]

- `studio/work/story/place.py` finds the face in each doll by template matching the neutral face region (340,390)–(750,900) at scales 0.4–0.95 and writes `place.json` (scores 0.93–0.97, scale ≈0.63–0.70).
- `studio/work/story/expr.py` warps each expression into doll space, blends it with a soft elliptical mask covering the whole forehead and stopping at the chin, shifts colour by (doll − neutral) so skin tone matches, and writes `studio/public/story/<doll>-<expr>.png` (9 dolls × 12 expressions; `talk-s` is not in the list). Files must be re-cropped to the alpha bounding boxes stored in `place.json` after every run.

### 2.5 How it moves (all in code, `Doll`, `Fig`, `Head` components) [C]

- **Entrances:** `pop` (spring scale 0.55→1), `walk` (slides in with a bounce and ±4° rock over 0.6 s), `drop` (falls from above).
- **Idle:** vertical bob `sin(t·3.4)·7 px`, sway `sin(t·1.9)·1.6°`.
- **Blink:** automatic, a 0.12 s `blink` image every 2.6 s while the expression is neutral, smile or smirk.
- **Expression change:** image swap plus a "boing" squash and stretch (`exp(−r·7)·sin(r·26)`); shake on `surprised`, hop on `laugh`, −3° tilt on `eyeroll`.
- **Head close-up:** the same doll image cropped inside a round frame with a ring.
- **Lip-sync (separate test, not in the reels):** `studio/work/minime/lipsync.py <audio.wav> <words.json> <out.mp4> [plan]` swaps mouth shapes by loudness and spectral brightness of her voice inside a soft mouth mask, adds blinks and a head sway. [C]

### 2.6 Other characters and props [C][A]

Folder `/Users/lenkamerkova/Projekty/Personal Brand/studio/public/seventh/`:

- **Six "older children" (her businesses):** photoreal cut-out objects with CSS googly eyes (`Eyes`: white 64 px circles, 5 px brown border, 30 px brown pupil, optional rose eyelid). `p_stall` / `p_stall2` (Etsy market stall; `p_stall2` shows tablets, a laptop, phone cases and t-shirts), `p_bagpink`, `p_bagyellow` (two Shopify shops), `p_books` (colouring books), `p_tee` (merch), `p_pinboard` (Pinterest). From v5 they appear in group shots as dark silhouettes labelled "no. 1"–"no. 6" with an emoji accessory (🎩 🎀 🎀 🎧 🕶️ 🧢) and a personality label; they reveal with a sparkle when the script names them.
- **The seventh child:** `p_baby`, a photoreal phone swaddled in a blanket with a pink knitted hat; the face (eyes, smile, crying mouth, tears) is drawn in code on its blank screen (`Bub`).
- **Narrator:** `p_mic`, a retro microphone with eyes.
- **Other props:** `p_clock, p_bottle, p_piggy, p_pram, p_coconut, p_scooter, p_suitcase, p_crib, p_cash, p_medal, p_passport, p_noodles, p_palm, p_register, p_pacifier, p_icedcoffee`. All generated as 3×2 or 3×3 sheets on chroma green, keyed and split by script.
- **Movement of props:** 8 fps "boil" jitter (stop-motion look), `Pop` spring entrance, `Slam` for stamps.

### 2.7 Palette, fonts, textures of the template (these do have hex values) [C]

Current (from v3, `Seventh.jsx`):

| Name | Hex | Name | Hex |
|---|---|---|---|
| ROSE | `#DBA1A2` | TOB (Tobago) | `#422B23` |
| ROSE2 | `#C4777B` | TOB2 | `#5A3D32` |
| PINK (Vanilla Ice) | `#EFD8D6` | CREAM (Fantasy) | `#F7F3ED` |
| SAGE (Silver Sand) | `#C2C6B9` | BUT | `#F3E7B4` |
| SAGE2 | `#98A08B` | WHITE | `#FFFDF8` |
| GOLD | `#C9A24B` | | |

- Brand palette since 2026-12-15 per her brand profile: Fantasy `#F7F3ED`, Vanilla Ice `#EFD8D6`, Silver Sand `#C2C6B9`, Rose `#DBA1A2`, Tobago `#422B23`. [S]
- Old palette, still used in part 1 (`ThisIsLenka.jsx`): espresso `#2E2219`, mocha `#6B4A33`, butter `#F1ECC8`, cream, greige. [S]
- **Fonts:** Inter Tight 800 (`studio/public/fonts/InterTight-800.woff2`) and Gaegu Bold (`studio/public/v5/fonts/Gaegu-Bold.ttf`). Rule carried from her project file: only these two; italic serif reads as "AI" and is rejected. [C][S]
- **Backgrounds in code:** `Curtain`, `Room` (striped nursery wall + floor), `Wall` (sage wallpaper with gold frames), `Rays`, `Ging` (gingham), `Night` (stars + moon), `Photo` (her real Asia photos `studio/public/narrator/bg_7284.jpg`, `bg_7535.jpg`, `bg_7368.jpg`, `bg_7256.jpg` with a slow zoom). Over everything: SVG fractal-noise `Grain` at 0.32 opacity (multiply) and a brown vignette. [C]

### 2.8 Files that hold the character (paths on her Mac) [C][S]

- Dolls: `/Users/lenkamerkova/Projekty/Personal Brand/studio/public/minime/mini-lenka-*.png`
- Expressions: `/Users/lenkamerkova/Projekty/Personal Brand/studio/public/minime/faces/*.png`
- Doll × expression composites: `/Users/lenkamerkova/Projekty/Personal Brand/studio/public/story/<doll>-<expr>.png`
- Story poses and props: `/Users/lenkamerkova/Projekty/Personal Brand/studio/public/seventh/`
- Animation code: `/Users/lenkamerkova/Projekty/Personal Brand/studio/src/Seventh.jsx` (current template), `/Users/lenkamerkova/Projekty/Personal Brand/studio/src/ThisIsLenka.jsx` (part 1)
- Compositing scripts: `/Users/lenkamerkova/Projekty/Personal Brand/studio/work/story/place.py`, `expr.py`, `place.json`
- Lip-sync: `/Users/lenkamerkova/Projekty/Personal Brand/studio/work/minime/lipsync.py`
- Character note: `/Users/lenkamerkova/.claude/projects/-Users-lenkamerkova-Projekty-Personal-Brand/memory/mini-lenka-character.md`
- Canva reference assets: her face photo `MAHeKt2Vc4s`, beach outfit photo `MAHeKu1M3OM`, doll v1 `MAHeKgCJ2is`, neutral head `MAHeK6taH58`.
- Overview images: `cuts-preview/mini-lenka-outfits.jpg`, `mini-lenka-summer.jpg`, `mini-lenka-faces.jpg`.

---

## 3. The production pipeline actually used

### 3.1 Tools [C][S]

| Step | Tool |
|---|---|
| Reference download | Instagram embed / `api/v1/media/<id>/info/` in the logged-in in-app browser, then `curl` |
| Transcripts and word timings | `~/.whisper-env/bin/python edit-tools/tr.py <outdir> <file>` → `<file>.json` |
| Character, poses, props, backgrounds | Canva connector `generate-image` (poll `get-generate-image-job`); about one image per 5 minutes ("Your credit usage is cooling down") |
| Full-size export | first `create-design` → `export-design`; after AI credits ran out: `edit-design-v2` `add_image` on helper design `DAHeKy87WUA` (or `DAHeKlwpJBc`), commit, `export-design` PNG width 2160–3240, quality pro, with transparent background where it worked |
| Cut-out | `npx hyperframes remove-background in.png -o out.png` (run from `studio/`); it deleted props twice (suitcase, swaddled phone), so white flood-fill keying or a union of both masks is used; green sheets keyed in Python (`g − max(r,b)`, connected components) |
| Voice | ElevenLabs web app in her Chrome extension; download both takes from `~/Downloads/ElevenLabs_<date>_Adam - Dominant, Firm_pre_s50_sim75_v4.mp3` |
| Voice clean-up | `ffmpeg -af "silenceremove=stop_periods=-1:stop_duration=0.42:stop_silence=0.28:stop_threshold=-42dB,loudnorm=I=-14:TP=-1.5:LRA=7" -ar 48000 -ac 1` |
| SFX | `studio/work/seventh/sfx.py <out.wav> <dur> <events.json>`: reads cut times and `Pop`/`Slam` times out of `Seventh.jsx` and synthesises the track |
| Animation and render | Remotion, compositions `ThisIsLenka` and `Seventh` registered in `studio/src/Root.jsx` |
| Quality check | frame tiles with ffmpeg, re-transcribing the finished MP4 and comparing with the script, `ebur128` loudness |

Tried and dropped: photo head-warp (`bobble.py`), real video head on the doll (`talk.py`), static photo cut-outs (`Narrator.jsx`), Canva `create-video` (H3 Max, 15 s; the result could not be retrieved), Instagram Edits TTS, Higgsfield/Kling (her account has 0 credits and the connector is read-only). [S][A]

### 3.2 Commands and render settings [C]

```
cd "/Users/lenkamerkova/Projekty/Personal Brand/studio"

# latest episode
npx remotion render src/index.jsx Seventh work/seventh/v6.mp4 \
  --props=work/seventh/job_v6.json --crf=14 --audio-codec=aac --audio-bitrate=320k --log=error

# part 1, Instagram quality
npx remotion render src/index.jsx ThisIsLenka work/story/full-adam-hq2.mp4 \
  --props=work/story/job.json --crf=12 --audio-codec=aac --audio-bitrate=320k --x264-preset=slow

# stills for checking
npx remotion still src/index.jsx Seventh out.jpg --props=… --frame=N --image-format=jpeg --scale=0.33 --log=error

# 720p preview (the chat upload limit is 30 MiB)
ffmpeg -i v6.mp4 -vf scale=720:-2 -c:v libx264 -crf 24 -c:a aac -b:a 160k …-nahlad.mp4
```

- Job file shape: `{"words": [[word, start, end], …], "voice": "seventh/voice_v6.wav", "sfx": "seventh/sfx_v6.wav", "dur": <seconds>}`.
- v6 output: 1080×1920, 44.8 s, 86 MB, integrated loudness −16.1 LUFS (voice alone normalised to −14). [C]
- Shot list: `const SHOTS = [{t0, bg, zoom, oy, cap, el: (t) => …}, …]` inside `Seventh.jsx`; shot times are taken by hand from the word timings. Shot content renders through `<Body key={i} …/>` so React hooks do not break between shots. [S]

### 3.3 Folder layout (under `/Users/lenkamerkova/Projekty/Personal Brand/`) [C][S]

```
studio/src/            Root.jsx, Seventh.jsx, ThisIsLenka.jsx, Narrator.jsx (rejected look), Collage.jsx (cut-out test)
studio/public/minime/  9 dolls + faces/ (13 heads)
studio/public/story/   <doll>-<expr>.png, voice.wav (part 1)
studio/public/seventh/ p_*.png props, doll_cradle/floor/bed.png, voice.wav, voice_asia.wav, voice_v6.wav, sfx.wav, sfx_v6.wav
studio/public/narrator/ bg_*.jpg (her photos), cut-outs of her photos
studio/work/minime/    bobble.py, talk.py, lipsync.py, working files
studio/work/story/     place.py, expr.py, place.json, job.json, el/adam_a|b.*, elevenlabs-text.txt, renders
studio/work/seventh/   job.json, job_asia.json, job_asia_sfx.json, job_v6.json, sfx.py, v6/adam_a|b.wav, v6/events.json,
                       gen/ (sheets, poses), Seventh-v3/v4/v5.jsx.bak, shots_v6.txt, v1…v6.mp4
skripty/this-is-lenka-narrator.md   all scripts, hooks, ideas
research/refs/r12-newmom-collage/, r13-minime/, r14-sillyduck/ (with HOW-MADE.md)
brand-brain/LEARNINGS.md, brand-brain/brand-profile.md, STATUS.md
cuts-preview/          previews sent to her
```

### 3.4 Every delivered file [A][C]

| File | What | Her verdict |
|---|---|---|
| `cuts-preview/collage-test-mystory.mp4` | 27 s cut-out collage test on her real MY STORY footage | technique liked, kept for another format |
| `cuts-preview/mini-lenka-demo.jpg` | photo with enlarged head | rejected |
| `cuts-preview/mini-lenka-v1-demo.jpg` | first figurine doll | "Áno, pokračuj" |
| `cuts-preview/mini-lenka-outfits.jpg`, `mini-lenka-talking-test.jpg` | 4 outfits; real video head on doll | outfits nice; real-head idea rejected |
| `cuts-preview/mini-lenka-talking-v2.mp4`, `mini-lenka-faces.jpg`, `mini-lenka-summer.jpg` | lip-sync head test, 13 faces, 5 summer outfits | "Vyzerá na obrázku nie je zle" but wants video quality |
| `cuts-preview/this-is-lenka-v1.mp4` | 54 s, static photo cut-outs | rejected |
| `cuts-preview/this-is-lenka-animated-v1.mp4`, `-v2.mp4` | 19 s animated doll preview and fix | "veľmi dobrá cesta" |
| `cuts-preview/this-is-lenka-full-v1.mp4` | 50 s, Edits "calm" voice | "Inak super", voice rejected |
| `cuts-preview/hlasy-ukazky.mp4` | 9 voice samples | none chosen; picked ElevenLabs Adam |
| `cuts-preview/this-is-lenka-full-v2-adam.mp4` | 41 s, Adam | "Well, very, very good" |
| `~/Downloads/this-is-lenka-instagram.mp4` | part 1 final, captions lowered (overwritten once) | she said she was going to post it |
| `~/Downloads/lenka-seventh-child-instagram.mp4`, `cuts-preview/lenka-seventh-child-v1.mp4` | seventh child, first look (work files `v2.mp4`/`hq.mp4`) | wants a much higher level |
| `cuts-preview/lenka-seventh-child-v3.mp4`, `-v3-nahlad.mp4`, `~/Downloads/lenka-seventh-child-v3-instagram.mp4` | new palette, 20 shots, emoji props | "stále veľmi AI, veľmi Claude" |
| `cuts-preview/lenka-seventh-child-v4.mp4`, `-v4-nahlad.mp4`, `~/Downloads/lenka-seventh-child-v4-instagram.mp4` | photoreal props, Asia line | "Lepšie." |
| `cuts-preview/lenka-seventh-child-v5.mp4`, `-v5-nahlad.mp4`, `~/Downloads/lenka-seventh-child-v5-instagram.mp4` | mystery siblings, new poses, SFX | "Mne sa to páči." |
| `cuts-preview/lenka-seventh-child-v6.mp4`, `-v6-nahlad.mp4`, `~/Downloads/lenka-seventh-child-v6-instagram.mp4` | new script and hook, team fixes | no reply yet |

Note: the file names skip "v2" for the seventh child; the public "v1" is the work file `hq.mp4`.

---

## 4. Lenka's feedback and rules, in order

Status: **VALID** = still applies; **SUPERSEDED** = replaced later; **DONE** = one-off fix.

| # | When (UTC) | Lenka's words [L] | What changed [A][C] | Status |
|---|---|---|---|---|
| 1 | 19.12 10:00 | "Toto chcem zanechať do úplne iného, ale štýlu videí, nejakého takého kde proste budem potrebovať green screen… chcem, aby si vytvoril tú postavičku mňa, hen takú, ako tam mala tá druhá kreatorka. Aby som to vedela používať v mojich reeloch." | Cut-out collage parked for a green-screen style format; work switched to a "mini me" character | VALID |
| 2 | 10:09 | "You are kidding me, right? Však na tom to nemá nič spoločné s tym preview, čo som ti poslala." | Photo head-warp dropped; AI figurine doll generated in Canva | VALID (never warp a photo) |
| 3 | 10:13 | "Áno, pokračuj" | More outfits | VALID |
| 4 | 11:55 | "Outfity sú pekné, ale potrebujem viacej letných, keďže žijem prevažne v letných destináciách." | 5 summer outfits | VALID |
| 5 | 11:55 | "Veď tá hovoriaca verzia má byť tá animovaná hlava, nie je reálne video. Iba hlas je to, čo ja hovorím." | Real-video head dropped; lip-sync on the doll head | VALID for a talking version; not used in narrator reels |
| 6 | 11:56 | "A tiež potrebujem viacej facial expressions tej hlavy, ako aj hovorila ona vo videu." | 13 aligned faces | VALID |
| 7 | 12:27 | "Vyzerá na obrázku nie je zle, ale ja potrebujem, aby to tak dobre vyzeralo aj na tých videách. Chcem, video, ako je toto… Hovorí to ako keby nejaký AI hlas alebo čo, proste nejaký pán." | Target format became the narrator reel (R14) | VALID |
| 8 | 12:40 | "Myslím, že fotiek mojich máš miliardu… Čiže urob všetko." | Session used her existing photos without asking | VALID (use what exists) |
| 9 | 13:21 (voice call) | "Tie videá sú úplne, že celá animovaná postavička, animovaný príbeh. Je to proste také, trošku karikaturistické… veľmi expresívne… Nemajú tam byť fotky celé proste vyrezané a len tak nejaké pozadie s textom a moja vyrezaná fotka." | Static photo version rejected | VALID |
| 10 | 13:45 | "Ale veď ty máš robiť to video, nie ja." | Stopped waiting on a Canva card | VALID |
| 11 | 13:51 | "Veď ten prvý pokus, čo si urobil, nebol taký zlý, akorát si tam dal fotky a nie tú animovanú postavičku… A urob to ty sám." | Local pipeline: doll + expressions animated in Remotion, no paid tools | VALID |
| 12 | 14:01 | "No vidíš, že to vieš. Toto už je veľmi dobrá cesta… Mám tam zlé obočie orezané nejakým spôsobom pri niektorých facial expressions, toto hlavne ako prvé oprav. A zároveň tam idú nejaké 2 hlasy zároveň." | Face mask enlarged to the whole forehead; one TTS element exported alone | DONE; brows check stays VALID |
| 13 | 14:09 | "Najskôr mi napíš celý ten skript… Keď si dohodneme skript, tak môžeš dorobiť celý reel" | Script first, then build | VALID |
| 14 | 14:12 | "Celých tých 20 sekúnd je dobrý, chcem pokračovanie. A nechcem to tak ako to My Story… Chcem ho proste tak všeobecne a takto sarkasticky s týmto humorom a nie tým smutným… Páči sa mi tam ten gym a tie knihy. To, že som brala… ako kompliment, absolútne nie. To neviem, kedy si vymyslel… Nepáči sa mi len tie joby tam z toho." | Invented line and job/10 €/fear lines removed | VALID (sarcastic and general; never invent facts) |
| 15 | 14:17 | "Áno, aj s to-do vetou" | To-do line included | DONE |
| 16 | 14:56 | "Je to extrémne pomalé, ten hlas. A taký divný. Máš nejaké iné hlasy, ktoré vedia rýchlejšie? Inak super." | Voice samples; Edits "calm" dropped | VALID |
| 17 | 15:10–15:11 | "Na Claudeovi na 11 Labs skús čo najviac urobiť z tejto free verzii." / "Jsem potom prihlásená v Chrome extension, takže rob to tam. A páči sa mi ten hlboký Adam." | ElevenLabs Adam, reel retimed to 41 s | VALID |
| 18 | 15:17 | "Well, very, very good… Tento mi môžeš dať do high verzie, ktorú môžem uploadnúť na Instagram." | HQ export to Downloads | DONE |
| 19 | 15:25 | "Ten text musí ísť trošku nižšie, pretože teraz pozerám preview na Instagrame a je to príliš vysoko" | Captions 170 px lower (`top: 380`) | VALID |
| 20 | 20.12 02:17 | "to, čo si dal, je strašne také, není to dostatočne dobré. Chcem niečo originálne… chcem tomu dať moju vizitku, môj signature… video s tými príjmami… Prípadne takto predstavovať agentov?" | "Audit" signature and income/agent ideas proposed | VALID as a wish; agents episode not built |
| 21 | 02:57 | "Nechcem sa prezentovať ako niekto, kto proste netuší proste, čo robí… mám celkom dobre rozbehnuté moje side hustles… Nechcem, aby bolo všetko ako audit. To je moja minulosť." (she liked the viewer audit and the brain audit) | She is shown as competent; audit only sometimes; "Lenka family" idea | VALID |
| 22 | 03:05 | "Chcem, aby celkový tento reel s týmito príjmami mal tak 40 sekúnd a aby som tam na konci dala nejaké city aj na niečo, aby ma oni sledovali… watch me if I can do it" | 40 s script with a follow ending | VALID (length and follow ending) |
| 23 | 03:06 | "príde mi to také nudné, iba také sa to tam akože ďalej kumuluje. Nemá to dostatočne… vtipnú pointu… Nebude teda lepšie hovoriť iba o jednom v tomto videu?" | One topic per video: "seventh child" | VALID |
| 24 | 03:08 | "Tento profil funguje 3 týždne. Etsy mám 3 roky. Áno, malovánky sa predávajú. Áno, kontrolujem pozrieť a celé mi to bere viac času, než by som akože chcela… toto 7. dieťa berie enormne množstvo času." | Facts written into the script | VALID facts |
| 25 | 03:19 | "máš na toto posunúť na oveľa vyššiu úroveň… oveľa viacej engaging, oveľa viac catching. Mať proste iba nejaké takéto basic pozadie a basic ilustrácie nie je enough… Si profesionálny content strategist a zároveň designer." | v3: 20 shots, new palette, textured sets, camera push, outlined captions | VALID |
| 26 | 04:29 | "namiesto toho, že či to zaplatí rent, skôr, že či to zaplatí her life in Asia, pretože to je viacej relatable… Jeto ale stále veľmi AI, veľmi Claude, veľmi jednoduché animácie, jednoduché obrázky… Potrebujeme si nastaviť fakt, že dobrú šablónu, z ktorej budeme ďalej tvoriť aj ďalšie videá." | v4: photoreal props, phone-baby, new pose, her Asia photos, new voice take | VALID |
| 27 | 05:26 | "Lepšie. Ešte by som chcela, aby sme dali tým mojim ostatným biznisom reálnu personalitu a zatiaľ ich takto nerivili… daj tam iba ako 1, 2, 3, 4… Nech tam je trošku taký mystery… Z tohto môže byť veľmi dobrá séria, nemyslíš?" | v5: silhouettes "no. 1–6", accessories, personality labels | VALID |
| 28 | 05:27 | "Urob teda tie chýbajúce postavičky, chýbajúce pózy a aj tie zvukové efekty. Ešte porovnáme verzie." | `doll_floor`, `doll_bed`, SFX track | DONE; SFX unheard |
| 29 | 05:47 | "Mne sa to páči. Popozri s agentmi… chcem ich input. Či možno tam nedať trošku viacej sarkastickosti… viacej nejakých akože funny moments, viacej personality… aby to bolo veľmi hook friendly" | Four reviewers; quality check blocked v5 at 70/100 | VALID |
| 30 | 05:58 | "z toho v tom skripte vypadlo to, že je to bábätko… Páči sa mi to. A áno, brand profile to hovorí, že no AI avatars, teraz to meníme pre túto sériu. Pri iných videách je to stále iné, zakázané… Na Etsy predávam, aktuálne digitálne produkty, ale začínala som tam s print on demand s rôznymi produktami, ako krytie na telefón tricka a podobne." | v6: "six children… They're businesses. This is her seventh child"; exception written into `brand-profile.md`; Etsy stall redrawn | VALID |

Superseded items: the Edits "calm" voice (by 16–17); the old cream/espresso palette for new episodes (by 25); the emoji and flat-shape props of v2–v3 (by 26); naming all six businesses in group shots (by 27); the hook "This is Lenka's seventh child" as first line (by v6); the line "Will it ever pay rent?" (by 26). The session's own wrong note "R14 is a static photo cut-out" was corrected the same evening. [C]

Rules the review team added, which the session wrote into `LEARNINGS.md` as rules for every episode (not Lenka's words) [R][C]: no invented numbers, products or places on screen; hook readable from frame 0; captions off the face on close-ups; everything inside the 285–1635 px safe zone; narrator teases Lenka herself; closing stamp "The narrator has seen the numbers" and "next: no. N".

Standing rules quoted in the summaries from her project file [S]: replies to her in Slovak, content in English; never invent her facts or feelings, unconfirmed lines go in [brackets]; two hooks per script; never change the colours of her footage; corrections go to `brand-brain/LEARNINGS.md` the same day.

---

## 5. What she liked and what she rejected

**Liked** [L]

- The figurine-style doll and outfits: "Áno, pokračuj", "Outfity sú pekné".
- The self-made animated doll story: "No vidíš, že to vieš. Toto už je veľmi dobrá cesta".
- The first 20 seconds of part 1, the gym and books lines, "trying to slow down, yes", the last line.
- The ElevenLabs voice: "páči sa mi ten hlboký Adam"; the result: "Well, very, very good."
- The viewer audit and brain audit ideas; the "seventh child" idea ("A potom môžeš urobiť celé video").
- v4: "Lepšie." v5: "Mne sa to páči." The series idea: "Z tohto môže byť veľmi dobrá séria".
- The v6 script direction: "Páči sa mi to."

**Rejected** [L]

- A photo with an enlarged head ("You are kidding me, right?").
- Her real video face on the doll's body.
- Static photo cut-outs on backgrounds with text ("To není to, čo sú tie videá").
- Being asked to do steps herself ("Ale veď ty máš robiť to video, nie ja").
- Invented lines about her; the sad, teaching tone of MY STORY; the job lines.
- The Edits "calm" voice ("extrémne pomalé… taký divný").
- Captions too high.
- The first batch of follow-up ideas ("není to dostatočne dobré"); everything-as-audit ("To je moja minulosť"); looking clueless.
- A list of six incomes in one video ("nudné… kumuluje").
- "basic pozadie a basic ilustrácie"; the v3 look ("stále veľmi AI, veľmi Claude, veľmi jednoduché animácie, jednoduché obrázky").
- Revealing all businesses at once.
- AI avatar and AI voice anywhere outside this series ("Pri iných videách je to stále… zakázané").

---

## 6. Open items at the end of the session [A][C]

1. **v6 awaits her verdict.** Sent 06:07 UTC; no reply in the transcript.
2. v6 has not had a second quality check. Length 44.8 s against the team's 35 s target. Render is 1080p; the quality checker cited a 4K "max-quality rule". Loudness −16 LUFS against −14.
3. The follow button label wraps after the click ("following" with the tick underneath).
4. Possible stumble at 0:28: the transcript of the finished video shows "years." twice; the voice file has it once. She was asked to listen.
5. Personality labels for no. 1–6 are the session's samples, not hers ("the responsible one", "the favourite", "also the favourite", "earns in its sleep", "the independent one", "small. don't laugh.").
6. Nobody has heard the SFX track or judged the narrator's tone.
7. ElevenLabs free-plan attribution and commercial-use terms are unverified.
8. The My Brain item `items/personal-brand` was not updated in this session.
9. Part 2 "Remember Lenka?" script waits for her to confirm two bracketed gags (routine for routines; slow-living spreadsheet).
10. Further episodes need her facts (Etsy first sale; number of agents; real Insights numbers for the strategist's test).
11. Dashboard reference `r14-narrator-collage` still describes R14 as static cut-outs.
12. A leftover Edits test project "New project 1" is open with TTS samples.
13. Part 1 was never recoloured to the new palette.

---

## 7. What a new team needs to make 18 staff characters in the same style

### 7.1 The first fact to plan around

"Exactly the same style" here means **AI-generated photoreal figurine images**, not drawings. Consistency in this session came from two reference images fed to every generation (her face photo + doll v1) and one fixed prompt pattern. A staff character needs its own face reference; none exists in the transcript.

On the only occasion staff characters came up, the session proposed: "každý dostane vlastnú kreslenú figúrku (nie tvoju tvár)" for an agents episode ("This is Sofia… This is Dan… This is Emil…", "[Eighteen] employees" in brackets as unconfirmed). Lenka did not answer that point and nothing was made. [A]

### 7.2 Reuse as it is

| Need | File |
|---|---|
| Style prompt pattern | section 2.2 above (original in the session's Canva calls) |
| Style anchor image | `studio/public/minime/mini-lenka-v1.png`, Canva asset `MAHeKgCJ2is` |
| Expression set and wording | section 2.4; `studio/public/minime/faces/` |
| Expression compositing | `studio/work/story/place.py`, `expr.py` (the neutral-face rectangle and mask ellipse are tuned to her head page and need re-measuring per character) |
| Animation components | `studio/src/Seventh.jsx`: `Doll`, `Fig`, `Head`, `useExpr`, `Pop`, `Slam`, `Shot`, `Cut`, `Eyes`, `Caps`, `STK`, palette, fonts, `Grain`, backgrounds |
| Lip-sync | `studio/work/minime/lipsync.py` |
| SFX | `studio/work/seventh/sfx.py` |
| Voice recipe | ElevenLabs Adam, v4, s50/sim75, tags; section 3.1 |
| Cut-out recipe | hyperframes + white flood-fill union; green-sheet keying script |
| Export recipe | Canva helper design `DAHeKy87WUA` → `export-design` |
| Rules | `brand-brain/LEARNINGS.md`, section 4 above |

### 7.3 (a) In an animated reel

Works today with the existing template: generate each staff doll on white (or transparent), cut out, save as `studio/public/seventh/<name>.png`, place with `Fig` (one pose) or `Doll` (with expressions, after running `place.py`/`expr.py` for that character). **Missing:** a face or design reference per staff member; a decision whether staff are human-faced figurines or objects with googly eyes like the six businesses; names, roles and one-line personalities confirmed by Lenka; a script; about 18 × (1 body + 12–13 expressions) images at roughly one Canva image per 5 minutes, or another image tool.

### 7.4 (b) In the My Brain app as an animated portrait

**Nothing exists for this.** The transcript contains no web component, no SVG, no Lottie, no sprite sheet, and no mention of a portrait in the app. What can be reused: the head-only stickers (1080×1350, aligned) and the `Head` logic (round frame, blink every 2.6 s for 0.12 s, small sway, expression swap). **Missing:** a browser implementation outside Remotion (for example layered PNG/WebP frames with CSS or a small canvas loop); smaller exports (the heads are about 2 MB each); a head set per staff member (neutral, blink, plus chosen expressions) generated with the "edit the reference image, change only…" pattern so they stay aligned; her approval, because the AI avatar exception she gave covers "túto sériu" only.

### 7.5 (c) As an overlay in a talking-head video

Partly exists: `Collage.jsx` already layers stickers, props and word captions over her real footage (27 s test), and any doll PNG is a transparent sticker with a white outline. Remotion can also render a transparent overlay (the session used transparent WebM for cut-outs). **Missing:** an overlay composition that takes a video and places a doll or head with timed expressions; a transparent export preset (alpha video) for use in her editor; safe-zone placement rules for her framing; her approval of AI characters appearing in non-series videos, which she currently forbids ("Pri iných videách je to stále… zakázané"). Her real-video head on a doll body was rejected and should not be retried.

### 7.6 Missing in general

- Hex values for the character's own colours (none were ever defined).
- Any vector or source "model sheet"; the look lives only in prompts and PNGs.
- A written how-to for a new episode; the session listed this as a pending task. [S]
- A confirmed commercial-use position for the ElevenLabs free voice.
- Image-generation capacity: Canva AI credits ran out mid-session and generation is rate limited.

---

## 8. What I could not read or am unsure about

- **No visuals or audio.** I never saw a doll, a frame or a video, and heard nothing. All look descriptions are prompt text or the session's words. The session itself states repeatedly that it cannot hear audio.
- **Nothing verified on her Mac.** File paths, sizes and folder contents are as printed in the transcript; files may have changed since.
- **Images in the transcript** (QC sheets, her screenshots) appear only as placeholders; not viewed.
- **Thinking blocks skipped; most tool results skipped.** I read tool results only where needed (listings, script outputs).
- **Earlier parts of the session are compacted.** Five compaction summaries stand in for the original turns; details marked [S] are second-hand. The full local transcript the summaries point to (`/Users/lenkamerkova/.claude/projects/-Users-lenkamerkova-Projekty-Personal-Brand/ee503166-a315-4375-9eb6-7e8503f39204.jsonl`) was not read.
- **`ThisIsLenka.jsx` was not read in full.** It was built through shell patches, not one file write; I have only fragments and the summaries. The final state of `Seventh.jsx` after v4–v6 patches was also read only in parts (the full file write is the v3 version).
- **Final shot list of v6** was read only up to shot 9 (the stored command was cut off in my extraction).
- **Whether `KIDS[0]` now points to `p_stall2`** is not shown directly; STATUS says the Etsy prop is `p_stall2`.
- **Canva asset ids for `doll_floor` and `doll_bed`,** and whether the "lift overhead" and "pram" poses were ever produced, are not in what I read.
- **Did she post part 1?** She said "Aby som to mohla ísť teraz postnúť"; no confirmation follows.
- **One garbled sentence** in her 02:57 message ("Nacisza mnie ten audyt dziwaka") was read by the session as "I like the viewer audit"; I kept that reading but it is an interpretation of dictation.
- **Pricing and tool claims** about Higgsfield, Kling and ElevenLabs come from the session's web searches and were flagged there as unverified.
- **The three reference reels** (R12, R13, R14) were not viewed by me; R13's video could not be downloaded even by the session.
