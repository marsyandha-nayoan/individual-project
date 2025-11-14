require('dotenv').config()
const port = process.env.PORT
const app = require('../app')

app.listen(port, () => {
  console.log(`🌸 Botanical Explorer API running on http://localhost:${port}`);
});