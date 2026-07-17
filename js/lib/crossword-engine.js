// ============================================================
// CROSSWORD ENGINE
// Greedy intersection-based placement, similar in spirit to a
// mini crossword constructor. Generic — works on any word list.
// ============================================================
function generateCrossword(wordList) {
  const cells = {}; // "r,c" -> letter
  const placements = []; // { answer, clue, display, row, col, dir }

  const key = (r, c) => `${r},${c}`;

  function canPlace(word, row, col, dir) {
    for (let i = 0; i < word.length; i++) {
      const r = dir === "H" ? row : row + i;
      const c = dir === "H" ? col + i : col;
      const existing = cells[key(r, c)];
      if (existing && existing !== word[i]) return false;
    }
    const beforeR = dir === "H" ? row : row - 1;
    const beforeC = dir === "H" ? col - 1 : col;
    if (cells[key(beforeR, beforeC)]) return false;

    const afterR = dir === "H" ? row : row + word.length;
    const afterC = dir === "H" ? col + word.length : col;
    if (cells[key(afterR, afterC)]) return false;

    for (let i = 0; i < word.length; i++) {
      const r = dir === "H" ? row : row + i;
      const c = dir === "H" ? col + i : col;
      const isIntersection = !!cells[key(r, c)];
      if (!isIntersection) {
        if (dir === "H") {
          if (cells[key(r - 1, c)] || cells[key(r + 1, c)]) return false;
        } else {
          if (cells[key(r, c - 1)] || cells[key(r, c + 1)]) return false;
        }
      }
    }
    return true;
  }

  function place(word, row, col, dir) {
    for (let i = 0; i < word.length; i++) {
      const r = dir === "H" ? row : row + i;
      const c = dir === "H" ? col + i : col;
      cells[key(r, c)] = word[i];
    }
  }

  const sorted = [...wordList].sort((a, b) => b.answer.length - a.answer.length);

  place(sorted[0].answer, 0, 0, "H");
  placements.push({ ...sorted[0], row: 0, col: 0, dir: "H" });

  for (let idx = 1; idx < sorted.length; idx++) {
    const item = sorted[idx];
    const word = item.answer;
    let best = null;

    for (const p of placements) {
      for (let i = 0; i < word.length; i++) {
        for (let j = 0; j < p.answer.length; j++) {
          if (word[i] !== p.answer[j]) continue;
          const newDir = p.dir === "H" ? "V" : "H";
          let row, col;
          if (p.dir === "H") {
            row = p.row - i;
            col = p.col + j;
          } else {
            row = p.row + j;
            col = p.col - i;
          }
          if (canPlace(word, row, col, newDir)) {
            let score = 0;
            for (let k = 0; k < word.length; k++) {
              const r = newDir === "H" ? row : row + k;
              const c = newDir === "H" ? col + k : col;
              if (cells[key(r, c)]) score++;
            }
            if (!best || score > best.score) best = { row, col, dir: newDir, score };
          }
        }
      }
    }

    if (best) {
      place(word, best.row, best.col, best.dir);
      placements.push({ ...item, row: best.row, col: best.col, dir: best.dir });
    } else {
      const rowsSoFar = Object.keys(cells).map((k) => parseInt(k.split(",")[0], 10));
      const fallbackRow = Math.max(...rowsSoFar) + 2;
      place(word, fallbackRow, 0, "H");
      placements.push({ ...item, row: fallbackRow, col: 0, dir: "H" });
    }
  }

  const rows = Object.keys(cells).map((k) => parseInt(k.split(",")[0], 10));
  const cols = Object.keys(cells).map((k) => parseInt(k.split(",")[1], 10));
  const minR = Math.min(...rows), minC = Math.min(...cols);
  const maxR = Math.max(...rows), maxC = Math.max(...cols);

  placements.forEach((p) => { p.row -= minR; p.col -= minC; });

  const height = maxR - minR + 1;
  const width = maxC - minC + 1;
  const grid = Array.from({ length: height }, () => Array.from({ length: width }, () => null));

  placements.forEach((p, id) => {
    p.id = id;
    for (let i = 0; i < p.answer.length; i++) {
      const r = p.dir === "H" ? p.row : p.row + i;
      const c = p.dir === "H" ? p.col + i : p.col;
      grid[r][c] = p.answer[i];
    }
  });

  const startCells = [];
  placements.forEach((p) => {
    const k = key(p.row, p.col);
    if (!startCells.includes(k)) startCells.push(k);
  });
  startCells.sort((a, b) => {
    const [ar, ac] = a.split(",").map(Number);
    const [br, bc] = b.split(",").map(Number);
    return ar - br || ac - bc;
  });
  const numberAt = {};
  startCells.forEach((k, i) => { numberAt[k] = i + 1; });
  placements.forEach((p) => { p.number = numberAt[key(p.row, p.col)]; });

  // Map every cell -> which placement ids pass through it, in cell order
  const cellWords = {};
  placements.forEach((p) => {
    for (let i = 0; i < p.answer.length; i++) {
      const r = p.dir === "H" ? p.row : p.row + i;
      const c = p.dir === "H" ? p.col + i : p.col;
      const k = key(r, c);
      if (!cellWords[k]) cellWords[k] = [];
      cellWords[k].push(p.id);
    }
  });

  return { grid, width, height, placements, cellWords };
}
