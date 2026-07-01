const p = document.getElementById('para1');

console.log(p.id);
console.log(p.className);

// p.className = 'all_para';

// p.id =

console.log(p.classList);

p.classList.add('container');
p.classList.add('card');

const span = document.getElementById('status_user');
const content = span.textContent;
console.log(span.classList.contains('active'));
if (content === 'Online') {
  //   span.classList.add('active');
  span.style.color = 'green';
} else {
  span.classList.remove('active');
}

console.log(span.style);

// span.style.backgroundColor= 'blue'
// span.style.color =
// span.style.padingTOp

//NOTE EVENTS :::: (INTERACTION)

//EVENTS ==> JO USER ACTION LETA HAIN IN THE WEBPAGE ::

function onClickHandler() {
  document.body.style.backgroundColor = 'red';
}

//NOTE event handler runs when click event fires on button increment :::::
function handleIncrement() {
  const p = document.getElementById('count');
  let count = Number(p.innerText);

  console.log(count);
  const newUpdateCount = count + 1;
  if (newUpdateCount > 0) {
    document.getElementById('decrement').disabled = false;
  }
  p.innerText = newUpdateCount;
}

//decrement k andr agar count == 0 mile to apko decrement ka button disable krna hain;
function handleDecrement() {
  const p = document.getElementById('count');
  const decrementBtn = document.getElementById('decrement');
  let count = Number(p.innerText); //1 //2
  let updateCount = count - 1; //0 //1
  if (updateCount === 0) {
    decrementBtn.disabled = true;
    p.innerText = updateCount;
  } else {
    p.innerText = updateCount;
  }
}


