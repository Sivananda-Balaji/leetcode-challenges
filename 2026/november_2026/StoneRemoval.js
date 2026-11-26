//3360. Stone Removal Game

var canAliceWin = function (n) {
  let stonesToRemove = 10;
  let aliceTurn = true;
  while (stonesToRemove > 0 && n >= stonesToRemove) {
    n -= stonesToRemove;
    stonesToRemove--;
    aliceTurn = !aliceTurn;
  }
  return !aliceTurn;
};

const n = 12;

const result = canAliceWin(n);

console.log(result);
