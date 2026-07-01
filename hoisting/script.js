//NOTE hoisting ===> moves the variables declaration to the top of the scope ;

//let , const , var , function declaration , arrow function
console.log(firstName)      //var hosited lekin js iski value undefined assign karega

var firstName = 'tushar'
// console.log(firstName)
console.log(firstName)


// console.log(lastName)  // -------------------------------------   TDZ - START FROM HERE
//   Cannot access 'lastName' before initialization at script.js:14:13

let lastName = 'singh' //  ---------------------------------------   TDZ - ENDS HERE 
console.log(lastName) //singh
//NOTE what is hoisting  ?
//NOTE what is temporal dead zone , (let , const) ?

// client side => 
// // server side ==> node


// let a = 50 ; 
// if(true){
//     if(true){
//         console.log(a);
//         let a = 40;
//     }
// }

test()

function test(){
    console.log('hi')
}

console.log(test)

console.log(printName())
printName() //kya milega  i will get type error printName is not a function
var printName = () => console.log('ritesh')



//NOTE JS-INTRO .....
//NOTE DATA TYPES  (NON PRIMITIVE __ ARRAY OR OBJECT).....
//NOTE KEYWORDS.....
//NOTE OPERATORS.....
//NOTE CONDITIONAL .....
//NOTE TERNARY , SWITCH CASE ...
//NOTE LOOPS......
//NOTE FUNCTIONS.....
//NOTE SCOPE.....
//NOTE HOISTING.....