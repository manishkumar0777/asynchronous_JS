function getData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("weather 30 degree");
            resolve(200);
        }, 2000)
    })
}

// handing data call using  async and await  

async function getWeather(){
    await getData(); //1st
    await getData(); //2nd 
}

// call 
getWeather();