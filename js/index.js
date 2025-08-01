const library = [
  {
    id: "0001",
    book: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    year: 1925,
    rating: 4.2,
    genre: "Classic Literature",
    borrowed: true,
    borowersName: "John Smith",
    dueDate: "2023-07-18", // past date
    borrowCount: 13,
  },
  {
    id: "0002",
    book: "To Kill a Mockingbird",
    author: "Harper Lee",
    year: 1960,
    rating: 4.3,
    genre: "Southern Gothic",
    borrowed: false,
    borowersName: "",
    dueDate: "",
    borrowCount: 7,
  },
  {
    id: "0003",
    book: "1984",
    author: "George Orwell",
    year: 1949,
    rating: 4.5,
    genre: "Dystopian",
    borrowed: true,
    borowersName: "Emily Johnson",
    dueDate: "2025-07-25",
    borrowCount: 19,
  },
  {
    id: "0004",
    book: "Pride and Prejudice",
    author: "Jane Austen",
    year: 1813,
    rating: 4.0,
    genre: "Romance",
    borrowed: false,
    borowersName: "",
    dueDate: "",
    borrowCount: 2,
  },
  {
    id: "0005",
    book: "The Hobbit",
    author: "J.R.R. Tolkien",
    year: 1937,
    rating: 4.7,
    genre: "Fantasy",
    borrowed: true,
    borowersName: "Michael Brown",
    dueDate: "2025-05-24", // past date
    borrowCount: 15,
  },
  {
    id: "0006",
    book: "The Catcher in the Rye",
    author: "J.D. Salinger",
    year: 1951,
    rating: 3.8,
    genre: "Coming-of-Age",
    borrowed: false,
    borowersName: "",
    dueDate: "",
    borrowCount: 8,
  },
  {
    id: "0007",
    book: "Animal Farm",
    author: "George Orwell",
    year: 1945,
    rating: 4.4,
    genre: "Political Satire",
    borrowed: true,
    borowersName: "Sarah Williams",
    dueDate: "2023-12-20", // past date
    borrowCount: 11,
  },
  {
    id: "0008",
    book: "Brave New World",
    author: "Aldous Huxley",
    year: 1932,
    rating: 4.1,
    genre: "Science Fiction",
    borrowed: false,
    borowersName: "",
    dueDate: "",
    borrowCount: 4,
  },
  {
    id: "0009",
    book: "The Lord of the Rings",
    author: "J.R.R. Tolkien",
    year: 1954,
    rating: 4.8,
    genre: "Fantasy",
    borrowed: true,
    borowersName: "David Miller",
    dueDate: "2025-07-20",
    borrowCount: 17,
  },
  {
    id: "0010",
    book: "Fahrenheit 451",
    author: "Ray Bradbury",
    year: 1953,
    rating: 4.0,
    genre: "Dystopian",
    borrowed: false,
    borowersName: "",
    dueDate: "",
    borrowCount: 6,
  },
  {
    id: "0011",
    book: "Moby-Dick",
    author: "Herman Melville",
    year: 1851,
    rating: 3.9,
    genre: "Adventure",
    borrowed: true,
    borowersName: "Jessica Davis",
    dueDate: "2025-07-22",
    borrowCount: 10,
  },
  {
    id: "0012",
    book: "War and Peace",
    author: "Leo Tolstoy",
    year: 1869,
    rating: 4.2,
    genre: "Historical Fiction",
    borrowed: false,
    borowersName: "",
    dueDate: "",
    borrowCount: 3,
  },
  {
    id: "0013",
    book: "The Odyssey",
    author: "Homer",
    year: -800, // Approximate!
    rating: 4.3,
    genre: "Epic Poetry",
    borrowed: true,
    borowersName: "Robert Wilson",
    dueDate: "2024-03-15", // past date
    borrowCount: 18,
  },
  {
    id: "0014",
    book: "Crime and Punishment",
    author: "Fyodor Dostoevsky",
    year: 1866,
    rating: 4.4,
    genre: "Psychological Fiction",
    borrowed: false,
    borowersName: "",
    dueDate: "",
    borrowCount: 5,
  },
  {
    id: "0015",
    book: "The Brothers Karamazov",
    author: "Fyodor Dostoevsky",
    year: 1880,
    rating: 4.6,
    genre: "Philosophical Fiction",
    borrowed: true,
    borowersName: "Lisa Taylor",
    dueDate: "2025-07-22",
    borrowCount: 14,
  },
  {
    id: "0016",
    book: "Wuthering Heights",
    author: "Emily Brontë",
    year: 1847,
    rating: 3.9,
    genre: "Gothic Fiction",
    borrowed: false,
    borowersName: "",
    dueDate: "",
    borrowCount: 9,
  },
  {
    id: "0017",
    book: "Jane Eyre",
    author: "Charlotte Brontë",
    year: 1847,
    rating: 4.2,
    genre: "Gothic Romance",
    borrowed: true,
    borowersName: "Thomas Anderson",
    dueDate: "2025-07-22",
    borrowCount: 12,
  },
  {
    id: "0018",
    book: "Great Expectations",
    author: "Charles Dickens",
    year: 1861,
    rating: 3.9,
    genre: "Bildungsroman",
    borrowed: false,
    borowersName: "",
    dueDate: "",
    borrowCount: 1,
  },
  {
    id: "0019",
    book: "Don Quixote",
    author: "Miguel de Cervantes",
    year: 1605,
    rating: 4.1,
    genre: "Satire",
    borrowed: true,
    borowersName: "Amanda Martinez",
    dueDate: "2025-07-19",
    borrowCount: 16,
  },
  {
    id: "0020",
    book: "The Divine Comedy",
    author: "Dante Alighieri",
    year: 1320,
    rating: 4.5,
    genre: "Epic Poetry",
    borrowed: false,
    borowersName: "",
    dueDate: "",
    borrowCount: 7,
  },
  {
    id: "0021",
    book: "bashi achuki",
    author: "Emily Brontë",
    year: 1847,
    rating: 3.9,
    genre: "Gothic Fiction",
    borrowed: false,
    borowersName: "",
    dueDate: "",
    borrowCount: 9,
  },
];

