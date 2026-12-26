const input = document.querySelector("#todoInput");
const addBtn = document.querySelector("#addBtn");
const list = document.querySelector("#list");

// إضافة مهمة جديدة
addBtn.addEventListener("click", () => {

    const text = input.value.trim();

    if (!text) return;

    const li = document.createElement("li");

    li.innerHTML = `
        <input type="checkbox">
        <span>${text}</span>
        <button class="delete-btn">حذف</button>
    `;

    list.appendChild(li);

    input.value = "";
    input.focus();
});

// حذف المهمة وإكمالها
list.addEventListener("click", (e) => {

    if (e.target.classList.contains("delete-btn")) {
        e.target.closest("li").remove();
    }

    if (e.target.type === "checkbox") {
        e.target.closest("li").classList.toggle("completed");
    }

});
