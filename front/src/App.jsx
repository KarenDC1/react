import "./App.css";
import { useState, useEffect } from "react";
import Axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

import Table from "./components/Table";
import Form from "./components/Form";

function App() {
  const [title, setTitle] = useState("");
  const [gender, setGender] = useState("");
  const [stock, setStock] = useState();
  const [rentalPrice, setRentalPrice] = useState();
  const [id, setId] = useState();

  const [count, setCount] = useState(0);

  const [updateMovie, setUpdateMovie] = useState(false);
  const [moviesList, setMoviesList] = useState([]);

  const add = () => {
    Axios.post("http://localhost:3001/create", {
      title: title,
      gender: gender,
      stock: stock,
      rentalPrice: rentalPrice,
    }).then(() => {
      getMovies();
      clearFields();
      alert("Movie successfully registered.");
    });
  };

  const editMovie = (id) => {
    Axios.patch(`http://localhost:3001/update/${id}`, {
      title: title,
      gender: gender,
      stock: stock,
      rentalPrice: rentalPrice,
    }).then(() => {
      getMovies();
      clearFields();
      alert("Movie successfully updated.");
    });
  };

  const update = (val) => {
    setUpdateMovie(true);
    setTitle(val.title);
    setGender(val.gender);
    setStock(val.stock);
    setRentalPrice(val.rentalPrice);
    setId(val.id);
  };

  const deleteMovie = (id) => {
    Axios.delete(`http://localhost:3001/delete/${id}`).then(() => {
      getMovies();
      clearFields();
      alert("Movie successfully deleted.");
    });
  };

  const getMovies = () => {
    Axios.get("http://localhost:3001/movies").then((res) => {
      setMoviesList(res.data);
    });
  };

  useEffect(() => {
    getMovies();
    console.log("Hola desde useEffect");
  }, []);

  return (
    <div className="container-fluid">
      <Form
        id={id}
        title={title}
        gender={gender}
        stock={stock}
        rentalPrice={rentalPrice}
        setTitle={setTitle}
        setGender={setGender}
        setStock={setStock}
        setRentalPrice={setRentalPrice}
        add={add}
        updateMovie={updateMovie}
        editMovie={editMovie}
      />
      <Table data={moviesList} deleteMovie={deleteMovie} update={update} />
    </div>
  );
}

export default App;
