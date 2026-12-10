# Wind Door – Receiver micro:bit (live graph)

This is the **receiver** program (wind door 2). It picks up the tilt readings sent by radio from the wind door 1 micro:bit and sends them to the laptop, where MakeCode draws a live graph.

## ⬇️ Download the file

**[Download microbit-wind-door-2.hex](https://github.com/abhijithgiridhar/microbit-wind-door-receiver/raw/main/microbit-wind-door-2.hex)**

Save it somewhere easy to find, like the Desktop.

## Steps

1. Open **Chrome or Edge** (Safari and Firefox won't work) and go to **[makecode.microbit.org](https://makecode.microbit.org)**.
2. **Drag the downloaded `microbit-wind-door-2.hex` file onto the MakeCode page.** It opens as a project with the receiver code. (You can also use **Import** on the home page.)
3. **Check the radio group.** In the `on start` block, find **radio set group 16**. If the micro:bit pair has a different group number written on it, change 16 to that number. (See below.)
4. Plug the **wind door 2 (receiver)** micro:bit into the laptop with USB.
5. Click the **⋯** next to **Download** and choose **Connect device**. Then pick the micro:bit from the popup.
6. Click **Show data Device** under the simulator. The graph should start moving when someone tilts the wind door 1 micro:bit.

Only the receiver needs to be plugged into the laptop. The sender (wind door 1) just needs a battery pack.

## ⚠️ Radio group: match the number on the micro:bit

The sender and the receiver only talk to each other if they use the **same radio group number**. This file uses **16**.

If the micro:bits are labelled with a different group number:

1. Change the number in **radio set group** (in `on start`) to the number on the micro:bit.
2. Click **Download** so the receiver micro:bit gets the new number.
3. The sender (wind door 1) must use the same number. If it doesn't, change it in the sender's code and download it to that micro:bit too.

If the numbers don't match, the graph will stay empty.

## Pressed Download by accident?

That's fine. Because you opened *this* file in step 2, Download just puts the same receiver program back onto the micro:bit. Make sure the radio group number is right first (step 3).

Don't press Download while a **blank** project is open. That would replace the receiver program with an empty one. If it happens, drag the .hex file in again and press Download.

## What the code looks like

![Receiver code](receiver-code.png)

## If the graph doesn't show up

- **No "Show data Device" button:** the micro:bit isn't connected yet. Repeat step 5.
- **Popup shows no micro:bit:** try a different USB cable (some only charge) or another USB port.
- **Graph is flat or empty:** check that both micro:bits use the same radio group and that the sender has power.
- **Connect device fails:** the school laptop may block USB access in the browser. Try another laptop or ask IT.
