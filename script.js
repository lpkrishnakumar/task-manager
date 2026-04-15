function addTask() {
    let input = document.getElementById("taskInput");
    let text = input.value.trim();

    if (text === "") return;

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerText = text;

    let select = document.createElement("select");

    ["Pending", "In Progress", "Completed"].forEach(status => {
        let option = document.createElement("option");
        option.text = status;
        select.appendChild(option);
    });

    // Default style
    li.classList.add("status-pending");

    select.addEventListener("change", function () {
        li.classList.remove("status-pending", "status-progress", "status-completed");

        if (this.value === "Pending") {
            li.classList.add("status-pending");
        } else if (this.value === "In Progress") {
            li.classList.add("status-progress");
        } else {
            li.classList.add("status-completed");
        }
    });

    li.appendChild(span);
    li.appendChild(select);

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}