---
title: "Full-Custom Register File"
tagline: "13 words of 16 bits in 871 µm², at 1.28 GHz post-layout."
order: 3
organization: "EE 476, VLSI I"
date_range: "Fall 2026"
team: "Team of three."
tech: [Cadence Virtuoso, Full-custom layout]
image: { file: latch.png, width: 1490, height: 1215, alt: "Layout of a single latch, with colored metal, poly and diffusion layers" }
facts:
  - text: "We got the final layout down to 871 µm². That's about 15% smaller than our first one, and it still runs at 1.28 GHz post-layout."
  - text: "Area came above all else, so we consider 4.33 pJ per write and 1.83 pJ per read serviceable."
  - text: "Shrinking the slave latch was my idea. A teammate took on the monumental task of remaking the whole design around it, and I debugged the final layout."
---

For EE 476, my team of three designed a register file from the transistors up, and we decided from the beginning to focus on area above all else. A standard flip-flop needs a master and a slave latch for every stored bit, which takes up a ton of space. To get around this, we used just one master latch per bit position, each driving thirteen slave latches. I did the full layout of that first version. Still, we felt unsatisfied. Each slave latch took up too much space, and with 208 of them, shrinking one by even a bit would make a big difference. Thus, I came up with the idea of replacing its two tri-state inverters with a single transmission gate and a weak keeper. We expected that to cost us some speed and power. Surprisingly, it didn't! The final layout is about 15% smaller than our first, and it's faster and uses less power, too.

<figure class="two">
  <img src="/assets/img/regfile-v1.png" width="719" height="704" loading="lazy" alt="The first register file layout, about 32 by 32 microns">
  <img src="/assets/img/regfile-v2.png" width="710" height="704" loading="lazy" alt="The final register file layout, 31.14 by 27.955 microns">
  <figcaption>Our first layout, and the final one</figcaption>
</figure>
