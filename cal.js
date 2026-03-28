const display = document.getElementById("display");
function appendToDisplay(input){
    display.value += input;
}
function ClearDisplay(){
    display.value="";
}
function Calculate(){
    display.value=eval(display.value);
    
}

