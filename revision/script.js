// What is a Document ?
// document is a html file
//when browers process this file the document will convert into a treee like structure (edge , node) which is called dom tree
//node == element  (each node as an object represent hoga)
// What is an object ?

// dom manipulation :
// select krna
// read karna ya update karna
//create
//remove

const h1 = document.getElementById('heading');
console.log(h1);

const paragraphs = document.getElementsByTagName('p');

console.log(paragraphs);

const newParas = [...paragraphs];
console.log(newParas);

const card = document.querySelector('.card');
console.log(card);

const cards = document.querySelectorAll('.card');

console.log(cards);

//select

const list = document.getElementById('list');
const li = document.createElement('li');
li.textContent = 'LG AC';
const secondLi = document.createElement('li');
secondLi.textContent = 'SAMSUNG AC';

{
  /* <li>AC</li> */
}

['LG AC', 'SAMSUNG AC', 'LLYOD AC', 'DAIKIN AC'].forEach((item) => {
  const li = document.createElement('li');
  li.textContent = item;
  list.appendChild(li);
});

// list.append(li, secondLi)
