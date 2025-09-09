const display = document.querySelector("#display");
const submitBtn = document.querySelector("#btn");
const list = document.querySelector("#list");

submitBtn.addEventListener("click", function () {
  if (display.value === "") {
    alert("Enter some Text");
  } else {
    const li = document.createElement("li");
    li.innerHTML = display.value;
    list.appendChild(li);

    const span = document.createElement("span");
    span.innerHTML = "x";
    li.appendChild(span);
    span.classList.add("span");
  }

  display.value = "";
});

list.addEventListener("click", function (e) {
  e.target.tagName === "span";
  e.target.parentElement.remove();
});

display.addEventListener("keyup", function (e) {
  if (display.value === "") {
    alert("Enter Text...");
  } else if (e.key === "Enter") {
    const li = document.createElement("li");
    li.innerHTML = display.value;
    list.appendChild(li);

    const span = document.createElement("span");
    span.innerHTML = "x";
    li.appendChild(span);
    span.classList.add("span");
    display.value = "";
  } else if(e.key === "Delete") {
     display.value = ""
  }
});
