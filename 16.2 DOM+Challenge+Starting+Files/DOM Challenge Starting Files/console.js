document.firstElementChild.lastElementChild.firstElementChild;
// <h1>Hello</h1>

var heading = document.firstElementChild.lastElementChild.firstElementChild;
heading.innerHTML = "good bye";
// "good bye"


heading.style.color = "red";
// "red"


document.querySelector("input").click();