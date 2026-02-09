sum("Nischal","Bca",200,30,40)  //REST OPERATOR
sum("Ajay","Bca",50,90,50)
// sum(20,30)
function sum(name, course, ...args){
    console.log(`Hello ${name}, course ${course}`);
    
let sum = 0;
for(let i in args){
    sum += args[i]

}
console.log(sum);

}

