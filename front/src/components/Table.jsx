import React from "react";

function Table({ data, deleteMovie, update }) {
  return (
    <table className="table table-striped">
      <thead>
        <tr>
          <th scope="col">ID</th>
          <th scope="col">Title</th>
          <th scope="col">Gender</th>
          <th scope="col">Stock</th>
          <th scope="col">Rental Price</th>
          <th scope="col">Actions</th>
        </tr>
      </thead>
      <tbody>
        {data.map((val, key) => {
          return (
            <tr key={val.id}>
              <th>{val.id}</th>
              <td>{val.title}</td>
              <td>{val.gender}</td>
              <td>{val.stock}</td>
              <td>{val.rentalPrice}</td>
              <td>
                <div
                  className="btn-group"
                  role="group"
                  aria-label="Basic example"
                >
                  <button
                    type="button"
                    onClick={() => {
                      update(val);
                    }}
                    className="btn btn-info"
                  >
                    Update
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      deleteMovie(val.id);
                    }}
                    className="btn btn-danger"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export default Table;
