let containerEl = document.getElementById("container");
let gridSizeInputEl = document.getElementById("gridSize");
let buildBtnEl = document.getElementById("buildBtn");
let clearBtnEl = document.getElementById("clearBtn");
let hintEl = document.getElementById("hint");

function getRandomColor() {
    return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
}

function sanitizeSideLength(value) {
    if (value === null || value === "") {
        return 16;
    }

    let sideLength = Number(value);
    if (isNaN(sideLength)) {
        return 16;
    }

    sideLength = Math.floor(sideLength);
    if (sideLength > 100 || sideLength < 10) {
        return 16;
    }

    return sideLength;
}

function generateGrid(sideLength) {
    containerEl.innerHTML = "";

    for (let i = 0; i < sideLength * sideLength; ++i) {
        //create new div, each div is a square
        let cellEl = document.createElement('div');
        cellEl.className = "cell";

        cellEl.style.flex = `0 0 ${100 / sideLength}%`;
        cellEl.style.height = `${100 / sideLength}%`;
        cellEl.addEventListener('mouseenter', function (ev) {
            if (!cellEl.classList.contains("colored")) {
                cellEl.classList.add("colored");
                cellEl.style.backgroundColor = getRandomColor();
            }
        });

        containerEl.appendChild(cellEl);
    }

    hintEl.textContent = `Grid ready: ${sideLength} x ${sideLength}`;
}

function clearGrid() {
    let cells = document.querySelectorAll(".cell");
    cells.forEach(function (cellEl) {
        cellEl.classList.remove("colored");
        cellEl.style.backgroundColor = "white";
    });
    hintEl.textContent = "Grid cleared.";
}

function rebuildGridFromInput() {
    let sideLength = sanitizeSideLength(gridSizeInputEl.value);
    gridSizeInputEl.value = sideLength;
    generateGrid(sideLength);
}

let input = prompt("Enter a number between 10 and 100", "16");
let sideLength = sanitizeSideLength(input);
gridSizeInputEl.value = sideLength;
generateGrid(sideLength);

buildBtnEl.addEventListener("click", rebuildGridFromInput);
clearBtnEl.addEventListener("click", clearGrid);
gridSizeInputEl.addEventListener("keydown", function (ev) {
    if (ev.key === "Enter") {
        rebuildGridFromInput();
    }
});


//when we hover to the element for the first time, it will change color
//how to change color of an element
//add event listener to each cell
//
//getRandomColor
//the next time when we hover, it won't change color