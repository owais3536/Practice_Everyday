const result = document.querySelector('#result');
const prevResult = document.querySelector('#span');
let record = [];

function appendToDisplay(input) {
    result.value += input;
}

function clearDisplay() {
    result.value = "";
    prevResult.value = "";

}

function deleteLastCharacter() {
    result.value = result.value.slice(0, -1);
}

function calculate() {
    const prev = result.value;

    try {
        const output = eval(result.value);
        result.value = output;

        prevResult.value = prev;
    } catch (error) {
        result.value = error;
    }
}
