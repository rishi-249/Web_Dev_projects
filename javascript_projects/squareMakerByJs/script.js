const input = document.getElementById("input");
const button = document.getElementById("button");
const boxContainer = document.getElementById("boxContainer");
const colorInput = document.getElementById("colorinput");
const shapeInput = document.getElementById("shape");
const textInput = document.getElementById("text");

button.addEventListener("click", function() {
    const numberOfBoxes = input.valueAsNumber;
    const backgroundColor = colorInput.value;
    const shapeValue = shapeInput.value;
    const textInputValue = textInput.value;

    if(isNaN(numberOfBoxes) || numberOfBoxes <= 0){
        alert("please enter Valid number");
    }

    boxContainer.innerHTML = "";
    for(let i =1; i<numberOfBoxes; i++){
        const box = document.createElement("div");

        box.classList.add(shapeInput);
        box.style.backgroundColor = backgroundColor;
        box.innerText = textInputValue;
        boxContainer.appendChild(box);
    }

})






// const input = document.getElementById("input");
// const button = document.getElementById("button");
// const boxContainer = document.getElementById("boxContainer");
// const colorInput = document.getElementById("colorinput");
// const shapeInput = document.getElementById("shape");
// const textInput = document.getElementById("text");

// button.addEventListener("click", function() {
//   // console.log(input);
//   const numberOfBoxes = input.valueAsNumber;
//   const backgroundColor = colorInput.value;
//   const shapeValue = shapeInput.value;
//   const textInputValue = textInput.value;

//   // console.log(typeof numberOfBoxes);

//   if(isNaN(numberOfBoxes) || numberOfBoxes <= 0){
//     alert("please enter a valid number");
//     return;
//   }

//   boxContainer.innerHTML = "";
//   for(let i = 1; i<=numberOfBoxes; i++){
//     let box = document.createElement("div");

//     box.classList.add(shapeValue);
//     box.style.backgroundColor = backgroundColor;
//     box.innerText = textInputValue;
//     boxContainer.append(box);
//   }

// })