---
title: "Line-Following Robot"
tagline: "Autonomous line-following robot."
order: 6
organization: "UW coursework"
date_range: "Feb 2026 – Mar 2026"
team: "Team of three."
tech: [KiCad, PID control, Arduino, Soldering]
repo: "https://github.com/Ae0lis/line-following-robot"
demo: "https://www.youtube.com/watch?v=ZdqaWTLLXEM"
image: { file: robot.jpg, small: robot-1200.jpg, width: 1600, height: 1200, alt: "The line-following robot, with its sensor shield, breadboard and Arduino" }
facts:
  - text: "I designed the seven-channel sensor board myself. The limit was 50×100 mm, but I shrank it to 40×80 mm."
    proof: KiCad files
    url: "https://github.com/Ae0lis/line-following-robot/tree/c788a78cc778b97659b9f02a42645fdd4765d663/kicad"
  - text: "The PID controller came from the course. I mapped it onto my board, and my team tuned it together."
    proof: video
    url: "https://www.youtube.com/watch?v=ZdqaWTLLXEM"
---

## Context

This project was the capstone of EE 201, an introductory electrical engineering course at UW. This capstone was a competition; design the fastest, most accurate line-following robot possible over the course of one month, then compete on a faculty-designed track. This presented a classic controls problem. The robot had to sense where the line was, decide how hard to correct, and effectively actuate that course correction. The difficulty of this project lived equally in the design and manufacturing of the robot, and the calibration and behavior of the control system. My team was also a bit of an outlier: all three of us were in our first EE course, while most competing teams had juniors and seniors on them.

## My Role

My team had three members, and with only a month to build, we each wore several hats. For my part, I was responsible for the sensor PCB, board testing, configuring the code, and much of the physical build. I designed and laid out the photoresistor sensor board in KiCad. I configured and tuned the Arduino control software, mapping it to my sensor board and dialing in the PID constants against the track. Finally, I soldered the components together and assembled the entire sensing apparatus, including a last-minute cardboard light shield to improve sensor reading accuracy.

## Approach

The robot breaks down into three systems: a custom sensor array that reads the line, a control loop that decides how to steer, and a drivetrain that steers the actual robot. All three components are mounted on a given stock chassis. We prototyped a 3D-printed chassis early on, but unforeseen mechanical difficulties arose and the stock chassis functioned much better. Without time to redesign, we decided to work with what we already had. We did, however, print a battery holder for the motor battery combined with an Arduino holder to stabilize the wiring.

{% include figure.html src="robot-block.png" width="1257" height="559" class="paper" alt="Block diagram of the line-following robot" caption="Top-level diagram" %}

### Sensing

This was the custom PCB. The robot's steering system takes input from a seven-channel photoresistor array that I personally designed and laid out as a custom PCB in KiCad. Each of the seven channels has a photoresistor and an LED to reduce noise from ambient light variations. The photoresistors each have a 1 kΩ resistor in series to act as a voltage divider, and the LEDs are all connected to a shared 330 Ω current-limiting resistor for protection. The requirement for the control board was to have holes at most 50×100 mm apart, but I shrank it to 40×80 mm without losing functionality. Ground and VCC use copper pours on opposite sides of the board rather than hand-routed traces, which helped reduce its size. After we ordered and tested the board, we found mounting it about an inch above the ground gave the most consistent black/white separation. Bright external light could still cause issues, so I designed a cardboard light shield to reduce noise. After recalibration, it worked reliably.

{% include figure.html src="robot-schematic.png" width="1447" height="628" class="paper" alt="Seven-channel photoresistor sensor schematic" caption="Schematic of the seven-channel sensor array" %}

{% include figure.html src="robot-pcb.jpg" width="1068" height="829" alt="Image of a 3D PCB render, with 7 LEDs in line with 7 photoresistors." caption="3D render of the PCB" %}

### Power

The original design ran the full system from one 6 V supply, but we found that motor-current spikes could affect the Arduino. We split the power system: a 9 V battery powered the motor shield, while the original 6 V battery powered the Arduino. This protected the controller from brownouts and gave the motors more power headroom.

### Controls 

The steering runs on a PID controller provided as course scaffolding, which I configured for my board and tuned to a working setup. The pipeline starts with the sensor readings, which the controller takes a weighted average of. This provides an estimation of how far off-center the robot is, which is then used to drive the wheels at different speeds to pull the robot back towards center. Rather than designing the algorithm (the skeleton was provided to all teams) my role was to configure and tune it to work for our robot. I mapped the controller onto my sensor pins, connected it up to our potentiometer circuit, and together my team tuned the PID constants from that circuit until we were satisfied with the values on the serial monitor. 


## Outcome

Our robot successfully completed the full track. After calibration the sensors cleanly separated the surfaces, with a black line reading around 2500, and white around 1000.

{% include figure.html src="robot-assembly.jpg" width="1400" height="1050" alt="Image of the line-following robot." caption="The finished robot" %}

The cart wasn't the fastest in the class, and there was one major reason why: length. One of the final turns had the cart draw close to a wall, and because we were using the bulky stock chassis, it scraped against the wall and stalled. There's a video attached below of the specific turn. This clip is from one of the earlier tests, where it didn't turn at all. We did eventually get it to turn passably, but I unfortunately don't have video.

{% include video.html name="robot-turn" caption="An early test; note the long chassis getting stuck on the wall." %}

While the final design would eventually right itself, it still stalled for a good deal of time before it completed the turn. This cost us a substantial amount of time compared to our competitors. If I could do this again, I would definitely want to custom print a chassis. Not only would it save us time here, but it would make the robot lighter overall and therefore most likely faster. Still, despite the issues, my team still finished on the leaderboard. Thus, I count this project a success!
