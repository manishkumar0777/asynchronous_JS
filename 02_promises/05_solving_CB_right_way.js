// Promise Chaining

// there is two data Api and i want that revice the data 2 only after getting data 1

// using promise chaining

function asyncFunc1() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('data 1');
            resolve('success')
        }, 4000)
    })
}

function asyncFunc2() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('data 2');
            resolve('success')
        }, 4000)
    })
}



//simplified way ==================================

console.log('fetching data 1 ..');
asyncFunc1().then((res) => {
    console.log(res);
    console.log('fetching data 2 ..');
    asyncFunc2().then((res) => { 
        console.log(res);
    })
})

// complex way -------------------------------------
// console.log('fetching data 1 ..')
// let p1 = asyncFunc1();
//     p1.then((res) => {
//         console.log(res);
//         console.log('fethcing data 2 ..');
//         let p2 = asyncFunc2();
//             p2.then((res) => {
//                 console.log(res);
//             })
//         // return asyncFunc2().then((res) => {
//         //     console.log(res)
//         // })
//     });
