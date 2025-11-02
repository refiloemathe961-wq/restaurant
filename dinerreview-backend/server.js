const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const restaurants = require("./restaurants.json");

app.get("/api/restaurants", (req, res) => {
  const { city, name } = req.query;
  let results = restaurants;

  if (city) {
    results = results.filter(r => r.city.toLowerCase().includes(city.toLowerCase()));
  }
  if (name) {
    results = results.filter(r => r.name.toLowerCase().includes(name.toLowerCase()));
  }

  res.json(results);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
