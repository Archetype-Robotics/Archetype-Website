"use-strict";
var hoverArea = document.querySelector("#hoverArea");
var about = document.querySelector("#aboutButton");
var contact = document.querySelector("#contactButton");
var home = document.querySelector("#homeButton");
var media = document.querySelector("#mediaButton");
var logo = document.querySelector("#logoImage");

about.style.opacity = 0;
contact.style.opacity = 0;
home.style.opacity = 0;
media.style.opacity = 0;
logo.style.opacity = 1

//TODO: add mobile support by also supporting click / tap event 
hoverArea.addEventListener("click", function() {
  if (about.style.opacity == 0) {
    about.style.opacity = 1; 
    contact.style.opacity = 1;
    home.style.opacity = 1; 
    media.style.opacity = 1;
	  logo.style.opacity = 0;
  } else {
    about.style.opacity = 0; 
    contact.style.opacity = 0;
    home.style.opacity = 0; 
    media.style.opacity = 0;
	  logo.style.opacity = 1;
  }  
});

let arrayElements = document.getElementsByClassName("menuButton");
for (let element of arrayElements) {
  element.addEventListener("mouseover", function() {
    element.style.color ="#808080"; 
  });

  element.addEventListener("mouseout", function() {
    element.style.color ="#FFFFFF";
  }); 
}

setInterval(() => {
  hoverArea.addEventListener("mouseover", function() {
  about.style.opacity = 1; 
  contact.style.opacity = 1;
  home.style.opacity = 1; 
  media.style.opacity = 1;
  logo.style.opacity = 0;
});

hoverArea.addEventListener("mouseout", function() {
  about.style.opacity = 0; 
  contact.style.opacity = 0;
  home.style.opacity = 0; 
  media.style.opacity = 0;
  logo.style.opacity = 1;
});
}, 200);



about.addEventListener("click", function() {
  window.location.href = "/about/"  
});

home.addEventListener("click", function() {
  window.location.href = "/"  
});

media.addEventListener("click", function() {
  window.location.href = "/media/"  
});

contact.addEventListener("click", function() {
  window.location.href = "/contact/"  
});
