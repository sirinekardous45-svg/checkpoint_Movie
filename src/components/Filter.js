import React, { useState } from "react";
import "./Filter.css";

function Filter({ setFilterTitle, setFilterRating, addMovie }) {
    const [newMovie, setNewMovie] = useState({
        title: "",
        description: "",
        posterURL: "",
        rating: 0,
    });

    const handleChange = (e) => {
        setNewMovie({...newMovie, [e.target.name]: e.target.value });
    };

    const handleAdd = () => {
        addMovie({...newMovie, rating: Number(newMovie.rating) });
        setNewMovie({ title: "", description: "", posterURL: "", rating: 0 });
    };

    return ( <
        div className = "filter-container" >
        <
        input type = "text"
        placeholder = "Search by title"
        onChange = {
            (e) => setFilterTitle(e.target.value) }
        /> <
        input type = "number"
        placeholder = "Minimum rating"
        min = "0"
        max = "5"
        onChange = {
            (e) => setFilterRating(Number(e.target.value)) }
        /> <
        input type = "text"
        name = "title"
        placeholder = "New movie title"
        value = { newMovie.title }
        onChange = { handleChange }
        /> <
        input type = "text"
        name = "description"
        placeholder = "Description"
        value = { newMovie.description }
        onChange = { handleChange }
        /> <
        input type = "text"
        name = "posterURL"
        placeholder = "Poster URL"
        value = { newMovie.posterURL }
        onChange = { handleChange }
        /> <
        input type = "number"
        name = "rating"
        placeholder = "Rating"
        min = "0"
        max = "5"
        value = { newMovie.rating }
        onChange = { handleChange }
        /> <
        button onClick = { handleAdd } > Add Movie < /button> <
        /div>
    );
}

export default Filter;