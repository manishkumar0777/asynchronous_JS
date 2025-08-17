function getData(dataId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('data : ', dataId);
            resolve('success');
        }, 3000)
    })
}


// //async - await 

// async function fetchData() {
//     await getData(1);
//     await getData(2);
//     await getData(3);
//     await getData(4);

// }
// // if you dont make an extra call to the function you can use IIFE
// fetchData(); 


//IIFE -----------------------------------------------------------

(async function fetchData() {
    await getData(1);
    await getData(2);
    await getData(3);
    await getData(4);

})();