let containerEl = document.getElementById("container");
alert("JS is running");

for(let i = 0; i < 16 * 16; ++i) {
    //create new div, each div is a square
    let cellEl = document.createElement('div');
    cellEl.className = "cell";
    cellEl.style.borderWidth = "1px";
    cellEl.style.borderStyle = "solid";
    cellEl.style.borderColor = "black";

    cellEl.style.width = "6.25%";
    cellEl.style.height = "6.25%";
    containerEl.appendChild(cellEl);
} 

