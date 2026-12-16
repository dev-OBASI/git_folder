const notDisplayed = document.querySelector('.box');
const notDisplayed1 = document.querySelector('.box1');
const notDisplayed2 = document.querySelector('.box2');
const notDisplayedImg = document.querySelector('.box-img');
const notDisplayedImg1 = document.querySelector('.box-img1');
const notDisplayedImg2 = document.querySelector('.box-img2');

let showBox = [notDisplayed, notDisplayed1, notDisplayed2];
let showImg = [notDisplayedImg, notDisplayedImg1, notDisplayedImg2];

let count = 0;

function showCurrentBox(index) {
    showBox.forEach((box) => {
        box.style.display = 'none';
    });

    showBox[index].style.display = 'flex';
    showBox[index].style.flexDirection = 'column';
}

showCurrentBox(count);

setInterval(() => {
    count++;

    if (count >= showBox.length) {

        count = 0;

    }

    showCurrentBox(count);

}, 5000);

