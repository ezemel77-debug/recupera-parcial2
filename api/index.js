import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import sequelize from './models/index.js';

// import videojuegosRoutes from './routes/videojuegos.js';
import clubesRoutes from './routes/clubes.js';
import eventosRoutes from './routes/eventos.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/clubes', clubesRoutes);
app.use('/api/eventos', eventosRoutes);

sequelize
    .authenticate()
    .then(() => {
        console.log('Conexion a la base de datos OK');
        // sequelize.sync({ alter: true }); // descomentar para sincronizar modelos (lo hace el alumno manualmente)
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Error al conectar la base de datos:', error.message);
    });
