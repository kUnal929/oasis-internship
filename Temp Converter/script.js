function convert() {
    const temp = document.getElementById('temperature').value;
    const unit = document.querySelector('input[name="unit"]:checked').value;
    const result = document.getElementById('result');

    if (!temp) {
        result.innerHTML = 'Please enter a temperature value.';
        return;
    }

    const temperature = parseFloat(temp);
    let celsius, fahrenheit, kelvin;

    if (unit === 'celsius') {
        celsius = temperature;
        fahrenheit = (celsius * 9 / 5) + 32;
        kelvin = celsius + 273.15;
    } else if (unit === 'fahrenheit') {
        fahrenheit = temperature;
        celsius = (fahrenheit - 32) * 5 / 9;
        kelvin = celsius + 273.15;
    } else if (unit === 'kelvin') {
        kelvin = temperature;
        celsius = kelvin - 273.15;
        fahrenheit = (celsius * 9 / 5) + 32;
    }

    result.innerHTML = `
        <strong>Results:</strong><br>
        Celsius: ${celsius.toFixed(2)}°C<br>
        Fahrenheit: ${fahrenheit.toFixed(2)}°F<br>
        Kelvin: ${kelvin.toFixed(2)}K
    `;
}