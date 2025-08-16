const div = document.querySelector(".btn-group-vertical");

div.style.flexDirection = "row";
div.style.justifyContent = "flex-start";
div.style.alignItems = "flex-start";
div.style.gap = "10px";

const btns = document.querySelectorAll(".btn-group-vertical > .btn-secondary");

btns.forEach((btn) => {
  btn.style.color = "white";
  btn.style.padding = "10px";
  btn.style.borderRadius = "10px";
  btn.style.width = "100%";
  btn.style.whiteSpace = "nowrap";
  btn.style.margin = "0px";
});

const jumbotron = document.querySelector(".jumbotron");

jumbotron.style.display = "flex";
jumbotron.style.color = "white";
jumbotron.style.flexDirection = "column";
jumbotron.style.justifyContent = "center";
jumbotron.style.alignItems = "end";
jumbotron.style.backgroundColor = "#6c757d";

const jumbotronA = document.querySelector(".jumbotron a");

jumbotronA.style.backgroundColor = "green";
jumbotronA.style.borderColor = "green";

const jumbotronHr = document.querySelector(".jumbotron hr");

jumbotronHr.style.width = "100%";

const selectAllJumbotronP = document.querySelectorAll(".jumbotron p");

selectAllJumbotronP.forEach((p) => {
  p.style.textAlign = "end";
});

const selectAllBtnPrimary = document.querySelectorAll(
  ".card-body > .btn-primary"
);

selectAllBtnPrimary.forEach((btn) => {
  btn.addEventListener("click", () => {
    selectAllBtnPrimary.forEach((b) => (b.style.backgroundColor = "#007bff"));

    btn.style.backgroundColor = "green";
  });
});

const addLiToGrouped = document.querySelector(".list-group");

const activeItem = addLiToGrouped.querySelector(".active");
if (activeItem) {
  activeItem.classList.remove("active");
}
addLiToGrouped.addEventListener("mouseover", (e) => {
  if (e.target.tagName === "LI") {
    e.target.style.backgroundColor = "#007bff";
    e.target.style.color = "white";
    e.target.style.cursor = "pointer";
  }
});

addLiToGrouped.addEventListener("mouseout", (e) => {
  if (e.target.tagName === "LI") {
    e.target.style.backgroundColor = "";
    e.target.style.color = "";
  }
});

function addListItem(text) {
  const li = document.createElement("li");
  li.textContent = text;
  li.classList.add("list-group-item");
  addLiToGrouped.appendChild(li);
  return li;
}

addListItem("Quarto item");
addListItem("Quinto item");
