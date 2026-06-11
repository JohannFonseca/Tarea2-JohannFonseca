import db from './connection.js';

export function initializeDatabase() {
  // Crear la tabla si no existe
  db.exec(`
    CREATE TABLE IF NOT EXISTS mundiales (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      anio INTEGER NOT NULL,
      sede TEXT NOT NULL,
      campeon TEXT NOT NULL,
      subcampeon TEXT NOT NULL,
      goleador TEXT NOT NULL,
      equipos INTEGER NOT NULL,
      imagen TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      resumen TEXT NOT NULL,
      descripcion TEXT NOT NULL
    );
  `);

  // Verificar si ya hay datos
  const rowCount = db.prepare('SELECT COUNT(*) as count FROM mundiales').get();

  if (rowCount.count === 0) {
    console.log('Base de datos vacía. Insertando datos semilla...');

    const insert = db.prepare(`
      INSERT INTO mundiales (nombre, anio, sede, campeon, subcampeon, goleador, equipos, imagen, slug, resumen, descripcion)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const seedData = [
      [
        'Uruguay 1930',
        1930,
        'Uruguay',
        'Uruguay',
        'Argentina',
        'Guillermo Stábile',
        13,
        'uruguay-1930.avif',
        'uruguay-1930',
        'La primera Copa Mundial de la FIFA de la historia.',
        'Disputada en Uruguay, con solo 13 selecciones invitadas. La final se jugó en el Estadio Centenario de Montevideo, donde la selección anfitriona venció a Argentina por 4 goles a 2.'
      ],
      [
        'Suecia 1958',
        1958,
        'Suecia',
        'Brasil',
        'Suecia',
        'Just Fontaine',
        16,
        'brasil-1958.avif',
        'brasil-1958',
        'El torneo que dio a conocer al mundo al legendario Pelé.',
        'Celebrada en Suecia, esta edición vio coronarse por primera vez a Brasil. Un jovencísimo Pelé de tan solo 17 años maravilló al mundo, anotando dos goles en la gran final frente a Suecia, que terminó 5-2.'
      ],
      [
        'México 1970',
        1970,
        'México',
        'Brasil',
        'Italia',
        'Gerd Müller',
        16,
        'mexico-1970.avif',
        'mexico-1970',
        'El mundial de la consagración del "fútbol arte" de Brasil.',
        'Este torneo vio jugar a la que muchos consideran la mejor selección de la historia: el Brasil de Pelé, Tostão, Rivelino, Gérson y Jairzinho. Brasil goleó a Italia 4-1 en la final en el Estadio Azteca y se adueñó definitivamente del trofeo Jules Rimet.'
      ],
      [
        'Italia 1990',
        1990,
        'Italia',
        'Alemania',
        'Argentina',
        'Salvatore Schillaci',
        24,
        'italia-1990.avif',
        'italia-1990',
        'Un mundial caracterizado por un juego defensivo y la revancha de Alemania.',
        'Disputado en Italia, la final fue una reedición de México 1986 entre Argentina y Alemania. Un solitario gol de penalti de Andreas Brehme le dio la victoria a Alemania por 1-0.'
      ],
      [
        'Sudáfrica 2010',
        2010,
        'Sudáfrica',
        'España',
        'Países Bajos',
        'Thomas Müller',
        32,
        'sudafrica-2010.avif',
        'sudafrica-2010',
        'La primera Copa del Mundo celebrada en el continente africano.',
        'España se coronó campeona del mundo por primera vez en su historia con su famoso estilo de juego "Tiki-Taka". La final contra Países Bajos se definió con un gol agónico de Andrés Iniesta en el minuto 116 de la prórroga.'
      ],
      [
        'Qatar 2022',
        2022,
        'Qatar',
        'Argentina',
        'Francia',
        'Kylian Mbappe',
        32,
        'qatar-2022.avif',
        'qatar-2022',
        'El mundial de la consagración de Lionel Messi.',
        'El primer mundial en el mundo árabe ofreció una de las mejores finales de todos los tiempos. Argentina y Francia empataron 3-3 tras una intensa prórroga, y finalmente el equipo sudamericano venció 4-2 en tanda de penales, logrando su tercera estrella.'
      ]
    ];

    const insertMany = db.transaction((mundiales) => {
      for (const m of mundiales) insert.run(...m);
    });

    insertMany(seedData);
    console.log('Base de datos inicializada con éxito.');
  }
}
