const express = require('express');
const app = express();
const port = process.env.PORT || 3000;


// Message personnalisé via variable d'environnement MESSAGE
const message = process.env.MESSAGE || 'Hello, World!';


app.get('/', (req, res) => {
res.send(message);
});


app.listen(port, () => {
console.log(`App listening at http://localhost:${port}`);
});