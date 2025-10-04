let display=document.getElementById("display");


function Display(input){
    display.value+=input;
}

function Evaulate(){
    try{
        display.value=eval(display.value);
    }
    catch(err){
        display.style.color="red";
        display.value="ERROR";
    }
}

function Clear(){
    display.value="";
    display.style.color="white";
}

function Remove(){
    display.value=display.value.slice(0,-1);
}
