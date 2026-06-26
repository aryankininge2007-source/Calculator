let display = document.getElementById("display");



function addValue(value)
{

    display.value += value;

}



function clearScreen()
{

    display.value = "";

}



function calculate()
{

    try
    {

        display.value = eval(display.value);

    }

    catch
    {

        display.value = "Error";

    }

}



// keyboard support

document.addEventListener("keydown",function(event){


    let key = event.key;



    if(
        key >= "0" &&
        key <= "9" ||
        key=="+" ||
        key=="-" ||
        key=="*" ||
        key=="/"
    )
    {

        addValue(key);

    }



    if(key=="Enter")
    {

        calculate();

    }



    if(key=="Backspace")
    {

        display.value =
        display.value.slice(0,-1);

    }



    if(key=="Escape")
    {

        clearScreen();

    }



});