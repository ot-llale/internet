def on_received_number(receivedNumber):
    basic.pause(100)
    basic.show_number(receivedNumber)
radio.on_received_number(on_received_number)

def on_button_pressed_a():
    radio.send_number(0)
input.on_button_pressed(Button.A, on_button_pressed_a)

def on_button_pressed_ab():
    radio.send_string(":)")
    basic.pause(1000)
input.on_button_pressed(Button.AB, on_button_pressed_ab)

def on_received_string(receivedString):
    basic.show_string(receivedString)
radio.on_received_string(on_received_string)

def on_button_pressed_b():
    basic.show_string(hello)
    basic.pause(1000)
    basic.show_string("" + str((internet_1)))
input.on_button_pressed(Button.B, on_button_pressed_b)

hello = ""
internet_1 = 0
internet_1 = 0

def on_forever():
    radio.set_group(15)
basic.forever(on_forever)

def on_forever2():
    radio.set_group(25)
basic.forever(on_forever2)

def on_forever3():
    if input.logo_is_pressed():
        music.play(music.string_playable("G A B A G - - - ", 156),
            music.PlaybackMode.UNTIL_DONE)
basic.forever(on_forever3)

def on_in_background():
    global internet_1
    if hello != "0":
        internet_1 += 1
    elif hello == "0":
        internet_1 += -1
    else:
        basic.clear_screen()
control.in_background(on_in_background)
