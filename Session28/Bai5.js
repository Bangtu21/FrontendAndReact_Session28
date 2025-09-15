function checkCondition(condition, calbackFn){
    setTimeout(()=>{
        if(condition){
            calbackFn(true);
            
        }else{
            calbackFn(false);
        }
    })
}

function callBack(print){
    console.log(`Điều kiện trả về: ${print}`);
    
}

checkCondition(true, callBack);
checkCondition(false, callBack);