let containerEl = document.getElementById("container");
alert("JS is running");

function getRandomColor() {
    return '#' + Math.floor(Math.random()*16777215).toString(16);
}

for(let i = 0; i < 16 * 16; ++i) {
    //create new div, each div is a square
    let cellEl = document.createElement('div');
    cellEl.className = "cell";

    cellEl.style.flex = `0 0 ${100 / 16}%`;
    cellEl.style.height = `${100 / 16}%`;
    cellEl.addEventListener('mouseenter', function (ev) {
        if(!cellEl.classList.contains("colored")) {
            cellEl.classList.add("colored");
            cellEl.style.backgroundColor = getRandomColor();
        }
    });
    
    containerEl.appendChild(cellEl);
} 


//when we hover to the element for the first time, it will change color
//how to change color of an element
//add event listener to each cell
//
//getRandomColor 
//the next time when we hover, it won't change color