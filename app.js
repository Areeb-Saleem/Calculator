
var screen = document.getElementById('screen');

function press(value) {
    if (screen.innerText == "0") {
        screen.innerText = value; 
    } else {
        screen.innerText += value;
    }
}

function clearScreen() {
    screen.innerText = "0";
}

function calculate() {
    screen.innerText = eval(screen.innerText);
}

function del() {
    var current = screen.innerText;
    screen.innerText = current.slice(0, -1);
    if (screen.innerText == "") {
        screen.innerText = "0";
    }
}

function percentage() {
    var result = screen.innerText / 100;
    screen.innerText = result;
}