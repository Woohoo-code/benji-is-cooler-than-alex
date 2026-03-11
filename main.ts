let test = 0
loops.everyInterval(1000, function () {
    test = 0
    for (let index = 0; index <= 4; index++) {
        led.plotBarGraph(
        index,
        index / 2
        )
    }
})
basic.forever(function () {
	
})
