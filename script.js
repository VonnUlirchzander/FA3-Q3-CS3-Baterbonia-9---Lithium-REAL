
function pageLoaded() {
  let text = "Allow this site to store cookies?";
  if (confirm(text) == true) {
    text = "Cookies Stored.";
  } else {
    text = "Cookies not stored.";
  }
  document.getElementById("cookies").innerHTML = text;
}

function pageLoaded() {
    document.getElementById("myname").textContent = "Vonn";
}


function hoverMessage() {
    document.getElementById("message").textContent = "You hovered over the heading!";
}

function changeMessage() {
    document.getElementById("btn1").textContent = "If you wish to succeed, aim for the blue moon that eclipses the sun.";
}

function changeColor() {
    ondblclick = document.getElementById("btn2").style.color = "red";
}
