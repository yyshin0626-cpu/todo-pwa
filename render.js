// ───────────────────────────────────────────────────────────
// 화면 레이어 (render) — 데이터를 화면(DOM)으로 그린다
//   입력 todos 배열 → 출력 화면. 데이터를 바꾸지는 않는다(읽기 전용).
// ───────────────────────────────────────────────────────────

const PRIO = {
  high: { label: "높음", cls: "prio-high" },
  mid:  { label: "보통", cls: "prio-mid"  },
  low:  { label: "낮음", cls: "prio-low"  },
};

function formatDeadline(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  return (d.getMonth() + 1) + "월 " + d.getDate() + "일";
}

// 할 일 목록을 그린다:  (todos, 목록요소) → 화면
function renderTodos(todos, listEl) {
  listEl.innerHTML = "";
  const today = new Date().toISOString().slice(0, 10);
  const PRIO_ORDER = { high: 0, mid: 1, low: 2 };
  const sorted = [...todos].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;
    return (PRIO_ORDER[a.priority] ?? 1) - (PRIO_ORDER[b.priority] ?? 1);
  });
  sorted.forEach((t) => {
    const overdue = t.deadline && !t.done && t.deadline < today;
    const p = PRIO[t.priority] || PRIO.mid;
    const li = document.createElement("li");
    li.className = "item" + (t.done ? " done" : "") + (overdue ? " overdue" : "");
    const deadlineHtml = t.deadline
      ? '<span class="deadline-tag' + (overdue ? " late" : "") + '">📅 ' +
        formatDeadline(t.deadline) + (overdue ? " · 기한 초과" : "") + "</span>"
      : "";
    li.innerHTML =
      '<button class="toggle-btn toggle" data-id="' + t.id + '" aria-label="완료 토글">' +
      (t.done ? "✓" : "") +
      "</button>" +
      '<div class="item-body">' +
      '<div class="item-top"><span class="text"></span><span class="prio-badge ' + p.cls + '">' + p.label + "</span></div>" +
      deadlineHtml +
      "</div>" +
      '<button class="del" data-id="' + t.id + '" aria-label="삭제">🗑</button>';
    li.querySelector(".text").textContent = t.text;
    listEl.appendChild(li);
  });
}

// 남은 개수 + 빈 상태 안내:  (todos, 개수요소, 빈상태요소) → 화면
function renderCount(todos, countEl, emptyEl) {
  const left = todos.filter((t) => !t.done).length;
  countEl.textContent = todos.length ? left + "개 남음" : "";
  emptyEl.style.display = todos.length ? "none" : "block";
}
