const units = {
    length: {
        meter: 1,
        kilometer: 1000,
        centimeter: 0.01,
        millimeter: 0.001,
        mile: 1609.34,
        foot: 0.3048,
        inch: 0.0254,
    },

    mass: {
        kilogram: 1,
        gram: 0.001,
        milligram: 0.000001,
        pound: 0.453592,
        ounce: 0.0283495
    },

    temperature: {
        Celsius: "C",
        Fahrenheit: "F",
        Kelvin: "K"
    }
};



function updateUnits() {
    const category = document.getElementById("category").value;
    const fromSelect = document.getElementById("fromUnit");
    const toSelect = document.getElementById("toUnit");

    fromSelect.innerHTML = "";
    toSelect.innerHTML = "";

    for (let u in units[category]) {
        fromSelect.innerHTML += `<option value="${u}">${u}</option>`;
        toSelect.innerHTML += `<option value="${u}">${u}</option>`;
    }

    convert();
}

function convert() {
    const category = document.getElementById("category").value;
    const input = parseFloat(document.getElementById("inputValue").value);
    const from = document.getElementById("fromUnit").value;
    const to = document.getElementById("toUnit").value;

    if (isNaN(input)) {
        document.getElementById("outputValue").value = "";
        return;
    }

    // --- Temperature conversions ---
    if (category === "temperature") {
        document.getElementById("outputValue").value =
            convertTemperature(input, from, to);
        return;
    }

    // --- Length & Mass conversions ---
    let baseValue = input * units[category][from];        // Convert to base (meter or kilogram)
    let result = baseValue / units[category][to];         // Convert from base to target

    document.getElementById("outputValue").value = result;
}

function convertTemperature(value, from, to) {
    let c;

    // Convert from input to Celsius
    if (from === "Celsius") c = value;
    if (from === "Fahrenheit") c = (value - 32) * (5 / 9);
    if (from === "Kelvin") c = value - 273.15;

    // Convert Celsius to target
    if (to === "Celsius") return c;
    if (to === "Fahrenheit") return c * 9/5 + 32;
    if (to === "Kelvin") return c + 273.15;
}
 
updateUnits(); // initialize
