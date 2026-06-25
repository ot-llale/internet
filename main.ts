radio.onReceivedNumber(function (receivedNumber) {
    basic.pause(100)
    basic.showNumber(receivedNumber)
})
input.onButtonPressed(Button.A, function () {
    radio.sendNumber(0)
})
input.onButtonPressed(Button.AB, function () {
    radio.sendString(":)")
    basic.pause(1000)
})
radio.onReceivedString(function (receivedString) {
    basic.showString(receivedString)
})
input.onButtonPressed(Button.B, function () {
    basic.showString(hello)
    basic.pause(1000)
    basic.showString("" + (internet_1))
})
serial.onDataReceived(serial.delimiters(Delimiters.Hash), function () {
    control.waitForEvent(1, 5)
    serial.setBaudRate(BaudRate.BaudRate115200)
    serial.setWriteLinePadding(47)
})
let hello = ""
let internet_1 = 0
basic.pause(500)
basic.showLeds(`
    . . . . .
    . . # . .
    . # . # .
    # . . . #
    . . . . .
    `)
internet_1 = 0
music.play(music.stringPlayable("G A B A G - - - ", 156), music.PlaybackMode.UntilDone)
basic.forever(function () {
    radio.setGroup(25)
})
basic.forever(function () {
    if (input.logoIsPressed()) {
    	
    }
})
control.inBackground(function () {
    if ((5 as any) < (6 as any)) {
        radio.sendValue("5335.1995", radio.receivedPacket(RadioPacketProperty.SerialNumber))
    } else {
        basic.clearScreen()
    }
})
control.inBackground(function () {
    if (hello == "0") {
        internet_1 += 1
    } else if (hello != "0") {
        internet_1 += -1
    } else {
        basic.clearScreen()
    }
})
control.inBackground(function () {
    serial.setRxBufferSize(25)
    serial.writeNumbers([0, 1])
    serial.setTxBufferSize(25)
    serial.writeLine(":)")
    serial.writeString(":)")
})
control.inBackground(function () {
    for (let index = 0; index < 1e+33; index++) {
        serial.writeNumber(5335.1995)
        basic.pause(500)
        serial.writeNumber(-1995.5335)
    }
})
control.inBackground(function () {
    radio.setGroup(15)
    for (let index = 0; index < 50000000000000000000; index++) {
        radio.sendString(":::")
    }
})
control.inBackground(function () {
    radio.setGroup(15)
})
