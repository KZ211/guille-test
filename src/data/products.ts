import type { Product } from '../context/CartContext';

export const products: Product[] = [
  // Hidráulicos - Motores
  {
    id: 'motor-hidraulico-001',
    name: 'Motor Hidráulico de Pistones Axiales 75cc',
    price: 1250.00,
    category: 'Hidráulicos',
    subcategory: 'Motores',
    image: '/api/placeholder/300/200',
    description: 'Motor hidráulico de alta eficiencia con desplazamiento de 75cc, ideal para aplicaciones industriales pesadas.'
  },
  {
    id: 'motor-hidraulico-002',
    name: 'Motor Hidráulico Orbital 160cc',
    price: 890.00,
    category: 'Hidráulicos',
    subcategory: 'Motores',
    image: '/api/placeholder/300/200',
    description: 'Motor orbital de bajo mantenimiento, perfecto para maquinaria agrícola y de construcción.'
  },
  {
    id: 'motor-hidraulico-003',
    name: 'Motor Hidráulico de Engranajes 32cc',
    price: 650.00,
    category: 'Hidráulicos',
    subcategory: 'Motores',
    image: '/api/placeholder/300/200',
    description: 'Motor compacto de engranajes externos, ideal para aplicaciones de baja velocidad y alto torque.'
  },
  {
    id: 'motor-hidraulico-004',
    name: 'Motor Hidráulico Radial 250cc',
    price: 1850.00,
    category: 'Hidráulicos',
    subcategory: 'Motores',
    image: '/api/placeholder/300/200',
    description: 'Motor radial de alta potencia para aplicaciones industriales que requieren máximo rendimiento.'
  },
  
  // Hidráulicos - Bombas
  {
    id: 'bomba-hidraulica-001',
    name: 'Bomba Hidráulica de Pistones 90cc',
    price: 1450.00,
    category: 'Hidráulicos',
    subcategory: 'Bombas',
    image: '/api/placeholder/300/200',
    description: 'Bomba de pistones axiales con control de desplazamiento variable, alta eficiencia energética.'
  },
  {
    id: 'bomba-hidraulica-002',
    name: 'Bomba de Engranajes 45cc',
    price: 780.00,
    category: 'Hidráulicos',
    subcategory: 'Bombas',
    image: '/api/placeholder/300/200',
    description: 'Bomba robusta de engranajes externos, ideal para sistemas hidráulicos de presión media.'
  },
  
  // Hidráulicos - Válvulas
  {
    id: 'valvula-hidraulica-001',
    name: 'Válvula Direccional 4/3 Vías',
    price: 320.00,
    category: 'Hidráulicos',
    subcategory: 'Válvulas',
    image: '/api/placeholder/300/200',
    description: 'Válvula direccional de 4 vías y 3 posiciones con accionamiento manual y retorno por resorte.'
  },
  {
    id: 'valvula-hidraulica-002',
    name: 'Válvula de Alivio Ajustable 350 Bar',
    price: 180.00,
    category: 'Hidráulicos',
    subcategory: 'Válvulas',
    image: '/api/placeholder/300/200',
    description: 'Válvula de seguridad con ajuste de presión de 50 a 350 bar, protección confiable del sistema.'
  },
  
  // Neumáticos - Cilindros
  {
    id: 'cilindro-neumatico-001',
    name: 'Cilindro Neumático Doble Efecto 63mm',
    price: 145.00,
    category: 'Neumáticos',
    subcategory: 'Cilindros',
    image: '/api/placeholder/300/200',
    description: 'Cilindro de doble efecto con émbolo de 63mm, carrera ajustable hasta 500mm.'
  },
  {
    id: 'cilindro-neumatico-002',
    name: 'Cilindro Compacto 32mm',
    price: 89.00,
    category: 'Neumáticos',
    subcategory: 'Cilindros',
    image: '/api/placeholder/300/200',
    description: 'Cilindro compacto ideal para espacios reducidos, alta precisión y durabilidad.'
  },
  
  // Neumáticos - Válvulas
  {
    id: 'valvula-neumatica-001',
    name: 'Electroválvula 5/2 Vías 24V',
    price: 95.00,
    category: 'Neumáticos',
    subcategory: 'Válvulas',
    image: '/api/placeholder/300/200',
    description: 'Electroválvula de 5 vías y 2 posiciones, alimentación 24V DC, conexión G1/4.'
  },
  {
    id: 'valvula-neumatica-002',
    name: 'Válvula Reguladora de Presión',
    price: 65.00,
    category: 'Neumáticos',
    subcategory: 'Válvulas',
    image: '/api/placeholder/300/200',
    description: 'Regulador de presión con manómetro integrado, rango de 0.5 a 10 bar.'
  }
];

export const categories = {
  'Hidráulicos': {
    'Motores': products.filter(p => p.category === 'Hidráulicos' && p.subcategory === 'Motores'),
    'Bombas': products.filter(p => p.category === 'Hidráulicos' && p.subcategory === 'Bombas'),
    'Válvulas': products.filter(p => p.category === 'Hidráulicos' && p.subcategory === 'Válvulas')
  },
  'Neumáticos': {
    'Cilindros': products.filter(p => p.category === 'Neumáticos' && p.subcategory === 'Cilindros'),
    'Válvulas': products.filter(p => p.category === 'Neumáticos' && p.subcategory === 'Válvulas')
  }
};