document.addEventListener("DOMContentLoaded", () => {

    // Проверяем, является ли устройство мобильным (сенсорным)
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const circleCursor = document.getElementById("circleCursor");

    let y = 0;
    let x = 0;

    // Если это НЕ мобилка и элемент крусора существует, включаем его логику
    if (!isTouchDevice && circleCursor) {
        window.addEventListener("mousemove", (e) => {
            x = e.clientX;
            y = e.clientY;
            move();
        });
    } else if (circleCursor) {
        // Если это мобилка — полностью скрываем кружок, чтобы он не мешался
        circleCursor.style.display = "none";
    }

    const commandLine = document.getElementById("commandLine");

    function move() {
        if (circleCursor) {
            circleCursor.style.top = y + "px";
            circleCursor.style.left = x + "px";
        }
    }

    const commandLineSym = commandLine.innerHTML.split("");
    let sym = -1;

    // Сразу очищаем текст, как у тебя в функции, но до начала интервала печати
    commandLine.innerHTML = '';

    const interval = setInterval(() => {
        sym++;

        if (sym <= commandLineSym.length - 1) {
            commandLine.innerHTML += commandLineSym[sym];
        } else if (sym > commandLineSym.length) {
            sym--;
            clearInterval(interval);

            setInterval(() => {
                if (commandLine.innerHTML.includes('|')) {
                    commandLine.innerHTML = commandLine.innerHTML.replace('|', '');
                } else {
                    commandLine.innerHTML += '|';
                }
            }, 301);
        }
    }, 100);

    const mouseImg = document.getElementById("mouseImg");

    let intervalMouse = setInterval(() => {
        if (mouseImg.style.transform === "translateY(30px)") {
            mouseImg.style.transform = "translateY(0px)";
        } else {
            mouseImg.style.transform = "translateY(30px)";
        }
    }, 1500);

    mouseImg.addEventListener("mouseenter", (e) => {
        mouseImg.style.transform = "scale(1.1)";
        clearInterval(intervalMouse);
    });

    mouseImg.addEventListener("mouseleave", () => {
        mouseImg.style.transform = "scale(1)";
        intervalMouse = setInterval(() => {
            if (mouseImg.style.transform === "translateY(30px)") {
                mouseImg.style.transform = "translateY(0px)";
            } else {
                mouseImg.style.transform = "translateY(30px)";
            }
        }, 1500);
    });
});