const newArr = [1,2,3,4,5,6,7,8,9]

function myMap(arr, calbackFn){
    let doubleArr = []
    for(let i=0; i<arr.length; i++){
        doubleArr.push(arr[i]*2)
    }
    calbackFn(doubleArr);
}

function callBack(element){
    console.log(`[${element}]`);
    
}

myMap(newArr, callBack);