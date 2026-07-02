const movies = [
    {
        id:1,
        title:"Interstellar",
        genre:"Sci-Fi",
        rating:9,
        watched:true
    },
    {
        id:2,
        title:"The Batman",
        genre:"Action",
        rating:8,
        watched:false
    }
];


function addMovie(title, genre, rating, watched){

    const movie = {
        id: movies.length + 1,
        title,
        genre,
        rating,
        watched
    }

    movies.push(movie);

}


function searchMovies(keyword){

    return movies.filter(movie =>
        movie.title.toLowerCase()
        .includes(keyword.toLowerCase())
    );

}


function filterMovies(option){

    switch(option){

        case "watched":
            return movies.filter(movie => movie.watched);

        case "unwatched":
            return movies.filter(movie => !movie.watched);

        case "rating":
            return movies.filter(movie => movie.rating > 8);

        default:
            return movies;
    }

}


function sortByRating(){

    return movies.sort((a,b)=>
        b.rating - a.rating
    );

}


module.exports = {
    movies,
    addMovie,
    searchMovies,
    filterMovies,
    sortByRating
}