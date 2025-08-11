
const display = document.getElementById('display');
function displayValue(val) {
    display.value += val;
}
function Clear() {
    display.value = '';
}
function del() {
    display.value = display.value.slice(0, -1);
}