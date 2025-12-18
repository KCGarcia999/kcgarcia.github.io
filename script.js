// jump to top of page (thanks w3schools)
let topButton = document.getElementById("toTop");

window.onscroll = function() {scrollCheck()};

function scrollCheck(){
    if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }
}

function jumpToTop() {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
}