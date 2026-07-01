//create an element using javascript

//creating a h1 element using createElement
// const headingEl = document.createElement('h1');
// console.log(headingEl);
//adding content to h1
// headingEl.textContent = 'content';
// console.log(headingEl);

// const para = document.createElement('p');
// para.textContent = 'this is paragraph';

//appendChild add only 1 child at once
// document.body.appendChild(para);
//showing h1 in the body tag
// document.body.appendChild(headingEl)

// document.body.append(headingEl, para);
//-------------------------------------------------------------------------

// const data = {
//   headers: ['Name', 'Email', 'Age'],
//   userData: [
//     { name: 'Rohit', email: 'rohit@gmail.com', age: 24 },
//     {
//       name: 'Rohan',
//       email: 'rohan@gmail.com',
//       age: 23,
//     },
//   ],
// };

//NOTE TASK ;
//1.Create a table tag using createElement.
// const table = document.createElement('table');
// table.id = 'user_table';
// document.body.appendChild(table);

// const thead = document.createElement('thead');
// const tbody = document.createElement('tbody');
// const tfoot = document.createElement('tfoot');

//select the table
// const userTable = document.getElementById('user_table');
// const tr = document.createElement('tr');

// data.headers.forEach((header) => {
//   const th = document.createElement('th');
//   th.innerText = header;
//   tr.appendChild(th);
// });

// thead.appendChild(tr);
// userTable.append(thead, tbody, tfoot);

//2.append the table in the body.
//3.create thead , tbody , tfoot append them in the table.

{
  /* <table>
<thead>
<tr>
    <th>Name</th>
    <th>Email</th>
    <th>Age</th>
</tr>
</thead>
</table> */
}

const p = document.createElement('p');
p.textContent = 'helloooo';

const container = document.getElementById('container');
const heading = document.getElementById('heading');

//NOTE parent k through
// container.removeChild(heading);

//NOTE element specific
heading.remove();
// container.remove();

// container.prepend(p)
// container.before(p) ;
container.after(p);

//to add an element
//append ;
//appendChild ;
//prepand ;
//before ;
//after ;

//to remove element
//remove()
//removeChild()
