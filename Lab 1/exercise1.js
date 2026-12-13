<<<<<<< HEAD
const towords = (digit)=>{
    switch (digit){
    case 1:
        return "one";
    case 2:
        return "two";
    case 3:
        return "three";
    case 4:
        return "four";
    case 5:
        return "five";
    case 6:
        return "six";
    case 7:
        return "seven";
    case 8:
        return "eight";
    case 9:
        return "nine";
    case 0:
        return "zero";
    }
};
const towords2 = (digit)=>{
    const words = ["Zero","one","two","three","four","five","six","seven","eight","nine"]
    return words(digit);
}     

//console.log(towords(5));
//console.log(towords(3));
//console.log(towords(7));
const rollnum= "2503201000167";
const digits = String(rollnum).split("");
console.log(digits);
=======
const towords = (digit)=>{
    switch (digit){
    case 1:
        return "one";
    case 2:
        return "two";
    case 3:
        return "three";
    case 4:
        return "four";
    case 5:
        return "five";
    case 6:
        return "six";
    case 7:
        return "seven";
    case 8:
        return "eight";
    case 9:
        return "nine";
    case 0:
        return "zero";
    }
};
const towords2 = (digit)=>{
    const words = ["Zero","one","two","three","four","five","six","seven","eight","nine"]
    return words(digit);
}     

//console.log(towords(5));
//console.log(towords(3));
//console.log(towords(7));
const rollnum= "2503201000167";
const digits = String(rollnum).split("");
console.log(digits);
>>>>>>> 416e2e3d2006dce0b614a5c917b7393e4a245e7b
console.log(towords(digits[0]));