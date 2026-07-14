// Carta completa: se usa para mostrar platos en la home, para pedir en el
// dashboard de usuario y para administrar la carta en el panel admin.
export const MENU_INICIAL = [
  {
    id: 1,
    nombre: 'Pollo a la Brasa',
    descripcion: 'Pollo asado en parrilla, cebolla, limón',
    precio: 28,
    categoria: 'Entradas',
    img: 'src/Imagenes/carta1.jpeg',
    activo: true,
  },
  {
    id: 2,
    nombre: 'Ají de Gallina',
    descripcion: 'Pollo desmenuzado en crema de ají amarillo',
    precio: 32,
    categoria: 'Entradas',
    img: 'src/Imagenes/carta2.jpeg',
    activo: true,
  },
  {
    id: 3,
    nombre: 'Causa Limeña',
    descripcion: 'Papa amarilla, atún, palta, mayonesa',
    precio: 38,
    categoria: 'Fondos',
    img: 'src/Imagenes/carta3.jpeg',
    activo: true,
  },
  {
    id: 4,
    nombre: 'Lomo Saltado',
    descripcion: 'Tira de lomo, tomate, cebolla, papas fritas',
    precio: 34,
    categoria: 'Fondos',
    img: 'src/Imagenes/carta4.jpeg',
    activo: true,
  },
  {
    id: 5,
    nombre: 'Arroz con Pollo',
    descripcion: 'Arroz con pollo desmenuzado y verduras',
    precio: 22,
    categoria: 'Entradas',
    img: 'src/Imagenes/carta5.jpeg',
    activo: false,
  },
  {
    id: 6,
    nombre: 'Anticuchos de Corazón',
    descripcion: 'Brochetas a la parrilla con papas doradas',
    precio: 26,
    categoria: 'Parrilla',
    img: 'src/Imagenes/carta6.jpeg',
    activo: true,
  },
  {
    id: 7,
    nombre: 'Pay de Manzana',
    descripcion: 'Delicioso pay de manzana con canela',
    precio: 16,
    categoria: 'Postres',
    img: 'src/Imagenes/PYE DE MANZANA.jpg',
    activo: true,
  },
  {
    id: 8,
    nombre: 'Tartaleta de Frutas',
    descripcion: 'Deliciosa tartaleta con una variedad de frutas frescas',
    precio: 18,
    categoria: 'Postres',
    img: 'src/Imagenes/tartaleta.jpg',
    activo: true,
  },
]

export const CATEGORIAS = ['Todos', 'Entradas', 'Fondos', 'Parrilla', 'Postres']

// Platos destacados de la home (creaciones distintas a la carta regular)
export const ESPECIALES = [
  {
    nombre: 'Pay de Manzana',
    tag: 'Entrada',
    img: 'src/Imagenes/PYE DE MANZANA.jpg',
  },
  {
    nombre: 'Tartaleta de Frutas',
    tag: 'Especialidad',
    img: 'src/Imagenes/tartaleta.jpg',
  },
  {
    nombre: 'Budin',
    tag: 'Parrilla',
    img: 'src/Imagenes/budin.jpg',
  },
  {
    nombre: 'Picarones',
    tag: 'Postre',
    img: 'src/Imagenes/picarones.jpg',
  },
  {
    nombre: 'Mazamorra Morada',
    tag: 'Postre',
    img: 'src/Imagenes/mazamorra.jpg',
  },
  {
    nombre: 'Chantilly',
    tag: 'Postre Chef',
    img: 'src/Imagenes/chantilly.jpg',
  },
]
