import { minifyCSS, minifyHTML } from "./minifier.js";

// toggle minifier mode between HTML and CSS
document.querySelector(".slider").addEventListener("click", () => {
    const circleElement = document.querySelector(".circle");
    const sliderElement =document.querySelector(".slider");
    if (circleElement.classList.contains("circle-left")) {
        circleElement.classList.remove("circle-left")
        circleElement.classList.add("selected-css");
        circleElement.classList.add("circle-right");
        sliderElement.querySelector(".slider").style.backgroundColor = "#e105e1";
        sliderElement.querySelector(".slider").style.color = "white";
    }
    else {
        circleElement.classList.add("circle-left")
        circleElement.classList.add("selected-html");
        circleElement.classList.remove("circle-right")
        circleElement.classList.remove("selected-css")
        sliderElement.querySelector(".slider").style.backgroundColor = "yellow";
        sliderElement.querySelector(".slider").style.color = "black";
    }
})

// click event for minification. it checks the mode by className and implements minification.
document.querySelector(".minify-btn").addEventListener("click", () => {

    if (!document.querySelector(".code").value) {
        return 0;
    }
    const circleElement = document.querySelector(".circle");
    if (circleElement.classList.contains("selected-css")) {

        const source = document.querySelector(".code").value;
        const minifyCode = minifyCSS(source);
        const calculate = 100 - calculateMinify(minifyCode.mainSource.length, minifyCode.minifySize);
        document.querySelector(".minify-code").value = minifyCode.minifySource;
        console.log("done css");
        document.querySelector(".qulty").classList.remove("hide");
        document.querySelector(".qulty p").innerHTML = `MainSource Size: ${minifyCode.Size}. Minified Source Size:${minifyCode.minifySize}. Saveing:${calculate}`;
    }
    else {
        const source = document.querySelector(".code").value;
        const minifyCode = minifyHTML(source);
        const calculate = 100 - calculateMinify(minifyCode.Size, minifyCode.minifySize);
        document.querySelector(".minify-code").value = minifyCode.minifySource;
        console.log("done html");
        document.querySelector(".qulty").classList.remove("hide");
        document.querySelector(".qulty p").innerHTML = `MainSource Size: ${minifyCode.Size}. Minified Source Size:${minifyCode.minifySize}. Saveing:${calculate}`;
    }
})

// click event for clear button to remove all values
document.querySelector(".clear-btn").addEventListener("click", () => {
    document.querySelectorAll("textarea")
        .forEach((item) => {
            item.value = "";
        })

    document.querySelector(".qulty p").innerHTML = "";
})

// calculates minified size percentage
function calculateMinify(size, minifySize) {
    return Number(minifySize * 100 / size).toFixed(0)
}