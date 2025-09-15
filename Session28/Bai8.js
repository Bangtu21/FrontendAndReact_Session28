const newArr = [1,2,2,3,4,5,6,7,8,9]

function myFilter(arr, number, calbackFn){
    const filterArr = [];
    for(let i=0; i<arr.length; i++){
        if(arr[i] === number){
            filterArr.push(arr[i]);
        }
    }
    calbackFn(filterArr)
}

function callBack(element){
    if(element.length == 0){
        console.log(`[]`);
        
    }else{
        console.log(`[${element}]`);
        
    }
    
}

myFilter(newArr, 2, callBack)
myFilter(newArr, 9, callBack)
myFilter(newArr, 10, callBack)
