import dotenv from 'dotenv';
import sequelize from '../models/index.js';
// import Evento from '../models/Evento.js';
import Club from '../models/Club.js';

dotenv.config();

// const eventos = [
//     {
//       "id": 1,
//       "titulo": "Torneo de Verano 2026",
//       "encargadoOrganizacion": "Carlos Pérez",
//       "fechaCelebracion": "2026-01-15T18:00:00Z",
//       "costoInscripcion": 5500.00,
//       "lugarSede": "Estadio Mario Alberto Kempes",
//       "urIimagenBanner": "https://ejemplo.com/banners/torneo-verano.jpg",
//       "reglamentoOpcional": "Se requiere apto médico actualizado de no más de 3 meses."
//     },
//     {
//       "id": 2,
//       "titulo": "Clínica de Básquet Formativo",
//       "encargadoOrganizacion": "Mariana Gómez",
//       "fechaCelebracion": "2026-03-10T09:30:00Z",
//       "costoInscripcion": 2000.50,
//       "lugarSede": "Polideportivo Carlos Cerutti",
//       "urIimagenBanner": null,
//       "reglamentoOpcional": "Traer balón propio y botella de agua."
//     },
//     {
//       "id": 3,
//       "titulo": "Encuentro Infantil de Rugby",
//       "encargadoOrganizacion": "Javier López",
//       "fechaCelebracion": "2026-05-22T10:00:00Z",
//       "costoInscripcion": 1500.00,
//       "lugarSede": "Country Jockey Club",
//       "urIimagenBanner": "https://ejemplo.com/banners/rugby-infantil.png",
//       "reglamentoOpcional": "Uso de protector bucal estrictamente obligatorio."
//     },
//     {
//       "id": 4,
//       "titulo": "Copa Natación de Invierno",
//       "encargadoOrganizacion": "Lucía Fernández",
//       "fechaCelebracion": "2026-07-20T08:00:00Z",
//       "costoInscripcion": 3000.00,
//       "lugarSede": "Pileta Olímpica Kempes",
//       "urIimagenBanner": "https://ejemplo.com/banners/natacion.jpg",
//       "reglamentoOpcional": "Gorra y antiparras obligatorias para la competencia."
//     },
//     {
//       "id": 5,
//       "titulo": "Maratón Aniversario Ciudad",
//       "encargadoOrganizacion": "Martín Rodríguez",
//       "fechaCelebracion": "2026-09-30T07:30:00Z",
//       "costoInscripcion": 4500.75,
//       "lugarSede": "Parque Sarmiento",
//       "urIimagenBanner": null,
//       "reglamentoOpcional": "Retirar kit de corredor con 48hs de anticipación."
//     }
//   ]

  const clubes = [
    {
      "id": 1,
      "nombre": "Club Atlético Belgrano",
      "direccion": "Arturo Orgaz 510, Córdoba",
      "telefonoContacto": "351-1234567",
      "capacidadSocios": 45000,
      "disciplinaPrincipal": "Fútbol",
      "urIimagenLogo": "https://ejemplo.com/logos/belgrano.png",
      "historiaResumida": "Fundado en 1905 en Barrio Alberdi, conocido popularmente como El Pirata."
    },
    {
      "id": 2,
      "nombre": "Instituto Atlético Central Córdoba",
      "direccion": "Jujuy 2702, Córdoba",
      "telefonoContacto": "351-7654321",
      "capacidadSocios": 25000,
      "disciplinaPrincipal": "Básquet",
      "urIimagenLogo": null,
      "historiaResumida": "La Gloria, fundado en 1918, con fuerte tradición tanto en fútbol como en básquet."
    },
    {
      "id": 3,
      "nombre": "Jockey Club Córdoba",
      "direccion": "Av. General Paz 195, Córdoba",
      "telefonoContacto": "351-5551122",
      "capacidadSocios": 8000,
      "disciplinaPrincipal": "Rugby",
      "urIimagenLogo": "https://ejemplo.com/logos/jockey.png",
      "historiaResumida": "Tradicional institución cordobesa fundada en 1887, referente en hípica y rugby."
    },
    {
      "id": 4,
      "nombre": "Asociación Deportiva Atenas",
      "direccion": "Alejandro Aguado 775, Córdoba",
      "telefonoContacto": "351-4449988",
      "capacidadSocios": 5000,
      "disciplinaPrincipal": "Básquet",
      "urIimagenLogo": "https://ejemplo.com/logos/atenas.png",
      "historiaResumida": "El club más ganador en la historia de la Liga Nacional de Básquet argentina."
    },
    {
      "id": 5,
      "nombre": "Club Atlético Talleres",
      "direccion": "Av. Ricchieri 1595, Córdoba",
      "telefonoContacto": "351-9993344",
      "capacidadSocios": 50000,
      "disciplinaPrincipal": "Fútbol",
      "urIimagenLogo": null,
      "historiaResumida": "Fundado en 1913, institución emblemática de Barrio Jardín."
    }
  ]

const run = async () => {
  try {
    await sequelize.authenticate();
    console.log('Conexion a la BD OK');

    // await Club.bulkCreate(eventos, { ignoreDuplicates: true });
    // console.log(`Se cargaron ${eventos.length} eventos correctamente`);

    await Club.bulkCreate(clubes, { ignoreDuplicates: true });
    console.log(`Se cargaron ${clubes.length} clubes correctamente`);

    process.exit(0);
  } catch (error) {
    console.error('Error al ejecutar el seed:', error.message);
    process.exit(1);
  }
};

run();
