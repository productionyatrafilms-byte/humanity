# practice.html — Build Instructions

## Navigation
← from: index.html (card-practice click)
→ to: index.html (home button / back)

## Canvas
CANVAS_W = 1920
CANVAS_H = 1080

## Frame 1 — Practice Page (Frame 11: node-id=95-7321)
  1- Read frame from Figma MCP: https://www.figma.com/design/KA09ocpucCajhjOgvQQ11C/Humanity?node-id=95-7321&m=dev
     Background: assets/images/bg3.png — dark maroon/red, covers full canvas

    1.1- Background image (bg3): position absolute, inset 0, object-fit cover, z-index 0

    1.2- Circular mask area (Mask group): position absolute at canvas x=-599, y=-84, w=1876px, h=1876px
           border-radius: 50%, overflow: hidden
           Contains video element for each slide (autoplay, muted, loop)
           Video positioned at local x=540, y=247, w=1067, h=970 (canvas x≈-59, y=163)

    1.3- Title card: assets/images/titlecard.png
           canvas x=1169, y=133, w=654, h=191
           "How can we practice Humanity (Kindness)?" with pointing hand icon

    1.4- Slide text area: canvas x=1126, y=455, w=697, h varies
           White text in ALL CAPS, centered, changes per slide

    1.5- Left navigation circles (3 circles): canvas x≈15-55, y=437-681
           "1" at y=437, "2" at y=537, "3" at y=637 (approx)
           Dark red circles with white numbers — navigate to slides
           Group 1321314371 at canvas x=0, y=430, w=310, h=250

    1.6- HUMANITY letters (Group 25): canvas x=1095, y=796, partially below canvas
           h: x=1095, y=838, w=94, h=424
           u: x=1196, y=838, w=84, h=461
           m: x=1285, y=836, w=139, h=462
           a: x=1430, y=838, w=85, h=461 (repositioned from animation state)
           n: x=1521, y=838, w=85, h=461
           i: x=1606, y=796, w=40, h=503
           t: x=1646, y=843, w=86, h=455
           y: x=1738, y=803, w=84, h=496

    1.7- Home button: assets/images/home button.png
           canvas x=41, y=35, w=80, h=72
           onclick → window.location.href='index.html'

    1.8- Language button: canvas x=1707, y=41, w=171, h=60
           E/H/G radio buttons (same as index.html)

    1.9- Watch Video button: assets/images/watch video.png
           canvas x=1666, y=701, w=157, h=49
           Visible only on slides 1–5 (slides with video content)

    1.10- Bottom pagination (Group 1321314376): canvas x=250, y=959, w=422, h=52
            Layer 4 (prev): x=250, y=959, w=52, h=52 — assets/images/back button.png (flipped)
            Dots: 6 dots from x=331 to x=574, y=979, w=17, h=17 each
            Layer 5 (next): x=672, y=959, w=52, h=52 — CSS right arrow circle

## Frame 2-6 — Slide Variants (Frame 23 variants)
  2- node-id=95-7374 → "Share and Help" → assets/images/p3/2.mp4
  3- node-id=95-7428 → "Engage with Everyone" → assets/images/p3/3.mp4
  4- node-id=95-7481 → "Help the Environment" → assets/images/p3/4.mp4
  5- node-id=95-7534 → "Express Gratitude" → assets/images/p3/5.mp4
  6- node-id=95-7589 → "Bird Feeder" → assets/images/p3/6.mp4

## Slide Data
| Slide | Video | Text (English) |
|-------|-------|----------------|
| 0 | p3/01.mp4 | Smile and Say Hello: Greet people with a friendly smile and a "Pranam" or "Jai Jinendra". It makes them feel happy and shows that you care. |
| 1 | p3/2.mp4  | Share and Help: Share your toys, snacks, or even a kind word. If someone, who has nothing needs help, lend your hand to them. You can also donate your toys to someone. |
| 2 | p3/3.mp4  | Engage with Everyone: Play and talk with everyone, even those who might be a bit shy. |
| 3 | p3/4.mp4  | Help the Environment: Keep your surroundings clean. |
| 4 | p3/5.mp4  | Express Gratitude: When someone performs a kind gesture for you, express your gratitude by saying "Thank you."! |
| 5 | p3/6.mp4  | Bird Feeder: You can put bird feeders in your window. |

## State
| variable | type | initial | purpose |
|---|---|---|---|
| lang | string | "en" | active language (sessionStorage) |
| scale | number | 1 | canvas scale factor |
| currentSlide | number | 0 | active slide index (0-5) |
