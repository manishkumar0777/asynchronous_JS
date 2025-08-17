// Promise Chaining

// there is two data Api and i want that revice the data 2 only after getting data 1

// the below method is not the way to do it because it does not gurantee the order of the execution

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

console.log('fetching data 1 ..')
let p1 = asyncFunc1();
    p1.then((res) => {
        console.log(res);
    });

console.log('fethching data 2 ..')
let p2 = asyncFunc2();
    p1.then((res) => {
        console.log(res);
    });