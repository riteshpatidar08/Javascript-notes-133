//increasing traingle

for (let i = 1; i <= 5; i++) {
  let star = '';
  for (let j = 1; j <= i; j++) {
    star += '*';
  }
  console.log(star);
}

console.log(`                       `);

//decreasing traingle
for (let i = 1; i <= 5; i++) {
  let star = '';
  for (let j = i; j <= 5; j++) {
    star += '*';
  }
  console.log(star);
}

//left traingle
for (let i = 1; i <= 5; i++) {
  let star = '';

  for (let j = 1; j <= i; j++) {
    star += ' ';
  }

  for (let j = i; j <= 5; j++) {
    star += '*';
  }
  console.log(star);
}

// right traingle

// while and for difference
let i = 0;
while (i <= 4) {
  console.log(i);
  i++;
}

//sum //even //odd /array iteration //reverse array iteration

//NOTE palindrome number ;

// 121 => 121 palindrome number ;

let number = 123;
let newNumber = number;
let reverseNumber = 0;

while (number > 0) {
  let digit = 0;
  //1st step get the last digit
  digit = number % 10;
  reverseNumber = reverseNumber * 10 + digit;
  number = (number - digit) / 10;
  console.log(reverseNumber);
}

if (newNumber === reverseNumber) {
  console.log('number is palindrome');
} else {
  console.log('number is not palindrome');
}
// console.log(number);
// console.log(reverseNumber);
// digit = 1
// reverseNumber = 0 * 10 + 1 ; 1
// number = 121/10 => 12

// digit = 2
// reverseNumber = 1 * 10 + 2 => 12

// digit = 1 ;
// reverseNumber = 12 * 10+ 1 => 1

//palindrome
//sum of digit
//count  digit
//largest digit
//smallest digit
//armstrong number

// digit / number => 0 - 9

//do while ;

let k = 0;

do {
  console.log(k);
  k++;
} while (k <= 10);

//login example

// let password;

// do {
//   password = prompt('enter you password');
//   console.log(password);
// } while (password !== 'ritesh@123');

// console.log('you are logged in');

// for in  , for of

const arr = [1, 2, 3, 4, 5];

for (let index in arr) {
  console.log(index);
}

//for of
for (let el of arr) {
  console.log(el);
}

const details = {
  name: 'shubham',
  email: 'shubham@gmail.com',
};
//for of
// name : shubham
// email  : shubham@gmail.com



// 153 => 1 power 3 + 5 power 3 + 3 power 3 => 153

// sum = sum + (digit ** 3)

//prime number
//fibonaci series
//factorial 