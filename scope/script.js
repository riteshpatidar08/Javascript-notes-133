//NOTE SCOPE

//accessibility

//Globe Scope , Block scope , function scope (local scope) ;

let a = 10; //global scope
let c = 20;

if (true) {
  let x = 20;
  const y = 30;
  console.log(x, y);
  // var z = 40 ; var keywords value gets leaked in the outer scope
}

function test() {
  console.log(a, c);
  var collegeName = 'JECRC'; //function scope
}

test();
// console.log(collegeName);

let tech = 'ReactJS';
let language = 'python';
{
  let tech = 'JS';

  {
    let tech = 'HTML';
    console.log(language);
  }
  tech = 'CSS';
  console.log(tech);
}
console.log(tech);

// for(let i = 1 ; i <= 4 ; i++){

//     for(let j = 1 ; j <= 4 ; j++){
//    let star = '*' ;
//     }
//     console.log(star)
// }

//NOTE what is scope , block scope vs global scope vs function scope, lexical scope , scope chaining

function Outer() {
  const a = 10;
  function Inner() {
    console.log(a); //a will be accessed from its sorrounding scope
  }
  Inner();
}

Outer();
