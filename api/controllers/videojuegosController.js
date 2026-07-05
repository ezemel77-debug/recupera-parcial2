import Videojuego from '../models/Videojuego.js';

// GET /api/pizzas -> retorna todas las pizzas
const getAll = async (req, res) => {
  try {
    const videojuegos = await Videojuego.findAll();
    res.json(videojuegos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener los videojuegos' });
  }
};

// GET /api/pizzas/:id -> retorna una pizza por id o 404
const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const videojuego = await Videojuego.findByPk(id);

    if (!videojuego) {
      return res.status(404).json({ error: 'Videojuego no encontrado' });
    }

    res.json(videojuego);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener el videojuego' });
  }
};

export { getAll, getById };
