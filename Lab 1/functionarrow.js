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
//console.log(towords(5));
//console.log(towords(3));
//console.log(towords(7));
const rollnum= "2503201000167";
const digits = String(rollnum).split("");
console.log(digits);
console.log(towords(digits[0]));