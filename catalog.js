const combos = [
  {
    "id": "premium",
    "name": "Lavado premium",
    "category": "autolavado",
    "includes": "Prelavado con espuma activa, lavado y aspirado."
  },
  {
    "id": "interior",
    "name": "Limpieza interior profunda",
    "category": "autolavado",
    "includes": "Shamposeado y tratamiento de cuero y plástico según servicio."
  },
  {
    "id": "pulido",
    "name": "Pulido y encerado",
    "category": "autolavado",
    "includes": "Pulido o semipulido, cera cerámica y opciones para focos y vidrios."
  },
  {
    "id": "motor",
    "name": "Lavado de motor",
    "category": "autolavado",
    "includes": "Lavado y detallado de motor."
  },
  {
    "id": "chasis",
    "name": "Lavado de chasis",
    "category": "autolavado",
    "includes": "Alta presión, ducha de grafito y engrase general."
  },
  {
    "id": "aceite",
    "name": "Cambio de aceite",
    "category": "lubricentro",
    "includes": "Consulta aceite y filtro según marca, modelo y año."
  }
];
const options = Object.fromEntries(combos.map(({id, name}) => [id, name]));
