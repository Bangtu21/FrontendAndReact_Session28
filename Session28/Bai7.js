const newArr = [1,2,3,4,5,6]

function myForEach(arr, callbackFn){
    for(let i=0; i<arr.length; i++){
        callbackFn(i, arr[i], arr);
    }
}

function callBack(index, element, arr){
    console.log(`Vị trí: ${index} | Phần tử: ${element} | Mảng:[${arr}]`);
    
}

myForEach(newArr, callBack);