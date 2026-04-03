let containerEl = document.getElementById("container");

function getRandomColor() {
    return '#' + Math.floor(Math.random() * 16777215).toString(16);
}
function generateGrid(sideLength) {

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
}
let input = prompt("Enter a between 10 and 100");
const sideLength = Number(input);
if(isNaN(sideLength) || sideLength == null) {
    sideLength = 16;
}
else if(sideLength > 100 || sideLength < 10){
    sideLength = 16;
}
generateGrid(sideLength);


//when we hover to the element for the first time, it will change color
//how to change color of an element
//add event listener to each cell
//
//getRandomColor
//the next time when we hover, it won't change color