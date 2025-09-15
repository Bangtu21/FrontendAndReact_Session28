function calculate(a, b, callBack){
    let result = a + b;
    callBack(result);
}

//định nghĩa hàm callBackFn để hiển thị kết quả
function callBackFn(print){
    console.log(`Kết quả: ${print}`);
    
}

calculate(4,5,callBackFn)