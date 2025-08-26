// functions for module export via traditional or lagacy export way
function divide(a,b) {
    return a/b;
}

function greet(name) {
    return `Hi, ${name}, how are you?`
}



// module export of function 

module.exports = {
    divide,
    greet
}





