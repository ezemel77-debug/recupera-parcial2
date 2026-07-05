import Club from '../models/Club.js';

// GET /api/pizzas -> retorna todas las pizzas
const getAll = async (req, res) => {
  try {
    const clubes = await Club.findAll();
    res.json(clubes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener los clubes' });
  }
};

// GET /api/pizzas/:id -> retorna una pizza por id o 404
const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const club = await Club.findByPk(id);

    if (!club) {
      return res.status(404).json({ error: 'Club no encontrado' });
    }

    res.json(club);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener el club' });
  }
};

export { getAll, getById };
