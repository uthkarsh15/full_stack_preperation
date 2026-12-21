document.firstElementChild.lastElementChild.querySelector("ul").lastElementChild.innerHTML = "Angela";

document.getElementsByTagName("li");

// document.getElementsByTagName("li").style.color = "purple";
// won't work on array


document.getElementsByTagName("li")[2].style.color = "purple";

document.getElementsByTagName("li").length;


// document.getElementsByClassName("btn").style.color = "red";
// won't work until

document.getElementsByClassName("btn")[0].style.color = "red";

document.getElementById("title").innerHTML = "good bye";
// whole HTML inside that tag 

document.querySelector("h1").textContent;
// only text content

document.querySelector("h1").innerHTML = "<em>good bye</em>";


document.querySelector("h1");

document.querySelector("#title");

document.querySelector(".btn");

document.querySelector("li a");

document.querySelector("li.item");

document.querySelector("#list a");

document.querySelector("#list .item");

document.querySelectorAll("#list .item");

document.querySelectorAll("#list .item")[2];



// document.querySelector("h1").style.fontSize = "10rem";

// document.querySelector("h1").style.visibility = "hidden";

document.querySelector("button").style.backgroundColor = "yellow";



// in css file change visibility

// document.querySelector("button").classList.add("invisible");

document.querySelector("button").classList.remove("invisible");

// document.querySelector("button").classList.toggle("invisible");

// document.querySelector("h1").classList.add("huge");






// attributes
document.querySelector("a");

document.querySelector("a").attributes;
// list of attributes

document.querySelector("a").getAttributes("href");
// get the link

document.querySelector("a").setAttributes("href", "https://www.bing.com");
