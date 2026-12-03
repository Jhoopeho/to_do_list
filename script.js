
let form = document.getElementById("form");
let task = document.getElementById("task");
let list = document.getElementById("list");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let li = document.createElement("li");
    li.textContent = task.value;

    let btn = document.createElement("button");
    btn.textContent = "X";

    li.appendChild(btn);
    list.appendChild(li);

    task.value = "";
});

list.addEventListener("click", function(e) {
    let btn = e.target.closest("button");

    btn
        ? btn.parentElement.remove()
        : e.target.closest("li")?.classList.toggle("done");
});
