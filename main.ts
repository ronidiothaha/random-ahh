input.onButtonPressed(Button.A, function () {
    record.startRecording(record.BlockingState.Blocking)
})
input.onButtonPressed(Button.B, function () {
    record.playAudio(record.BlockingState.Blocking)
})
input.onLogoEvent(TouchButtonEvent.Touched, function () {
    pins.servoWritePin(AnalogPin.P0, 180)
    basic.pause(1000)
    pins.servoWritePin(AnalogPin.P0, 0)
    basic.pause(1000)
    pins.servoWritePin(AnalogPin.P0, 180)
})