const users = [
  {
    userId: "user1",
    name: "John Smith",
    borrowedBooks: ["0001"],
    previouslyBorrowed: ["0001", "0004", "0016"],
    totalBorrows: 13,
    penalPoints: 10,
    overdue: false,
    preferredGenres: ["Classic Literature", "Romance", "Gothic Fiction"],
  },
  {
    userId: "user2",
    name: "Emily Johnson",
    borrowedBooks: ["0003"],
    previouslyBorrowed: ["0003", "0010", "0019", "0002"],
    totalBorrows: 19,
    penalPoints: 20,
    overdue: false,
    preferredGenres: ["Dystopian", "Southern Gothic"],
  },
  {
    userId: "user3",
    name: "Michael Brown",
    borrowedBooks: ["0005"],
    previouslyBorrowed: ["0005", "0009", "0020", "0006"],
    totalBorrows: 15,
    penalPoints: 30,
    overdue: false,
    preferredGenres: ["Fantasy", "Coming-of-Age"],
  },
  {
    userId: "user4",
    name: "Sarah Williams",
    borrowedBooks: ["0007"],
    previouslyBorrowed: ["0007", "0003", "0015", "0008"],
    totalBorrows: 11,
    penalPoints: 40,
    overdue: false,
    preferredGenres: ["Political Satire", "Dystopian", "Science Fiction"],
  },
  {
    userId: "user5",
    name: "David Miller",
    borrowedBooks: ["0009"],
    previouslyBorrowed: ["0009", "0005", "0013", "0010"],
    totalBorrows: 17,
    penalPoints: 50,
    overdue: false,
    preferredGenres: ["Fantasy", "Adventure", "Epic Poetry"],
  },
  {
    userId: "user6",
    name: "Jessica Davis",
    borrowedBooks: ["0011"],
    previouslyBorrowed: ["0011", "0012", "0017", "0014"],
    totalBorrows: 10,
    penalPoints: 50,
    overdue: false,
    preferredGenres: ["Adventure", "Historical Fiction", "Gothic Romance"],
  },
  {
    userId: "user7",
    name: "Robert Wilson",
    borrowedBooks: ["0013"],
    previouslyBorrowed: ["0013", "0001", "0019", "0016"],
    totalBorrows: 18,
    penalPoints: 30,
    overdue: false,
    preferredGenres: ["Epic Poetry", "Classic Literature", "Satire"],
  },
  {
    userId: "user8",
    name: "Lisa Taylor",
    borrowedBooks: ["0015"],
    previouslyBorrowed: ["0015", "0014", "0017", "0018"],
    totalBorrows: 14,
    penalPoints: 10,
    overdue: false,
    preferredGenres: [
      "Philosophical Fiction",
      "Psychological Fiction",
      "Bildungsroman",
    ],
  },
  {
    userId: "user9",
    name: "Thomas Anderson",
    borrowedBooks: ["0017"],
    previouslyBorrowed: ["0017", "0016", "0018", "0004"],
    totalBorrows: 12,
    penalPoints: 20,
    overdue: false,
    preferredGenres: ["Gothic Romance", "Gothic Fiction", "Romance"],
  },
  {
    userId: "user10",
    name: "Amanda Martinez",
    borrowedBooks: ["0019"],
    previouslyBorrowed: ["0019", "0008", "0012", "0002"],
    totalBorrows: 16,
    penalPoints: 40,
    overdue: false,
    preferredGenres: ["Satire", "Science Fiction", "Southern Gothic"],
  },
];

