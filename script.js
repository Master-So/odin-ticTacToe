const board = document.querySelector('.outerBox');
const boxes = [];

for (let i = 0; i < 9; i++) {
    const box = document.createElement('div');
    box.classList.add('box');
    board.appendChild(box);
    boxes.push(box);
}

let player = "X";

function check() {
    const winningPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];

    for (let pattern of winningPatterns) {
        const [a, b, c] = pattern;
        
        if (boxes[a].innerHTML !== "" && 
            boxes[a].innerHTML === boxes[b].innerHTML && 
            boxes[a].innerHTML === boxes[c].innerHTML) {
            return true; 
        }
    }
    return false;
}

let game = true;

boxes.forEach(function(box) {
    box.addEventListener("click", function() {
        if (!game) return;
        if (box.innerHTML === "") {
            if (player === "X") {
                box.innerHTML = "X";
                player = "O";
            }
            else {
                box.innerHTML = "O";
                player = "X";
            }
            if (check()) {
                game = false;
                alert("Game Over!");
                return;
            }
        }
    })
})


const resetButton = document.querySelector(".button");

resetButton.addEventListener("click", () => {
    boxes.forEach(function(box) {
        box.innerHTML = ""
    })
    game = true;
}) 






