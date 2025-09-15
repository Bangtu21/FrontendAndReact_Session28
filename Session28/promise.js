function getDataFromApi1(){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log("Lấy data từ API 1 render ra trình duyệt");
            resolve();
        },2000)
    })
}

function getDataFromApi2(){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log("Lấy data từ API 2 render ra trình duyệt");
            resolve();
        },2000)
    })
}

function getDataFromApi3(){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log("Lấy data từ API 3 render ra trình duyệt");
            resolve();
        },2000)
    })
}

function getDataFromApi4(){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            console.log("Lấy data từ API 4 render ra trình duyệt");
            resolve();
        },2000)
    })
}

function runAllTask(){
    getDataFromApi1()
    .then(()=>getDataFromApi2())
    .then(()=>getDataFromApi3())
    .then(()=>getDataFromApi4())
    .then(()=>{
        console.log("Tất cả dữ liệu đã render hết");
        
    })
    .catch(err=>console.log("Lỗi!"));
}

runAllTask();