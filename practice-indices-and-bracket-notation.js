// Task 1: create multidimensional array with 9 books
let bookShelf = [
    ["Twilight", "New Moon", "Eclipse", "Breaking Dawn"],
    ["Slaughterhouse-five", "Cat's Cradle"],
    ["The Year of Magical Thinking", "Play It as It Lays", "Slouching Towards Bethlehem"]
];

// Task 2: access and log all books using bracket notation
console.log(`Book titles:
${bookShelf[0][0]}
${bookShelf[0][1]}
${bookShelf[0][2]}
${bookShelf[0][3]}
${bookShelf[1][0]}
${bookShelf[1][1]}
${bookShelf[2][0]}
${bookShelf[2][1]}
${bookShelf[2][2]}`
);

// Task 3: 
for (let row = 0; row < bookShelf.length; row++) {
    for (let item = 0; item < bookShelf[row].length; item++) {
        console.log(bookShelf[row][item]);
    }
};

// Task 4: loop through and log all books on the second shelf
for (book of bookShelf[1]) {
    console.log(book);
};