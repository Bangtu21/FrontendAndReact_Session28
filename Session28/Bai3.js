const newArr = [1,2,3,4,5];

function processArray(arr, callback){
    arr.forEach((element, index) => {
       setTimeout(()=>{
            callback(element)
       },index*1000) 
    });
}

function callBackFn(print){
    console.log(`Phần tử thứ: ${print}`);
    
}

processArray(newArr, callBackFn);
