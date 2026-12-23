---
title: "Husky Robotics"
tagline: "Connecting a RISC-V processor to FPGA logic on an Efinix Ti375."
order: 1
organization: "UW"
date_range: "Feb 2026 – Present"
team: "Team project. The repository is private."
tech: [SystemVerilog, C, AXI4, APB, Efinity, cocotb]
image: { file: rover.jpg, small: rover-1200.jpg, width: 2000, height: 1333, position: "60% 30%", alt: "The Husky Robotics rover at night, lit from inside, under a full moon" }
facts:
  - text: "I integrated a 64-register APB interface so that our RISC-V CPU can control PWM and other FPGA logic."
  - text: "I built a video test generator to prove that our DMA path into memory worked before we ever connected a camera."
  - text: "I also designed a closed-loop motor controller, though it hasn't run on hardware yet."
---

Husky Robotics is UW's University Rover Challenge team. URC is a competition where teams design a Mars-style rover and put it through a series of mission tasks in the Utah desert. I'm on the FPGA team, which means I work right where the software meets the hardware on an Efinix Ti375. This quarter, I integrated the register interface that our RISC-V CPU uses to talk to the FPGA, and adapted an AXI slave. I also built a video test generator. We didn't have a camera connected yet, so I needed some other way to show that our DMA path into memory actually worked! Finally, I designed a closed-loop motor controller. That one's still just a design, but I'm looking forward to getting it onto hardware.

{% include figure.html src="husky-registers.webp" width="2000" height="1125" class="paper" alt="Block diagram: the RISC-V CPU reaches 32 control and 32 status registers through an AXI to APB bridge, and user logic reads and writes them" caption="How the CPU and the FPGA fabric talk to each other" %}

{% include figure.html src="husky-motor.webp" width="2000" height="1125" class="paper" alt="Block diagram of the motor controller: target and control registers feed effort control and a PWM generator, with encoder feedback" caption="The motor controller design" %}
