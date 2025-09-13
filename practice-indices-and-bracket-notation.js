// Task 1: Create a multi-dimensional array
let library = [
  ["Book A", "Book B", "Book C"],   // Shelf 1
  ["Movie D", "Movie E", "Movie F"],// Shelf 2
  ["Book G", "Movie H", "Book I"]   // Shelf 3
];

// Task 2: Access and log all elements with bracket notation + numbers
console.log(library[0][0]); // Book A
console.log(library[0][1]); // Book B
console.log(library[0][2]); // Book C
console.log(library[1][0]); // Movie D
console.log(library[1][1]); // Movie E
console.log(library[1][2]); // Movie F
console.log(library[2][0]); // Book G
console.log(library[2][1]); // Movie H
console.log(library[2][2]); // Book I

// Task 3: Access and log using variables as indices
let row = 0;
let item = 1;
console.log(library[row][item]); // Book B

row = 2;
item = 0;
console.log(library[row][item]); // Book G

// Task 4: Loop that prints all items on the second shelf
for (let i = 0; i < library[1].length; i++) {
  console.log(library[1][i]);
}
