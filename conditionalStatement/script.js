//note conditional Statement ;
let user = 'aman';

// if(condition){

// }else if(condtion){

// }else if(){

// }else {

// }

//NOTE interaction function ;
// alert , confirm , prompt

// alert('please fill the email field')
// const firstname = prompt('Enter you name') ;
// console.log(firstname) ;

// const  hasYouKnowJs = confirm("you know js ?");
// console.log(hasYouKnowJs)
let userName;

if (userName === 'user@123') {
  console.log('user name correct');
} else if (userName === 'user@555') {
  console.log(userName + ' ' + 'is' + ' ' + 'correct');
} else {
  console.log('please enter correct username');
}

//NOTE template string
let productTitle = 'Pepe Denim Shirt';
let amount = 1500;
console.log(
  `You have Successfully purchased ${productTitle} of amount Rs. ${amount} `
);

//NOTE takes a number input through the prompt and check its data type if it is a string convert to number ;

// const a = Number(prompt('Enter a number')) ;
// console.log(a*a);

// a === 10 {

// }

let letter = 'Z';

if (
  letter === 'A' ||
  letter === 'E' ||
  letter === 'I' ||
  letter === 'O' ||
  letter === 'U'
) {
  console.log('found vowel');
} else {
  console.log('no vowels found');
}

//NOTE  card insert

let isCardInserted = true;
let pin = 1234;
let withDrawAmount = 2000;
let currentBalance = 1000;

if (isCardInserted) {
  if (pin === 1234) {
    if (currentBalance > withDrawAmount) {
      console.log(`Rs. ${withDrawAmount} debited from you account`);
    } else {
      console.log('Insuffient Balance');
    }
  } else {
    console.log('Please Enter Correct Pin');
  }
} else {
  console.log('Please insert the card');
}

//shorter one line syntax ;
if (true) console.log('hello');

//NOTE ternary operator  ;

//version if else (use this )
// condition ? when condition is true  : when condition is false

//nested syntax in ternary operator
isCardInserted
  ? pin === 1234
    ? console.log('correct pin')
    : console.log('incorrect pin')
  : console.log('please insert card');

//   else if

// let userName;

// if (userName === 'user@123') {
//   console.log('user name correct');
// } else if (userName === 'user@555') {
//   console.log(userName + ' ' + 'is' + ' ' + 'correct');
// } else {
//   console.log('please enter correct username');
// }

//if else if else version in ternary
let email = 'tes@gmail.com';

email === 'ritesh@gmail.com'
  ? console.log(`${email} verified ✔️`)
  : email === 'test@gmail.com'
  ? console.log(`${email} verified ✔️`)
  : console.log('no matching mail found');

//switch case

let number = 6;

switch (number) {
  case 1:
    console.log('one');
    break;
  case 2:
    console.log('two');
    break;
  case 3:
    console.log('three');
    break;
  default:
    console.log('no matched number found');
}

const randomNumber = 7;

switch (randomNumber) {
  case 2:
  case 4:
  case 6:
  case 8:
  case 10:
    console.log('even numbers');
    break;
  case 1:
  case 3:
  case 5:
  case 7:
  case 9:
    console.log('odd number');
    break;
  default:
    console.log('give me a number in between 1 to 10');
}

const marks = 91;
// b > 50 ; console.log (b is greater than 50)
// b > 90 ; console.log(b is greater than 90)
// b >25 ; console.log(b is greater 25)
switch (true) {
  case marks > 90:
    console.log('A');
    break;
  case marks > 50:
    console.log('C');
    break;
}

//nested switch case :

// i am ecommerce
// restaurant

let foodCategory = 'fastFood';
let drinkItem = 'tea';
let foodItem = 'burger';

switch (foodCategory) {
  case 'drinks':
    switch (drinkItem) {
      case 'tea':
        console.log(`you have placed a order for ${drinkItem}`);
        break;
      case 'coffee':
        console.log(`you have placed a order for ${drinkItem}`);
      default:
        console.log('item not found');
    }

    break;
  case 'fastFood':
    switch (foodItem) {
      case 'burger':
        console.log('burger');
        break;
      case 'sandwich':
        console.log('sandwich');
        break;
    }

    break;
}

//NOTE products :

