
let leftValue;
let operator;
let rightValue;
let buffer = "";
// let result = 0;

const display = document.querySelector(".display");
const displaySmall = document.querySelector(".display-small");
const buttons = document.querySelector(".buttons");

function printVars(){
    console.log(`left: ${leftValue}`);
    console.log(`oper: ${operator}`);
    console.log(`right: ${right}`);
}

function operate(){
    switch(operator){
        case '+':{
            return leftValue + rightValue;
        }
        case '-':{
            return leftValue - rightValue;
        }
        case '*':{
            return leftValue * rightValue;
        }
        case '/':{
            return leftValue / rightValue;
        }
    }
}

function allPartsExist(){
    return leftValue !== undefined && operator !== undefined && rightValue !== undefined;
}

function updateDisplay(text = buffer){
    display.textContent = text;
}

function updateDisplaySmall(text){
    displaySmall.textContent = text;
}

function handleNumber(target){
    
    if(operator === buffer){
        buffer = "";
    }
    buffer += target.id;

    if(operator){
        rightValue = +buffer;
    }
    else{
        leftValue = +buffer;
    }
    updateDisplay();
    // printVars(); //delete
}

function handleOperator(target){
    if(allPartsExist()){
        let result = operate();
        leftValue = result;
        operator = undefined;
        rightValue = undefined;
        updateDisplaySmall(leftValue);
        buffer = target.id;
        operator = buffer;
        updateDisplay();
    }
    else if(operator){
        buffer = target.id;
        operator = buffer;
        updateDisplay()
    }
    else if(leftValue){
        buffer = target.id;
        operator = buffer;
        updateDisplay();
    }
    // printVars() //delete;
}

function handleResult(){
    if(allPartsExist()){
        let result = operate();
        leftValue = result;
        operator = undefined;
        rightValue = undefined;
        updateDisplaySmall("");
        updateDisplay(leftValue);

    }
    else if(leftValue !== undefined)
        updateDisplay(leftValue);
}

buttons.addEventListener("click", (event) =>{
    if(event.target.id === '='){
        handleResult();
    }
    else if (event.target.classList.contains("number")){
        handleNumber(event.target);
    }
    else if (event.target.classList.contains("operator")){
        handleOperator(event.target);
    }
});
