
let selectOne = document.getElementsByClassName("select-one ")
let selectAll = document.getElementsByClassName("projectes")
let clickOne = document.querySelector(".click-one")
let click=document.querySelector("#click")
clickOne.addEventListener("click", function () {
    for (let i = 0; i < selectAll.length; i++) {
        selectAll[i].style.display = "none";
    }
    for (let i = 0; i < selectOne.length; i++) {
        selectOne[i].style.display = "block";
    }
});
///////////////////////////////////////////////////////
click.addEventListener("click", function () {
    for (let i = 0; i < selectAll.length; i++) {
        selectAll[i].style.display = "block";
    }
});
/////////////////////////////////////////////////////////////////////////////
let clickTow = document.querySelector(".click-tow")
let selectTow=document.getElementsByClassName("select-tow")
clickTow.addEventListener("click", function () {
    for (let i = 0; i < selectAll.length; i++) {
        selectAll[i].style.display = "none";
    }
    for (let i = 0; i < selectOne.length; i++) {
        selectTow[i].style.display = "block";
    }
});
////////////////////////////////?///////////////
let clickThree = document.querySelector(".click-three")
let selectThree=document.getElementsByClassName("select-three")
clickThree.addEventListener("click", function () {
    for (let i = 0; i < selectAll.length; i++) {
        selectAll[i].style.display = "none";
    }
    for (let i = 0; i < selectThree.length; i++) {
        selectThree[i].style.display = "block";
    }
});
/////////////////////////////////////////////////
let selectFour=document.getElementsByClassName("select-four")
let clickFour = document.querySelector(".click-four")
clickFour.addEventListener("click", function () {
    for (let i = 0; i < selectAll.length; i++) {
        selectAll[i].style.display = "none";
    }
    for (let i = 0; i < selectOne.length; i++) {
        selectFour[i].style.display = "block";
    }
});
///////////////////////////////////////////////////////
let clickInnovation= document.querySelector("#click-innovation");
let innovation = document.querySelector("#innovation");
clickInnovation.addEventListener("click", function () {
    if ("click") {
        clickInnovation.style.background = " #23a6d5 ";
        innovation.style.display = "block ";
        strategy.style.display = "none ";
        integration.style.display = "none ";
        performance.style.display = "none ";
        clickIntegration.style.background = "";
        clickStrategy.style.background = "";
        clickPerformance.style.background = "";
    }
});
////////////////////////////////////////////////////////
// let clickInnovation = document.querySelector(".content-innovation");
let clickStrategy = document.querySelector("#click-strategy");
let strategy = document.querySelector("#strategy");
console.log(strategy)
clickStrategy.addEventListener("click", function () {
    if ("click") {
        clickStrategy.style.background = " #23a6d5 ";
        strategy.style.display = "block ";
        innovation.style.display = "none ";
        clickInnovation.style.background = "#fff";
        clickIntegration.style.background = "";
        clickPerformance.style.background = "";
    }
});
///////////////////////////////////////////////////////
let clickPerformance = document.querySelector("#click-performance");
let performance = document.querySelector("#performance");
clickPerformance.addEventListener("click", function () {
    if ("click") {
        integration.style.display = "none";
        performance.style.display = "block ";
        strategy.style.display = "none ";
        innovation.style.display = "none ";
        clickPerformance.style.background = " #23a6d5 ";
        clickStrategy.style.background = "";
        clickInnovation.style.background = "#fff";
        clickIntegration.style.background = "";
    }
});
///////////////////////////////////////////////////////
let clickIntegration = document.querySelector("#click-integration");
let integration = document.querySelector("#integration");

clickIntegration.addEventListener("click", function () {
    if ("click") {
        integration.style.display = "block ";
        strategy.style.display = "none ";
        performance.style.display = "none ";
        innovation.style.display = "none ";
        clickIntegration.style.background = " #23a6d5 ";
        clickInnovation.style.background = "#fff";
        clickPerformance.style.background = "";
        clickStrategy.style.background = ""
    }
});
////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////
let scrollProtfolio = document.querySelector(".protfolio-testimones");

let step = 300;      // px
let delay = 2000;   // ms
let duration = 3000; // ms
function moveOnce() {
    scrollProtfolio.scrollBy({ left: step, behavior: "smooth" });
    setInterval(moveOnce, delay);
}
moveOnce();
///////////////////////////////////////////////////////////
let iconPlus = document.getElementsByClassName("plus")
let iconDash = document.querySelectorAll(".dash")
let paragraph = document.querySelectorAll(".answer p")
console.log(paragraph)
let title = document.querySelectorAll(".questions .ques ")
let span = document.querySelectorAll(".questions span")
for (let i = 0; i < iconPlus.length; i++) {
    iconPlus[i].addEventListener("click", function () {
    iconDash[i].style.display = "block";
    title[i].style.color = "#005ddf";
    iconDash[i].style.color = "#005ddf";
    title[i].style.color = "#005ddf";
    span[i].style.color = "#005ddf";
    paragraph[i].style.display = "block";
    iconPlus[i].style.display = "none";
    });
}
for (let i = 0; i < iconDash.length; i++) {
    iconDash[i].addEventListener("click", function () {
    iconDash[i].style.display = "none";
    paragraph[i].style.display="none"
    iconPlus[i].style.display = "block";
    title[i].style.color =  "#000000b1";
    span[i].style.color = "#1816164a";
    });
}









// /////////////////////////////////////////////////////////////////////////////////
// let myPromise = new Promise((resolveFunction, rejectFunction) => {
//     let myNames = ['hosam', 'hassan', 'omr', 'ali'];
//     let numbermyNames = myNames.length;

//     if (numbermyNames > myNames) {
//         resolveFunction(myNames)
//     } else {
//         rejectFunction(Error("NO ALL myNames"))
//     }
// });

// myPromise.then((resolveValue) => {
//     resolveValue.length = 2;
//     return resolveValue
// }).then((resolveValue) => {
//     resolveValue.length = 1;
//     return resolveValue
// }).then((resolveValue) => {
//     console.log(`myName ${resolveValue}`)
// }).catch((rejectValue) => {
//     console.log(rejectValue)
// }).finally(console.log("Sorry for the inconvenience if the result is incorrect."))

// // ////////////////////////////////////////////////////////////////////////

// let myarray = [1, 1, 1, 12, 24, 5, 6, 4, 6, 4, 7];
// let mysetarray = new Set(myarray)
// console.log(mysetarray)