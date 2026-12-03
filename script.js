const inputSensorWidth = document.getElementById("input-sensor-width");
const inputSensorHeight = document.getElementById("input-sensor-height");
const inputScreenWidth = document.getElementById("input-screen-width");
const inputScreenHeight = document.getElementById("input-screen-height");
const inputFocal = document.getElementById("input-focal");
const outputFov = document.getElementById("output-fov");

document.addEventListener("input", (event) =>
{
    if (!event.target.matches("input")) return;

    calculate();
});

const hasNonPositive = (...inputs) => inputs.some((n) => n <= 0);
const isScreenWiderThanSensor = (screenSize, sensorSize) =>
{
    return screenSize.x / screenSize.y >= sensorSize.x / sensorSize.y;
}
const getVerticalFov = (sensorSize, focal) => 2 * Math.atan(sensorSize.y / (2 * focal));
const getHorizontalFov = (sensorSize, focal) => 2 * Math.atan(sensorSize.x / (2 * focal));
const convertHorizontalToVerticalFov = (hFov, screenSize) =>
{
    return 2 * Math.atan(Math.tan(hFov / 2) / screenSize.x * screenSize.y);
}

const calculateFocalToFov = (sensorSize, screenSize, focal) =>
{
    if (hasNonPositive(sensorSize, screenSize, focal))
        return "Invalid Input";

    const fov = isScreenWiderThanSensor(screenSize, sensorSize)
        ? convertHorizontalToVerticalFov(getHorizontalFov(sensorSize, focal), screenSize)
        : getVerticalFov(sensorSize, focal);

    return (fov * (180 / Math.PI)).toFixed(2);
}

function init()
{
    let width = window.screen.width;
    let height = window.screen.height;

    inputScreenWidth.value = width * window.devicePixelRatio;
    inputScreenHeight.value = height * window.devicePixelRatio;

    calculate();
}

function calculate()
{
    const sensorSize = {
        x: inputSensorWidth.value,
        y: inputSensorHeight.value
    }
    const screenSize = {
        x: inputScreenWidth.value,
        y: inputScreenHeight.value
    }
    const focal = inputFocal.value;

    outputFov.value = calculateFocalToFov(sensorSize, screenSize, focal);
}

init();