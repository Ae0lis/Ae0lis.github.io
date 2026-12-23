---
title: "FastRHEED"
tagline: "Finding and fitting electron diffraction spots inside an FPGA frame grabber."
order: 2
organization: "ACME Lab, UW"
date_range: "Sep 2026 – Present"
team: "Lab project with a team of six."
tech: [SystemVerilog, VHDL, Vivado, Python, QKeras]
repo: "https://github.com/uw-acme/Rheed-HW"
image: { file: spot.png, width: 48, height: 48, pixels: true, alt: "A 48 by 48 pixel crop of a diffraction spot, colored by brightness" }
hero: { file: spot-fit.png, width: 96, height: 48, ratio: 2/1, pixels: true, alt: "Left: a real 48 by 48 pixel diffraction spot. Right: the Gaussian the network fitted to it" }
facts:
  - text: "I retrained the fitting network. On 305 synthetic frames, the median spot-center error went from 0.53 pixels down to 0.22."
    proof: commit
    url: "https://github.com/uw-acme/Rheed-Gaussian/commit/5cd05b60c11779f0499c4fcdbbb6042e7238985e"
  - text: "The gain on real data is a lot smaller. On 105 real frames, the median fit residual only fell from 25.2% to 22.3%."
  - text: "I adapted the VHDL peak picker from five peaks down to three, then tested it against a golden model."
    proof: commit
    url: "https://github.com/uw-acme/Rheed-HW/commit/fefb4bed"
---

FastRHEED watches thin-film crystals as they grow. A camera films an electron diffraction pattern, then neural networks on an FPGA find the spots and fit a Gaussian to each one. This quarter, I adapted and verified the peak picker, which chooses which spots to fit. I also designed the min-max normalizer that feeds the fitting network, then retrained that network to match it. Right now, only the peak picker is in the version that runs on the board. The normalizer and the retrained network are still on a development branch.

<figure>
  <ol class="flow"><li>Camera</li><li>Spot finder</li><li class="me">Peak picker</li><li>Crop</li><li class="me">Normalizer</li><li class="me">Gaussian fit</li></ol>
  <figcaption>The pipeline, with the parts I worked on filled in</figcaption>
</figure>
