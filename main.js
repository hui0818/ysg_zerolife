window.addEventListener("load", () => {
  const titles = document.querySelectorAll(".title");
  // 순서를 보장하기 위해 순서로 재배치: 타이틀1, 타이틀2, Benefit(4), 타이틀3(녹색생활)
  titles.forEach((el, i) => {
    // 타이틀1 → i=0, 타이틀2 → i=1, Benefit → i=2, 타이틀3 → i=3
    el.style.animationPlayState = "running";
  });
});


window.addEventListener("load", () => {
  const addBtn = document.getElementById("addActivityBtn");
  const list = document.getElementById("activity-list");

  addBtn.addEventListener("click", () => {
    const newRow = document.createElement("div");
    newRow.className = "activity-row";
    newRow.innerHTML = `

      <select name="activity[]">
        <option value="">– 활동을 선택하세요 –</option>
        <option value="reuse">다회용기 이용</option>
        <option value="public_transport">대중교통 이용</option>
        <option value="tree_planting">나무심기</option>
      </select>
      <span>을(를)</span>
      <input type="number" name="count[]" placeholder="횟수" min="1">
      <span>회 실천했습니다.</span>
    `;
    list.appendChild(newRow);
  });
});
