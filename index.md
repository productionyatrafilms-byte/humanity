# index.html — Build Instructions

## Navigation
← from: (entry point)
→ to: what-is.html, result.html, practice.html

## Canvas
CANVAS_W = 1920
CANVAS_H = 1080

## Two-Frame Page
index.html holds two frames in the same canvas. Frame 2 shows on load; Frame 5 shows after clicking the downarrow.

---

## Frame 2 Guidelines (node-id=5:31 — Splash)
  2- read frame from Figma: https://www.figma.com/design/KA09ocpucCajhjOgvQQ11C/Humanity?node-id=5-31&m=dev

    2.1- bg1 — full-bleed background image
         assets/images/bg1.png
         position: absolute; left:-50px; top:-1143px; width:2020px; height:2279px;

    2.2- HUMANITY letters — large, mostly below vertical center, clipped at canvas bottom
         Each is a separate PNG at exact Figma pixel position.
         | letter | left  | top  | width | height | transform        |
         |--------|-------|------|-------|--------|------------------|
         | h      | 261   | 383  | 181   | 814    | —                |
         | u      | 455   | 383  | 161   | 886    | —                |
         | m      | 627   | 379  | 268   | 888    | —                |
         | a      | 906   | 383  | 163   | 886    | rotate(180deg)   |
         | n      | 1079  | 383  | 164   | 886    | —                |
         | i      | 1243  | 302  | 76    | 967    | —                |
         | t      | 1319  | 393  | 165   | 874    | —                |
         | y      | 1497  | 315  | 162   | 954    | —                |

    2.3- downarrow button — centered horizontally, top=181px, size=50×50px
         assets/images/downarrow.png
         Centred: left=50%; transform=translateX(-50%)
         2.3.1- on click → show Frame 5, hide Frame 2, show language switcher

---

## Frame 5 Guidelines (node-id=25:6822 — Main Menu)
  5- read frame from Figma: https://www.figma.com/design/KA09ocpucCajhjOgvQQ11C/Humanity?node-id=25-6822&m=dev

    5.1- bg2 — full-bleed background image (same as bg1 but different crop)
         assets/images/bg2.png
         position: absolute; left:-50px; top:-23px; width:2020px; height:2279px;

    5.2- HUMANITY letters — smaller version at bottom of canvas
         | letter | left     | top     | width    | height   | transform      |
         |--------|----------|---------|----------|----------|----------------|
         | h      | 388      | 787.26  | 148.057  | 665.847  | —              |
         | u      | 546.69   | 787.26  | 131.697  | 724.742  | —              |
         | m      | 687.39   | 783.99  | 219.222  | 726.378  | —              |
         | a      | 915.61   | 787.26  | 133.333  | 724.742  | rotate(180deg) |
         | n      | 1057.12  | 787.26  | 134.151  | 724.742  | —              |
         | i      | 1191.27  | 721     | 62.168   | 791      | —              |
         | t      | 1253.44  | 795.44  | 134.969  | 714.927  | —              |
         | y      | 1399.04  | 731.63  | 132.515  | 780.366  | —              |

    5.3- Card "What is Humanity?" — upper-center area, onclick → what-is.html
         Click area: left=629px, top=46px, width=504px, height=343px
         5.3.1- Ellipse26 (border ring): absolute from canvas left=678.5px, top=61px, width=452px, height=226px
                assets/images/ellipse26.svg
         5.3.2- Ellipse27 (fill): absolute from canvas left=677.95px, top=87.2px, width=453px, height=225px
                assets/images/ellipse27.svg
         5.3.3- Text "What is Humanity?": left=770.88px, top=117px, width=265px, height=114px
                font: 55px Lilita One, white, center, line-height:1.02; rotate(-0.42deg)
                Wrap in .english/.hindi/.gujrati spans

    5.4- Card "What is the result?" — lower-left area, onclick → result.html
         5.4.1- Shape (Union3): flex container left=510px, top=303px, width=365px, height=369px
                inner rotated -6.02deg, shape width=336px height=354px
                assets/images/card-what.svg
         5.4.2- Text: centered at (692.5, 487), width=414px, height=197px, rotate(-4.22deg)
                font: 55px Lilita One, color=#ff3c00, center, line-height:1.02
                Left offset for center: left=692.5px; top=487px; transform: translateX(-50%) translateY(-50%) rotate(-4.22deg)
                Wrap in .english/.hindi/.gujrati spans

    5.5- Card "How can we practice?" — right area, onclick → practice.html
         5.5.1- Shape (Polygon1): flex container left=818px, top=252px, width=557px, height=557px
                inner rotated -10.7deg, shape left=9.61% right=7.93% top=3.14% bottom=25% of 477×477
                assets/images/card-result.svg
         5.5.2- Text: centered at (1097.13, 540.26), width=327px, height=226px, rotate(-12.87deg)
                font: 40px Lilita One, white, center, line-height:1.02
                left=1097.13px; top=540.26px; transform: translateX(-50%) translateY(-50%) rotate(-12.87deg)
                Wrap in .english/.hindi/.gujrati spans

    5.6- Language switcher — OUTSIDE canvas, position:fixed, top-right
         Figma canvas position: left=1707px, top=39px, width=171px, height=60px
         As fixed: top=3.6vh; right=2.2vw; width=8.9vw; height=5.56vh
         Only visible when Frame 5 is active

    5.7- Back button — OUTSIDE canvas, position:fixed, top-left
         Figma canvas position: left=50px, top=43px, size=51.656px
         As fixed: left=2.6vw; top=3.98vh; width=2.69vw; height=4.78vh
         assets/images/back.svg
         onclick → showFrame2() (return to Frame 2 splash)
         Only visible when Frame 5 is active

---

## State
| variable  | type    | initial | purpose                            |
|-----------|---------|---------|-------------------------------------|
| lang      | string  | "English" | active language (sessionStorage)  |
| scale     | number  | 1       | canvas scale factor                |
| activeFrame | string | "frame2" | which frame is shown              |