function addBook(name, genre) {
  const bookId = Math.floor(Math.random() * 1000);

  const newBook = {
    id: `${bookId}`,
    book: name,
    author: "Dante Alighieri",
    year: 1320,
    rating: 4.5,
    genre: genre,
    borrowed: false,
    borowersName: "",
    dueDate: "",
    timesBorrowed: 0,
  };

  library.push(newBook);

}

function borrowBook(userName, bookId) {
  const book = library.find((book) => book.id === bookId);
  const user = users.find((user) => user.name === userName);
  if (!book) {
    console.error("Book not found.");
    return;
  } else if (book.borrowed === false) {
    let date = new Date();
    date.setDate(date.getDate() + 14);

    user.borrowedBooks.push(bookId);
    book.borrowed = true;
    book.borowersName = userName;
    book.dueDate = date.toISOString().substring(0, 10);
    book.borrowCount += 1;

  } else {
    console.error("Book is already borrowed.");
    return;
  }
}

function returnBook(userName, bookId) {
  const book = library.find((book) => book.id === bookId);

  if (book.borrowed) {
    let user = users.find((user) => user.name === userName);
    let date = new Date();
    let dueDate = new Date(book.dueDate);
    user.borrowedBooks.forEach((book, index) => {
      if (book === bookId) {
        user.borrowedBooks.splice(index, 1);
      }
    });
    if (date > dueDate) {
      user.penalPoints += 10;
    }

    book.borrowed = false;
    book.borowersName = "";
    book.dueDate = "";
  }
}

function searchBooksBy(param, value) {
  let filteredLibrary;
  switch (param) {
    case "author":
      if (typeof value === "string") {
        filteredLibrary = library.filter((book) => book.author.toLowerCase() === value.toLowerCase());
        if (filteredLibrary.length === 0) {
          console.error("books not found");
        }
      } else {
        console.error(
          "please enter name as string format correct name for book"
        );
      }
      break;
    case "genre":
      if (typeof value === "string") {
        filteredLibrary = library.filter((book) => book.genre.toLowerCase() === value.toLowerCase());
        if (filteredLibrary.length === 0) {
          console.error("books not found");
        }
      } else {
        console.error(
          "please enter name as string format correct name for author"
        );
      }
      break;
    case "rating":
      if (typeof value === "number") {
        filteredLibrary = library.filter((book) => book.rating >= value);
        if (filteredLibrary.length === 0) {
          console.error("books not found");
        }
      } else {
        console.error("please enter rating as number");
      }
      break;
    case "year":
      if (value.condition === "after") {
        filteredLibrary = library.filter((book) => book.year > value.year);
      } else if (value.condition === "before") {
        filteredLibrary = library.filter((book) => book.year < value.year);
      } else {
        console.error(
          "'value' must be object of type {condition: 'before' or 'after', year: number}"
        );
      }
      break;
    default:
      console.error(
        'Invalid parameter! Please enter "author, name, gerne, rating, year"'
      );
      break;
  }

  return filteredLibrary;
}

function getTopRatedBooks(limit) {
  let sortedByRating = [...library]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);

  return sortedByRating;
}

function getMostPopularBooks(limit) {
  let mostPopular = [...library]
    .sort((a, b) => b.borrowCount - a.borrowCount)
    .splice(0, limit);

  return mostPopular;
}

function checkOverdueUsers() {
  let overdueBooks = library.filter(
    (book) => new Date(book.dueDate) < new Date()
  );
  let overdueUsers = overdueBooks.map((book) => {
    return {
      userName: book.borowersName,
      days: Math.floor(
        (new Date() - new Date(book.dueDate)) / (1000 * 60 * 60 * 24)
      ),
    };
  });
  return overdueUsers;
}

function recommendBooks(userName) {
  const user = users.find((user) => user.name === userName);
  const recomendedBooks = library.filter((book) => {
    if (
      user.preferredGenres.includes(book.genre) &&
      !user.previouslyBorrowed.includes(book.id)
    ) {
      return book;
    }
  });

  return recomendedBooks;
}

function removeBook(id) {
  const book = library.find((book) => book.id === id);

  const index = library.indexOf(book);
  if (book.borrowed === false) {
    library.splice(index, 1);
  }else {
    console.error("Book is borrowed");
    return;
  }
}

function printUserSummary(userName) {
  const user = users.find((user) => user.name === userName);

  const overdueBooks = user.borrowedBooks.filter((bookId) => {
    let book = library.find((book) => book.id === bookId);
    if (new Date(book.dueDate) < new Date()) {
      return true;
    }
    
    return false;
  });
  const overdueBookNames = overdueBooks.map((bookId) => {
    const book = library.find((book) => book.id === bookId);
    return book.book;
  }).join(", ");

  const borrowedOverdueBooks = library.filter((book) =>
    overdueBooks.includes(book.id)
);

  console.log(`currently user, ${user.name}, has ${overdueBooks.length} overdue book(s), ${overdueBookNames} total penality points: ${user.penalPoints}`);
  return borrowedOverdueBooks;
}
  

