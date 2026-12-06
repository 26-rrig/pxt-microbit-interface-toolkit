// Combined display and monitor-services extension test
let rollReading = 0

basic.forever(function () {
    rollReading = input.rotation(Rotation.Roll)
    kitronik_VIEW128x64.show(rollReading)
    kitronik_VIEW128x64.plot(rollReading)
})