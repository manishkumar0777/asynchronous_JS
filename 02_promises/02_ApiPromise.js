function getData(dataId, getNextData) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("dataId", dataId)
             resolve("sucess");
            if (getNextData) {
                getNextData();
            }
        }, 4000)
    })
}

getData(1, () => {
    getData(2);
})