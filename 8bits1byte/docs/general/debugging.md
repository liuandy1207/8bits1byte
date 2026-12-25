---
tags: [meta]
---

# Debugging

When working with hardware, its easy to do everything correctly and still not have it work. 

As a result, **it is highly valuable to test your hardware** with a short test code and wiring before putting things together. 

### Quick Checklist
- [ ] Test your hardware to ensure the components are not faulty. 
- [ ] Confirm your hardware is wired correctly and grounded correctly. 
    - [ ] Push all wires a bit deeper into the socket. Wires can wear out and get rather loose with time, weakening the conducting connection. 
- [ ] Confirm your software has no semantic issues, check for:
    - [ ] Misaligned pin definitions, loops that are counting incorrectly, etc.
- [ ] If working with a microcontroller, press the RESET button on the board. 
- [ ] Test points of failure with a multimeter to ensure they are getting the proper voltage. 

