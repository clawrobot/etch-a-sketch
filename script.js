const container = document.querySelector(".container");
for (let i = 0; i < 16 * 16; i++){
    const sq = document.createElement("div");
    sq.classList.add("square");
    container.appendChild(sq);
}

container.addEventListener("mouseover", (e) => {
    e.target.style.backgroundColor = "red";
})
// container.addEventListener("mouseout", (e) => {
//     e.target.style.backgroundColor = "white";
// })