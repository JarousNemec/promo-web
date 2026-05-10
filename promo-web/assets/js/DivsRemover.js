function DivsRemove() {
        document.getElementById("point").innerHTML +=
            "<div id='willBeRemoved'><b>bububububububu<b>";
        document.getElementById("body").innerHTML += "<b>bububububububu<b></div>";

}
window.onload= DivsRemove;