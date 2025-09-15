function delayedCallBack(callback, number){
    setTimeout(()=>{
        callback()
    }, number)
}

//định nghĩa hàm callback

function callbackFn(){
    console.log("Học bất đồng bộ trong js");
    
}

delayedCallBack(callbackFn, 2000);