input.onButtonPressed(Button.A, function () {
	
})
basic.forever(function () {
    for (let índice = 0; índice <= 3; índice++) {
        turtle.forward(1)
        turtle.turnRight()
        turtle.pen(TurtlePenMode.Down)
    }
})
