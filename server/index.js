import express from "express";
import { Sequelize, DataTypes } from "sequelize";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

//conexion con posrgreSQL

const db = new Sequelize("testdb", "postgres", "2321", {
  host: "localhost",
  dialect: "postgres",
});

//modelo

const Movie = db.define(
  "Movie",
  {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    gender: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    stock: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    rentalPrice: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 20000,
    },
  },
  {
    tableName: "movies",
    timestamps: false,
  }
);

db.sync({ alter: true }).then(() => {
  console.log("Database and tables synced.");
});

//rutas

app.post("/create", async (req, res) => {
  try {
    const { title, gender, stock, rentalPrice } = req.body;
    const movie = await Movie.create({ title, gender, stock, rentalPrice });
    return res.status(201).json({
      message: "Movie created.",
      movie: movie,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error creating movie" });
  }
});

app.get("/movies", async (req, res) => {
  try {
    const movies = await Movie.findAll({
      order: [["id", "ASC"]],
    });
    return res.status(200).json(movies);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Error retrieving movies" });
  }
});

app.patch("/update/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, gender, stock, rentalPrice } = req.body;
    const [updatedRows] = await Movie.update(
      { title, gender, stock, rentalPrice },
      { where: { id: id } }
    );
    if (updatedRows === 0) {
      return res.status(404).json({ error: "Movie not found" });
    }
    return res.status(200).json({
      message: "Movie updated.",
      updatedRows: updatedRows,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error updating movie" });
  }
});

app.delete("/delete/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deletedRows = await Movie.destroy({ where: { id: id } });
    if (deletedRows === 0) {
      return res.status(404).json({ error: "Movie not found" });
    }
    return res.status(200).json({
      message: "Movie deleted.",
      deletedRows: deletedRows,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error deleting movie" });
  }
});

//

app.listen(3001, () => {
  console.log("Running in the port: 3001");
});
