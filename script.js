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
    return screenSize.width / screenSize.height >= sensorSize.width / sensorSize.height;
}
const getVerticalFov = (sensorSize, focal) => 2 * Math.atan(sensorSize.height / (2 * focal));
const getHorizontalFov = (sensorSize, focal) => 2 * Math.atan(sensorSize.width / (2 * focal));
const convertHorizontalToVerticalFov = (hFov, screenSize) =>
{
    return 2 * Math.atan(Math.tan(hFov / 2) / screenSize.width * screenSize.height);
}

const calculateFocalToFov = (sensorSize, screenSize, focal) =>
{
    if (hasNonPositive(sensorSize.width, sensorSize.height, screenSize.width, screenSize.height, focal))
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
        width: inputSensorWidth.value,
        height: inputSensorHeight.value
    }
    const screenSize = {
        width: inputScreenWidth.value,
        height: inputScreenHeight.value
    }
    const focal = inputFocal.value;

    outputFov.value = calculateFocalToFov(sensorSize, screenSize, focal);
}

init();