let num1 = document.getElementById("num1");
let num2 = document.getElementById("num2");
let num3 = document.getElementById("num3");
let num4 = document.getElementById("num4");
let num5 = document.getElementById("num5");
let num6 = document.getElementById("num6");
let num7 = document.getElementById("num7");
let num8 = document.getElementById("num8");
let num9 = document.getElementById("num9");
let num0 = document.getElementById("num0");
let topic1 = document.querySelector(".topic1");
let topic2 = document.querySelector(".topic2");
let ran1, ran2, total;
let answer = document.querySelector(".answer");
let combin = "";
let plus = document.querySelector(".plus");
let minus = document.querySelector(".minus");
let calculate = document.querySelector(".calculate");
let correct = document.getElementById("correct");
let error = document.getElementById("error");
let memo = document.querySelector(".memo");
let n = 0;

num1.addEventListener('click', () => {
    combin += num1.innerHTML;
    answer.innerHTML = combin;
})

num2.addEventListener('click', () => {
    combin += num2.innerHTML;
    answer.innerHTML = combin;
})

num3.addEventListener('click', () => {
    combin += num3.innerHTML;
    answer.innerHTML = combin;
})

num4.addEventListener('click', () => {
    combin += num4.innerHTML;
    answer.innerHTML = combin;
})

num5.addEventListener('click', () => {
    combin += num5.innerHTML;
    answer.innerHTML = combin;
})

num6.addEventListener('click', () => {
    combin += num6.innerHTML;
    answer.innerHTML = combin;
})

num7.addEventListener('click', () => {
    combin += num7.innerHTML;
    answer.innerHTML = combin;
})

num8.addEventListener('click', () => {
    combin += num8.innerHTML;
    answer.innerHTML = combin;
})

num9.addEventListener('click', () => {
    combin += num9.innerHTML;
    answer.innerHTML = combin;
})

num0.addEventListener('click', () => {
    combin += num0.innerHTML;
    answer.innerHTML = combin;
})

function plusdown(elem) {
    elem.style.backgroundColor = "lightyellow";
    minus.style.backgroundColor = "transparent";
    calculate.innerHTML = "+";
}

function minusdown(elem) {
    elem.style.backgroundColor = "lightyellow";
    plus.style.backgroundColor = "transparent";
    calculate.innerHTML = "-";
}

function test() {
    if (calculate.innerHTML == "+") {
        combin = "";
        answer.innerHTML = combin;
        ran1 = Math.floor(Math.random() * 10);
        ran2 = Math.floor(Math.random() * 10);
        total = ran1 + ran2;
        topic1.innerHTML = ran1;
        topic2.innerHTML = ran2;
        answer.style.backgroundColor = "transparent";
    } else if (calculate.innerHTML == "-") {
        combin = "";
        answer.innerHTML = combin;
        while (true) {
            ran1 = Math.floor(Math.random() * 10);
            ran2 = Math.floor(Math.random() * 10);
            if (ran1 >= ran2) {
                break;
            }
        }
        total = ran1 - ran2;
        topic1.innerHTML = ran1;
        topic2.innerHTML = ran2;
        answer.style.backgroundColor = "transparent";
    }
}

function send() {
    if (n <= 5) {
        if (total === parseInt(combin)) {
            answer.style.backgroundColor = "lightgreen";
            correct.play();
            n++;
            memo.innerHTML = "共答對" + n + "題!";
            if (n == 5) {
                memo.innerHTML = "共答對5題!";
                alert("恭喜答對5題!");
                window.location.reload();
            }
        } else {
            answer.style.backgroundColor = "red";
            error.play();
        }
    }


}

function clean() {
    combin = "";
    answer.innerHTML = combin;
    answer.style.backgroundColor = "transparent";
}

