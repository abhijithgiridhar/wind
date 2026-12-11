radio.onReceivedValue(function (name, value) {
    serial.writeValue(name, value)
})
radio.setGroup(16)
serial.writeLine("started")
led.setBrightness(10)
basic.showIcon(IconNames.Heart)
