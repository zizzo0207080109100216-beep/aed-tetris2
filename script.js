function checkLines() {
  let cleared = 0;

  // 横方向チェック
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 4; c++) { // 6マス中3連をチェック
      const word =
        getCell(r, c).textContent +
        getCell(r, c + 1).textContent +
        getCell(r, c + 2).textContent;
      if (word === "AED" || word === "DEA") {
        eraseCell(r, c);
        eraseCell(r, c + 1);
        eraseCell(r, c + 2);
        cleared++;
      }
    }
  }

  // 縦方向チェック
  for (let c = 0; c < 6; c++) {
    for (let r = 0; r < 4; r++) {
      const word =
        getCell(r, c).textContent +
        getCell(r + 1, c).textContent +
        getCell(r + 2, c).textContent;
      if (word === "AED" || word === "DEA") {
        eraseCell(r, c);
        eraseCell(r + 1, c);
        eraseCell(r + 2, c);
        cleared++;
      }
    }
  }

  if (cleared > 0) {
    combo++;
    score += cleared * 10 * combo;
    comboDisplay.style.display = "block";
    comboDisplay.textContent = `COMBO x${combo}!`;
  } else {
    combo = 0;
    comboDisplay.style.display = "none";
  }
  scoreDisplay.textContent = score;
}
