let t1 = document.getElementById('title');

function message(){
    t1.style.color = "red"
}

function removeMessage(){

    t1.style.color = ""
}



let box = document.getElementsByClassName('box');

function createCircle() {
    box[0].style.height = "100px"
    box[0].style.width = "100px"
    box[0].style.background = "black"
    box[0].style.borderRadius = "50%"
}


function removeCircle() {
    box[0].style.height = ""
    box[0].style.width = ""
    box[0].style.background = ""
    box[0].style.borderRadius = "%"
}