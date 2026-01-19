import React, { useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";

function App() {
    const [movies, setMovies] = useState([{
            title: "Inception",
            description: "A mind-bending thriller by Christopher Nolan.",
            posterURL: "https://m.media-amazon.com/images/I/51v5ZpFyaFL._AC_.jpg",
            rating: 5,
        },
        {
            title: "The Matrix",
            description: "A computer hacker learns about the true nature of reality.",
            posterURL: "https://m.media-amazon.com/images/I/51EG732BV3L.jpg",
            rating: 4,
        },
    ]);

    const [filterTitle, setFilterTitle] = useState("");
    const [filterRating, setFilterRating] = useState(0);

    const addMovie = (newMovie) => {
        setMovies([...movies, newMovie]);
    };

    const filteredMovies = movies.filter(
        (movie) =>
        movie.title.toLowerCase().includes(filterTitle.toLowerCase()) &&
        movie.rating >= filterRating,
    );

    return ( <
        div className = "App" >
        <
        h1 > My Movie App🎬 < /h1> <
        Filter setFilterTitle = { setFilterTitle }
        setFilterRating = { setFilterRating }
        addMovie = { addMovie }
        /> <
        MovieList movies = { filteredMovies }
        /> <
        /div>
    );
}

export default App;