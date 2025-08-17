function sum (a, b) {
    return a+b;
}

function calculate (a, b, addcallback){
    const result = addcallback(a,b);
    return result;
};

console.log(calculate(2,3,sum));  // it should not be written like calculate(2,3,sum()); the parentheses will make it run instantly and will give the error;
