function displayNumbers(callbackFn, delay){
    let number1 = 1;
    setInterval(()=>{
        callbackFn(number1);
        number1++;
    }, delay)
}

function callBack(print){
    console.log(`Số thứ tự: ${print}`);
    
}

displayNumbers(callBack, 1000)