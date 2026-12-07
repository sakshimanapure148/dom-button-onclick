let t1 = document.getElementById('title');

function message(){
    t1.style.color = "red"
}



let box = document.getElementsByClassName('box');

function createCircle() {
    box[0].style.height = "100px"
    box[0].style.width = "100px"
    box[0].style.background = "black"
    box[0].style.borderRadius = "50%"
}