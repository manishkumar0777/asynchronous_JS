
function getData(dataId , getNextData ){
    setTimeout(() => {
        console.log("dataId" , dataId)
        if(getNextData){
            getNextData();
        }
    },2000)
}


//Callback hell - Pyramid of Doom
getData(1, () => {
    getData(2, () => {
        getData(3, () => {
            getData(4)
        })
    });
})