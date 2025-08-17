const getPromise = () => {
    return new Promise((resolve , reject) => {
        console.log("I am a Promise ");
        reject("an error occured")
    })
}
let promise = getPromise();

    // this will log when the promise is fulfilled
    // res id the result passed while resolving the promise 
    promise.then((res) => {
        console.log("Promise fullfilled", res)
    })

    // this will log when the promise is rejected 
    // err is the error passed while rejecting the promise 
    promise.catch((err) => {
        console.log("Promise rejected", err);
    })