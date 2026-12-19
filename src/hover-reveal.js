"use-strict";
var hoverArea = document.querySelector("#hoverArea");
var about = document.querySelector("#aboutButton");
var contact = document.querySelector("#contactButton");
var home = document.querySelector("#homeButton");
var media = document.querySelector("#mediaButton");

about.style.opacity = 0;
contact.style.opacity = 0;
home.style.opacity = 0;
media.style.opacity = 0;

//TODO: add mobile support by also supporting click / tap event 
hoverArea.addEventListener("mouseover", function() {
  about.style.opacity = 1; 
  contact.style.opacity = 1;
  home.style.opacity = 1; 
  media.style.opacity = 1;
});

hoverArea.addEventListener("mouseout", function() {
  about.style.opacity = 0; 
  contact.style.opacity = 0;
  home.style.opacity = 0; 
  media.style.opacity = 0;
});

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
