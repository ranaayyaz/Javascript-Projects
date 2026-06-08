let boxes = document.querySelectorAll(".box");
// let reset = document.querySelector(".reset");
let winer=document.querySelector(".win");
let turn0 = true;

const patterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];
for (let i = 0; i < boxes.length; i++) {
  boxes[i].addEventListener("click", function () {
    // console.log("clicked");
    if (turn0) {
      boxes[i].innerText = "X";
      turn0 = false;
    } else {
      boxes[i].innerText = "0";
      // turn0 = true;
    }
    boxes[i].disabled = true;
    win();
  });
}


function win() {
  for (let i = 0; i < patterns.length; i++) {
    let pattren = patterns[i];

    let val1 = boxes[pattren[0]].innerText;
    let val2 = boxes[pattren[1]].innerText;
    let val3 = boxes[pattren[2]].innerText;
// console.log(patterns);
    if (val1 != "" && val2 != "" && val3 != "") {
      if (val1 === val2 && val2 === val3) {
        console.log("win", val1);
        winer.innerText="Winner is: " + val1;
        winner(val1);
      }
    }
  }
};

