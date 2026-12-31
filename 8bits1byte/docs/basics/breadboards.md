---
tags: [power]
---

# Breadboards

Breadboarding is the most fundamental way to prototype circuits and systems.

A breadboard, despite its name, is not something you eat, but rather an array of metallic connections. 

Along the top and the bottom of the breadboard lie your power (red) and ground (blue) rails. The difference between them is purely semantic, and you will need to explicitly connect these rails to power and ground. 
The rails are fully connected locally within their OWN row, but the top and bottom power/ground rails are NOT connected to each other.

IMAGE HERE

In the middle of the breadboard lie your nodes. These connect locally within their own COLUMN, but not across the gap in the middle of the breadboard (if it exists). Most electrical components will connect at nodes. 

IMAGE HERE

Often, you will place chips straddled across the gap, so as to avoid connecting the vertically aligned pins. 

IMAGE HERE

