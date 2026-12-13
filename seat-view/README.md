# VECTOR Cinema — View from Seat

**Seat A3 cuts off the screen. E7 fits it.**

![VECTOR Cinema — View from Seat preview](preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/vector-cinema/seat-view](https://veraetogrex-portfolio.github.io/vector-cinema/seat-view/) · **Mockup:** [full-screen version](https://veraetogrex-portfolio.github.io/vector-cinema/seat-view/mockup/vector-cinema-seat-view.html)

A cinema seat picker: View from seat shows the screen from the chosen seat in a CSS 3D hall built from one set of measurements — from A3 in the front row the screen leans away and 80% of it fits, one click moves the viewpoint to E7 and the whole screen fits; Review E7 & E8 and hold both seats for 5 minutes. Vanilla HTML/CSS/JS, zero dependencies.

## Try it

- The picker opens on Seats for October Signal, Sun, Dec 13 · 19:40, Hall 2 at Rook Cinema Riverside: 110 seats in rows A–H, 62 free. Row A starts at A3 by the left aisle (the first two places are the entry), and the dashed Best view zone in the middle of rows D–F has E7 and E8 free.
- View from seat is on. Hover a free seat and it lights up warm white; click A3: the same hall opens in 3D from that seat. The screen leans away and its near corner leaves the frame — Screen in view 80%, 45° to the centre line, 4.9 m, Off-axis. The mini plan shows the seat and the part of the screen it sees.
- Click E7 in the Seat switch: the viewpoint moves back and to the centre of the hall — the whole screen, 100%, 3°, 7.7 m, In the sweet spot. The sconces stay on the same walls; only the camera moves. Any free seat on the map opens its own view.
- Click Review E7 & E8: both seats, row E, the view from E7 and 2 × $12 = $24. Hold seats keeps the pair for 5 minutes — the ring counts down and the pair lights up on the hall map. Back to seats drops the hold.
- Switch the map to Pick seats to select seats without the view. Every number comes from one hall: the share of the screen, the angle and the distance are measured with the same camera that draws the view.

## Use it

Three files, no build step, no dependencies:

```
index.html   markup
style.css    styles
script.js    logic
```

Download the repo and open `seat-view/index.html`, or copy the three files from `seat-view/` into your project.

## License

MIT
