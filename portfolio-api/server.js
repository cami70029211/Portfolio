const express = require('express');
const cors = require('cors');
const proyectosRoutes = require('./routes/proyectos.routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/proyectos', proyectosRoutes);

app.listen(PORT, () => {
  console.log(`API corriendo en http://localhost:${PORT}`);
});
