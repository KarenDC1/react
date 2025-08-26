import React from "react";

function Form(props) {
  const clearFields = () => {
    props.setUpdateMovie(false);
    props.setTitle("");
    props.setGender("");
    props.setStock("");
    props.setRentalPrice("");
  };

  return (
    <div className="card text-center">
      <div className="card-header">Movie management</div>
      <div className="card-body">
        <div className="input-group mb-3">
          <span className="input-group-text" id="basic-addon1">
            Title:
          </span>
          <input
            type="text"
            onChange={(event) => {
              props.setTitle(event.target.value);
            }}
            className="form-control"
            value={props.title}
            placeholder="Enter the title of the movie"
            aria-label="Username"
            aria-describedby="basic-addon1"
          />
        </div>
        <div className="input-group mb-3">
          <span className="input-group-text" id="basic-addon1">
            Gender:
          </span>
          <input
            type="text"
            onChange={(event) => {
              props.setGender(event.target.value);
            }}
            className="form-control"
            value={props.gender}
            placeholder="Enter the gender"
            aria-label="Username"
            aria-describedby="basic-addon1"
          />
        </div>
        <div className="input-group mb-3">
          <span className="input-group-text" id="basic-addon1">
            Stock:
          </span>
          <input
            type="number"
            onChange={(event) => {
              props.setStock(parseInt(event.target.value));
            }}
            className="form-control"
            value={props.stock}
            placeholder="Enter the stock"
            aria-label="Username"
            aria-describedby="basic-addon1"
          />
        </div>
        <div className="input-group mb-3">
          <span className="input-group-text" id="basic-addon1">
            Rental Price:
          </span>
          <input
            type="number"
            onChange={(event) => {
              props.setRentalPrice(parseInt(event.target.value));
            }}
            className="form-control"
            value={props.rentalPrice}
            placeholder="Enter the rental price"
            aria-label="Username"
            aria-describedby="basic-addon1"
          />
        </div>
      </div>
      <div className="card-footer text-muted">
        {props.updateMovie ? (
          <div>
            <button
              className="btn btn-warning m-2"
              onClick={() => {
                props.editMovie(props.id);
              }}
            >
              Update
            </button>
            <button className="btn btn-info m-2" onClick={clearFields}>
              Cancel
            </button>
          </div>
        ) : (
          <button className="btn btn-success" onClick={props.add}>
            Register
          </button>
        )}
      </div>
    </div>
  );
}

export default Form;
