const express = require('express');
const app = express();

// Change port here if you want
const PORT = 4000;

app.use(express.json());

// Home route
app.get('/', (req, res) => {
  res.send(`
    <h1>Chemicals Inventory</h1>
    <p>Add a chemical item below:</p>
    <button>Add Chemical</button>
    <p>No chemicals yet! Add one above.</p>
  `);
});

app.listen(PORT, () => {
  console.log(`Chemicals site running on port ${PORT}`);
});
