function drawImage() {
    let sel = document.getElementById("image");
    let img = document.getElementById("imageimage");
    img.src = sel.options[sel.selectedIndex].value;
}

function change() {
    let body = document.getElementById("mybody");
    let sub = document.getElementById("sub");
    let h = document.getElementById("h");
    let h1 = document.getElementById("h1");
    let h2 = document.getElementById("h2");
    let h3 = document.getElementById("h3");
    body.style.backgroundColor = "black";
    body.style.color = "LightCyan";
    sub.style.fontFamily = "BookkMyungjo";
    h.style.color = "red";
    h1.style.color = "red";
    h2.style.color = "red";
    h3.style.color = "red";
}

function change2() {
    let body2 = document.getElementById("mybody");
    let sub = document.getElementById("sub");
    let h = document.getElementById("h");
    let h1 = document.getElementById("h1");
    let h2 = document.getElementById("h2");
    let h3 = document.getElementById("h3");
    body2.style.backgroundColor = "LightCyan";
    body2.style.color = "black";
    sub.style.fontFamily = "BithumbGothicOriginal";
    h.style.color = "darkblue";
    h1.style.color = "darkblue";
    h2.style.color = "darkblue";
    h3.style.color = "darkblue";
}