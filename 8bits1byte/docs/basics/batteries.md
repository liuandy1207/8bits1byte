---
tags: [power]
---

# 9V Batteries

9V batteries are often used in breadboard circuits, especially for powering motors. 

In general, a higher voltage corresponds to more current corresponds to more rotations of a motor or brighter glow of an LED. 

However, it is important to mind the voltage limits of electrical components. 

Most boards run on 3.3V or 5V, so **connecting to a 9V battery can cause instant damage**.

In such a scenario, it is important to use a **BUCK CONVERTER** (or something similar) to step down the voltage to a safe level. 

Furthermore, 9V batteries tend to deplete over time and use. By the end of the day, you may find their output to be significantly weaker than the start, which may require you to modify your systems as the battery drains. 


