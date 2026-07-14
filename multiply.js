
function num1() {
    let multiply = document.querySelectorAll(".multiply");
    let score = 1;
    multiply.forEach(e => {
        e.textContent = score;
    })
}

function num2() {
    let multiply = document.querySelectorAll(".multiply");
    let score = 2;
    multiply.forEach(e => {
        e.textContent = score;
    })
    all = 2;
}

function num3() {
    let multiply = document.querySelectorAll(".multiply");
    let score = 3;
    multiply.forEach(e => {
        e.textContent = score;
    })
    all = 3;
}

function num4() {
    let multiply = document.querySelectorAll(".multiply");
    let score = 4;
    multiply.forEach(e => {
        e.textContent = score;
    })
    all = 4;
}

function num5() {
    let multiply = document.querySelectorAll(".multiply");
    let score = 5;
    multiply.forEach(e => {
        e.textContent = score;
    })
    all = 5;
}

function num6() {
    let multiply = document.querySelectorAll(".multiply");
    let score = 6;
    multiply.forEach(e => {
        e.textContent = score;
    })
    all = 6;
}

function num7() {
    let multiply = document.querySelectorAll(".multiply");
    let score = 7;
    multiply.forEach(e => {
        e.textContent = score;
    })
    all = 7;
}

function num8() {
    let multiply = document.querySelectorAll(".multiply");
    let score = 8;
    multiply.forEach(e => {
        e.textContent = score;
    })
    all = 8;
}

function num9() {
    let multiply = document.querySelectorAll(".multiply");
    let score = 9;
    multiply.forEach(e => {
        e.textContent = score;
    })
    all = 9;
}


let event0 = document.getElementById('event0');
let event1 = document.getElementById('event1');
let event2 = document.getElementById('event2');
let event3 = document.getElementById('event3');
let event4 = document.getElementById('event4');
let event5 = document.getElementById('event5');
let event6 = document.getElementById('event6');
let event7 = document.getElementById('event7');
let event8 = document.getElementById('event8');
let event9 = document.getElementById('event9');

event0.addEventListener('input', () => {
    let event = parseInt(document.getElementById('event0').value);
    let all = parseInt(document.querySelectorAll(".multiply")[0].textContent);
    all = all * 0;
    if (event == all) {
        event0.style.backgroundColor = "lightgreen";
    } else {
        event0.style.backgroundColor = "red";
    }
})

event1.addEventListener('input', () => {
    let event = parseInt(document.getElementById('event1').value);
    let all = parseInt(document.querySelectorAll(".multiply")[0].textContent);
    all = all * 1;
    if (event == all) {
        event1.style.backgroundColor = "lightgreen";
    } else {
        event1.style.backgroundColor = "red";
    }
})

event2.addEventListener('input', () => {
    let event = parseInt(document.getElementById('event2').value);
    let all = parseInt(document.querySelectorAll(".multiply")[0].textContent);
    all = all * 2;
    if (event == all) {
        event2.style.backgroundColor = "lightgreen";
    } else {
        event2.style.backgroundColor = "red";
    }
})

event3.addEventListener('input', () => {
    let event = parseInt(document.getElementById('event3').value);
    let all = parseInt(document.querySelectorAll(".multiply")[0].textContent);
    all = all * 3;
    if (event == all) {
        event3.style.backgroundColor = "lightgreen";
    } else {
        event3.style.backgroundColor = "red";
    }
})

event4.addEventListener('input', () => {
    let event = parseInt(document.getElementById('event4').value);
    let all = parseInt(document.querySelectorAll(".multiply")[0].textContent);
    all = all * 4;
    if (event == all) {
        event4.style.backgroundColor = "lightgreen";
    } else {
        event4.style.backgroundColor = "red";
    }
})

event5.addEventListener('input', () => {
    let event = parseInt(document.getElementById('event5').value);
    let all = parseInt(document.querySelectorAll(".multiply")[0].textContent);
    all = all * 5;
    if (event == all) {
        event5.style.backgroundColor = "lightgreen";
    } else {
        event5.style.backgroundColor = "red";
    }
})

event6.addEventListener('input', () => {
    let event = parseInt(document.getElementById('event6').value);
    let all = parseInt(document.querySelectorAll(".multiply")[0].textContent);
    all = all * 6;
    if (event == all) {
        event6.style.backgroundColor = "lightgreen";
    } else {
        event6.style.backgroundColor = "red";
    }
})

event7.addEventListener('input', () => {
    let event = parseInt(document.getElementById('event7').value);
    let all = parseInt(document.querySelectorAll(".multiply")[0].textContent);
    all = all * 7;
    if (event == all) {
        event7.style.backgroundColor = "lightgreen";
    } else {
        event7.style.backgroundColor = "red";
    }
})

event8.addEventListener('input', () => {
    let event = parseInt(document.getElementById('event8').value);
    let all = parseInt(document.querySelectorAll(".multiply")[0].textContent);
    all = all * 8;
    if (event == all) {
        event8.style.backgroundColor = "lightgreen";
    } else {
        event8.style.backgroundColor = "red";
    }
})

event9.addEventListener('input', () => {
    let event = parseInt(document.getElementById('event9').value);
    let all = parseInt(document.querySelectorAll(".multiply")[0].textContent);
    all = all * 9;
    if (event == all) {
        event9.style.backgroundColor = "lightgreen";
    } else {
        event9.style.backgroundColor = "red";
    }
})