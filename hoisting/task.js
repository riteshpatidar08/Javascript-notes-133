

// sum(); //output //error of initialization
// let sum = (a, b) => a + b;

//find the syntax error in this code

// let substract = (a,b) =>  {
//     return a - b ;
// }

function Outer() {
  function InnerOne() {
    const b = 1000;
    // console.log(a); //refenrence 
    function InnerTwo() {
    //   console.log(b); //read the value from lexical scope
      console.log(a);  //cannot access before initialization
      const a = 40; 
    }
    InnerTwo();
  }

  InnerOne();
}

Outer() ;





//NOTE refactor 

const multiply  = (a) => {
    const b = 4 ;
    return a*a*b
}

// const multiply = a => a*a //refactor version