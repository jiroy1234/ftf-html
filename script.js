const inputSensorWidth = document.getElementById("input-sensor-width");
const inputSensorHeight = document.getElementById("input-sensor-height");
const inputScreenWidth = document.getElementById("input-screen-width");
const inputScreenHeight = document.getElementById("input-screen-height");
const inputFocal = document.getElementById("input-focal");
const outputFov = document.getElementById("output-fov");

const radToDeg = (rad) => rad * (180 / Math.PI);
const hasNonPositive = (...inputs) => inputs.some((n) => n <= 0);
const isScreenWiderThanSensor = (screen, sensor) =>
{
    return screen.width / screen.height >= sensor.width / sensor.height;
}
const getFov = (sensorLength, focal) => 2 * Math.atan(sensorLength / (2 * focal));
const convertHorizontalToVerticalFov = (hFov, screen) =>
{
    return 2 * Math.atan(Math.tan(hFov / 2) / screen.width * screen.height);
}

const calculateFocalToFov = (sensor, screen, focal) =>
{
    if (hasNonPositive(sensor.width, sensor.height, screen.width, screen.height, focal))
        return "Invalid Input";

    if (isScreenWiderThanSensor(screen, sensor)) {
        const hFov = getFov(sensor.width, focal);
        const fov = convertHorizontalToVerticalFov(hFov, screen);
        return radToDeg(fov).toFixed(2);
    } else {
        const fov = getFov(sensor.height, focal);
        return radToDeg(fov).toFixed(2);
    }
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
    const sensor = {
        width: inputSensorWidth.value,
        height: inputSensorHeight.value
    }
    const screen = {
        width: inputScreenWidth.value,
        height: inputScreenHeight.value
    }
    const focal = inputFocal.value;

    outputFov.value = calculateFocalToFov(sensor, screen, focal);
}

document.addEventListener("input", (event) =>
{
    if (!event.target.matches("input")) return;

    calculate();
});

init();