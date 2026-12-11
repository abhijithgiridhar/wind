# Wind Door – Receiver micro:bit (live graph)

This is the **receiver** program (wind door 2). It picks up the tilt readings sent by radio from the wind door 1 micro:bit and sends them to the laptop, where MakeCode draws a live graph.

## ▶️ Open the code

**[Open the receiver code in MakeCode](https://makecode.microbit.org/#pub:_abr6gb8EmK3v)**

Open this link in **Chrome or Edge** (Safari and Firefox won't work). MakeCode opens with the receiver code already loaded. Nothing to download.

## Steps

1. Click the link above. You should see `on start` and `on radio received` blocks.
2. **Check the radio group.** In the `on start` block, find **radio set group 16**. If the micro:bit pair has a different group number written on it, change 16 to that number. (See below.)
3. Plug the **wind door 2 (receiver)** micro:bit into the laptop with USB.
4. Click the **⋯** next to **Download** and choose **Connect device**. Then pick the micro:bit from the popup.
5. **Press the reset button** on the back of the receiver micro:bit, and **tilt the sender** (wind door 1).
6. Click **Show data Device** under the simulator. The graph moves when someone tilts the wind door 1 micro:bit.

Only the receiver needs to be plugged into the laptop. The sender (wind door 1) just needs a battery pack.

## ⚠️ Radio group: match the number on the micro:bit

The sender and the receiver only talk to each other if they use the **same radio group number**. This code uses **16**.

If the micro:bits are labelled with a different group number:

1. Change the number in **radio set group** (in `on start`) to the number on the micro:bit.
2. Click **Download** so the receiver micro:bit gets the new number.
3. The sender (wind door 1) must use the same number. If it doesn't, change it in the sender's code and download it to that micro:bit too.

If the numbers don't match, the graph will stay empty.

## "Show data Device" doesn't appear?

The button only appears once the real micro:bit **sends data** to the laptop. Connecting is not enough on its own.

- **Only "Show data Simulator" shows:** that one is the on-screen micro:bit, not the real one. Wait for the **Device** button.
- **Press reset** on the back of the receiver after connecting. It sends "started", and the button should appear.
- **Tilt the sender** and check it has power. The receiver only sends numbers when it hears the sender.
- **Radio groups must match** on both micro:bits (see above).
- **Pairing didn't stick:** do step 4 again. In the popup, pick the device named "BBC micro:bit" and click **Connect**.
- **Only one tab can talk to the micro:bit.** Close other MakeCode tabs or apps.
- **Different USB cable:** some cables only charge and don't carry data.
