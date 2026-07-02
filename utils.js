function displayMovie(movie){

    console.log(`
    ${movie.title}
    Genre: ${movie.genre}
    Rating: ${movie.rating}/10
    Watched: ${movie.watched ? "Yes" : "No"}
    `)

}


function displayMovies(list){

    list.forEach(movie=>{
        displayMovie(movie)
    })

}


module.exports = {
    displayMovie,
    displayMovies
}