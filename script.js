const inputSensorWidth = document.getElementById("input-sensor-width");
const inputSensorHeight = document.getElementById("input-sensor-height");
const inputScreenWidth = document.getElementById("input-screen-width");
const inputScreenHeight = document.getElementById("input-screen-height");
const inputFocal = document.getElementById("input-focal");
const outputFov = document.getElementById("output-fov");

document.addEventListener("input", (event) => {
    if (!event.target.matches("input")) return;

    console.log(event.target.value);
    calculate();
})

function init()
{
    let width = window.screen.width;
    let height = window.screen.height;

    inputScreenWidth.value = width * window.devicePixelRatio;
    inputScreenHeight.value = height * window.devicePixelRatio;
}

function calculate()
{
    let focal = inputFocal.value;
    let sensorWidth = inputSensorWidth.value;
    let sensorHeight = inputSensorHeight.value;
    let screenWidth = inputScreenWidth.value;
    let screenHeight = inputScreenHeight.value;

    let result;

    if (
        focal <= 0 ||
        sensorWidth <= 0 ||
        sensorHeight <= 0 ||
        screenWidth <= 0 ||
        screenHeight <= 0
    ) {
        outputFov.value = "Invalid Input";
        return;
    }

    if (screenWidth / screenHeight >= sensorWidth / sensorHeight) {
        let hFov = 2 * Math.atan(sensorWidth / (2 * focal));
        result = 2 * Math.atan(Math.tan(hFov / 2) / screenWidth * screenHeight);
    } else {
        result = 2 * Math.atan(sensorHeight / (2 * focal));
    }

    outputFov.value = (result * (180 / Math.PI)).toFixed(2);
}

init();
calculate();