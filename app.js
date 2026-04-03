let containerEl = document.getElementById("container");
alert("JS is running");

for(let i = 0; i < 16 * 16; ++i) {
    //create new div, each div is a square
    let cellEl = document.createElement('div');
    cellEl.className = "cell";

    cellEl.style.flex = `0 0 ${100 / 16}%`;
    cellEl.style.height = `${100 / 16}%`;
    containerEl.appendChild(cellEl);
} 

