// ============================================================
// CROSSWORD PAGE
// ============================================================
function renderCrosswordPage(container) {
  const c = CROSSWORD_CONTENT;
  const words = c.words.map((w) => ({ ...w, answer: w.answer.toUpperCase().replace(/[^A-Z]/g, "") }));
  const puzzle = generateCrossword(words);

  const across = puzzle.placements.filter((p) => p.dir === "H").sort((a, b) => a.number - b.number);
  const down = puzzle.placements.filter((p) => p.dir === "V").sort((a, b) => a.number - b.number);

  container.innerHTML = `
    <button class="back-btn" data-nav="home">Home</button>
    <section class="xword-scene">
      <p class="section-eyebrow">crossword</p>
      <h1 class="xword-title">${c.title}</h1>
      <p class="xword-intro">${c.intro}</p>

      <div class="xword-grid-scroll">
        <div class="xword-grid" id="xwordGrid" style="grid-template-columns: repeat(${puzzle.width}, 28px); grid-template-rows: repeat(${puzzle.height}, 28px);"></div>
      </div>

      <div class="xword-actions">
        <button class="btn-primary" id="checkAnswers">Check answers</button>
      </div>
      <p class="xword-message" id="xwordMessage" hidden></p>

      <div class="xword-clues">
        <div class="xword-clue-col">
          <h3>Across</h3>
          <ol>
            ${across.map((p) => `<li data-word="${p.id}"><span class="clue-num">${p.number}.</span> ${p.clue}</li>`).join("")}
          </ol>
        </div>
        <div class="xword-clue-col">
          <h3>Down</h3>
          <ol>
            ${down.map((p) => `<li data-word="${p.id}"><span class="clue-num">${p.number}.</span> ${p.clue}</li>`).join("")}
          </ol>
        </div>
      </div>
    </section>
  `;

  container.querySelector("[data-nav]").addEventListener("click", () => navigateTo("home"));

  const gridEl = container.querySelector("#xwordGrid");
  const inputsByKey = {};
  let activeWordId = puzzle.placements[0] ? puzzle.placements[0].id : null;

  for (let r = 0; r < puzzle.height; r++) {
    for (let cIdx = 0; cIdx < puzzle.width; cIdx++) {
      const letter = puzzle.grid[r][cIdx];
      const cellKey = `${r},${cIdx}`;
      if (!letter) {
        const blank = document.createElement("div");
        blank.className = "xword-cell xword-cell-blank";
        gridEl.appendChild(blank);
        continue;
      }
      const wrap = document.createElement("div");
      wrap.className = "xword-cell";

      const wordIds = puzzle.cellWords[cellKey] || [];
      const startPlacement = puzzle.placements.find((p) => p.row === r && p.col === cIdx);
      if (startPlacement) {
        const num = document.createElement("span");
        num.className = "xword-num";
        num.textContent = startPlacement.number;
        wrap.appendChild(num);
      }

      const input = document.createElement("input");
      input.className = "xword-input";
      input.maxLength = 1;
      input.autocomplete = "off";
      input.autocapitalize = "characters";
      input.inputMode = "text";
      input.dataset.answer = letter;
      input.dataset.r = r;
      input.dataset.c = cIdx;
      input.dataset.words = wordIds.join(",");

      wrap.appendChild(input);
      gridEl.appendChild(wrap);
      inputsByKey[cellKey] = input;
    }
  }

  function cellsForWord(id) {
    const p = puzzle.placements[id];
    const out = [];
    for (let i = 0; i < p.answer.length; i++) {
      const r = p.dir === "H" ? p.row : p.row + i;
      const cc = p.dir === "H" ? p.col + i : p.col;
      out.push(`${r},${cc}`);
    }
    return out;
  }

  function highlightWord(id) {
    Object.values(inputsByKey).forEach((el) => el.parentElement.classList.remove("is-active"));
    if (id === null) return;
    cellsForWord(id).forEach((k) => {
      if (inputsByKey[k]) inputsByKey[k].parentElement.classList.add("is-active");
    });
  }

  highlightWord(activeWordId);

  Object.values(inputsByKey).forEach((input) => {
    input.addEventListener("focus", () => {
      const ids = input.dataset.words.split(",").map(Number);
      if (!ids.includes(activeWordId)) activeWordId = ids[0];
      highlightWord(activeWordId);
    });

    input.addEventListener("click", () => {
      const ids = input.dataset.words.split(",").map(Number);
      if (ids.length > 1) {
        activeWordId = ids[0] === activeWordId ? ids[1] : ids[0];
        highlightWord(activeWordId);
      }
    });

    input.addEventListener("input", () => {
      input.value = input.value.toUpperCase().slice(-1).replace(/[^A-Z]/g, "");
      input.parentElement.classList.remove("is-correct", "is-incorrect");
      if (!input.value) return;
      const cells = cellsForWord(activeWordId);
      const myKey = `${input.dataset.r},${input.dataset.c}`;
      const pos = cells.indexOf(myKey);
      const nextKey = cells[pos + 1];
      if (nextKey && inputsByKey[nextKey]) inputsByKey[nextKey].focus();
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && !input.value) {
        const cells = cellsForWord(activeWordId);
        const myKey = `${input.dataset.r},${input.dataset.c}`;
        const pos = cells.indexOf(myKey);
        const prevKey = cells[pos - 1];
        if (prevKey && inputsByKey[prevKey]) inputsByKey[prevKey].focus();
      }
    });
  });

  container.querySelectorAll(".xword-clues li").forEach((li) => {
    li.addEventListener("click", () => {
      const id = Number(li.dataset.word);
      activeWordId = id;
      highlightWord(id);
      const firstKey = cellsForWord(id)[0];
      if (inputsByKey[firstKey]) inputsByKey[firstKey].focus();
    });
  });

  const messageEl = container.querySelector("#xwordMessage");
  container.querySelector("#checkAnswers").addEventListener("click", () => {
    let allCorrect = true;
    Object.values(inputsByKey).forEach((input) => {
      const correct = input.value === input.dataset.answer;
      input.parentElement.classList.toggle("is-correct", correct);
      input.parentElement.classList.toggle("is-incorrect", input.value !== "" && !correct);
      if (!correct) allCorrect = false;
    });
    messageEl.hidden = false;
    messageEl.textContent = allCorrect ? c.winMessage : "Not quite yet — keep going.";
    messageEl.classList.toggle("is-win", allCorrect);
  });
}
