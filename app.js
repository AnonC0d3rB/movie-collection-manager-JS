const {
    addMovie,
    searchMovies,
    filterMovies,
    sortByRating
} = require("./movies");


const {
    displayMovies
} = require("./utils");



console.log("MOVIE DATABASE");


addMovie(
    "Avatar",
    "Fantasy",
    8,
    true
);


console.log("\nAll Movies:");

displayMovies(require("./movies").movies);



console.log("\nSearch:");

let results = searchMovies("avatar");

displayMovies(results);



console.log("\nHighest Rated:");

displayMovies(sortByRating());
