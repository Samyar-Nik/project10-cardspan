const item1 = document.getElementById("item1");
const action = document.getElementById("action");

action.addEventListener("click", () => {
  item1.classList.remove("hide");
  item1.classList.add("show");
});
