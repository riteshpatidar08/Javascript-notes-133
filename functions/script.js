// let n = 10;
// for (let i = 1; i <= n; i++) {
//   for (let j = 1; j <= n; j++) {
//     document.write('*');
//   }
//   document.write('<br>');
// }

let a = 10;
let b = 10;
console.log(a + b);
//reusablibilty of code ;

//NOTE  function declaration
function sum(a, b) {
  return a + b;
}

const twonumbesAdditon = sum(1, 2);
console.log(twonumbesAdditon);
sum(10, 10);
sum(50, 10);

//NOTE  argument == real values  jo paramter main jakar save hogi
//NOTE check if a target element exist in an array  targetEl(arr,5)
//NOTE create a function which gives me largest element in an array ;

// if(arr[i] === target){
//     return true
// }
let printName = 45;
//we can call the function declaration before declaring the  function
// printName() ; //type error  //reference error wo variable file ya current scope available nhi hoga

console.log(printName);

// console.log(multiply());
//NOTE Uncaught ReferenceError: Cannot access 'multiply' before initialization (give the error)

//NOTE expression
let multiply = function (a, b) {
  return a * b;
};

// multiply()

//NOTE arrow function (imp)

let substract = (a, b) => {
  return a - b;
};

//agar arrow function single paramter accept kare
const printNamee = (name) => {
  return name;
};

//agar function ki body main kewal ek statement ho
//imp (remember)
const square = (a) => a * a;
console.log('square output', square(5));

//NOTE function declaration vs function expression vs arrow function

//paramters
//arguments
//function declaration vs function expression vs arrow function

//TYPE ERROR
//REFERENCE ERROR

let printDetails = (firstName, city, address) => {
  console.log(firstName, city, address);
};

printDetails('Rahul', 'Jaipur', '219 himmatnagar');

//NOTE Higher order function and callback ;

function printCollegeDetails(callback) {
  console.log(callback) ;
  callback()
}

//NOTE it will accept another function as an argument ;

function myCollege() {
  console.log(
    'my name is rahul , i lived in jaipur , i am pursuing btech from git college'
  );
}

printCollegeDetails(myCollege);

//NOTE issa koi function jisne as an argument kisi aur function ko accept kiya ho
//higher order function ==>  printCollegeDetails

//NOTE aur jisko pass kiya gaaya aur wo kisi higher order function k through call hua ho usko bolenge ==>> callback function
//callback function ===> my college

// 2-3 example 

function parent(callback , name){
callback()
}

//NOTE function declaration callback function
parent(function(){
  console.log('hi i am callback functin called by parent function')
}, 'ritesh')

//NOTE arrow function
parent(()=>{
  console.log('hi this is a arrow variation callback function')
})

//trick ==>       () => {}



// el > 5 //false
// 

//callback function  ????? 
//higher order function ????
