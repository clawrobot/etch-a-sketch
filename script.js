const container = document.querySelector(".container");
for (let i = 0; i < 16 * 16; i++) {
    const sq = document.createElement("div");
    sq.classList.add("square");
    container.appendChild(sq);
}

container.addEventListener("mouseover", (e) => {
    e.target.style.backgroundColor = "red";
})

const button = document.querySelector("#changer");

button.addEventListener("click", () => {
    let numb = -1;
    while (numb > 100 || numb < 0) {
        numb = prompt(`Pick what you want the new 
            grid size to be (1-100)`);
    }

    while (container.firstChild) {
        container.removeChild(container.firstChild);
    }

    for (let i = 0; i < numb * numb; i++) {
        let sq = document.createElement("div");
        sq.classList.add("squareUnknown");
        sq.style.width = 640 / numb + 'px';
        sq.style.height = 640 / numb + 'px';
        container.appendChild(sq);
    }
})