let list = document.getElementById("list");
let input = document.getElementById("item");
let removedDiv = document.getElementById("removed");
let removedCountDiv = document.getElementById("removedCount");

let removedCount = 0;

function updateColors() {

    let items = list.querySelectorAll("li");

    items.forEach(function (li, index) {
        li.className = (index % 2 === 0) ? "white" : "yellow";
    });
}

document.getElementById("add").addEventListener("click", function () {

    let text = input.value.trim();

    if (text === "") {
        input.value = "";
        return;
    }

    let words = text.split(" ");

    words.forEach(function (word) {

        let li = document.createElement("li");
        li.textContent = word;

        list.appendChild(li);

    });

    updateColors();

    input.value = "";

});

document.getElementById("remove").addEventListener("click", function () {

    let text = input.value.trim().toLowerCase();

    if (text === "") return;

    let items = list.querySelectorAll("li");
    let found = false;

    items.forEach(function (li) {

        if (!found && li.textContent.toLowerCase() === text) {

            removedDiv.innerHTML = "Removed: " + li.textContent;

            li.remove();

            removedCount++;

            removedCountDiv.innerHTML = "Items removed: " + removedCount;

            found = true;

        }

    });

    updateColors();

    input.value = "";

});