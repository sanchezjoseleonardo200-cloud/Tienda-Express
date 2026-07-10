

const productos = [
  { id: 1, nombre: "Café", categoria: "bebidas", precio: 12000, stock: 8 },
  { id: 2, nombre: "Arroz", categoria: "granos", precio: 4500, stock: 3 },
  { id: 3, nombre: "Jabón", categoria: "aseo", precio: 3500, stock: 25 },
  { id: 4, nombre: "Leche", categoria: "bebidas", precio: 4000, stock: 2 },
  { id: 5, nombre: "Lentejas", categoria: "granos", precio: 5000, stock: 15 },
  { id: 6, nombre: "Shampoo", categoria: "aseo", precio: 9500, stock: 1 },
  { id: 7, nombre: "Té", categoria: "bebidas", precio: 8000, stock: 12 },
];

const pedidos = [
  { id: 101, cliente: "Ana", items: [{ productoId: 1, cantidad: 2 }, { productoId: 3, cantidad: 1 }] },
  { id: 102, cliente: "Luis", items: [{ productoId: 2, cantidad: 5 }] },
  { id: 103, cliente: "Ana", items: [{ productoId: 4, cantidad: 3 }, { productoId: 7, cantidad: 2 }] },
  { id: 104, cliente: "Marta", items: [{ productoId: 1, cantidad: 1 }] },
  { id: 105, cliente: "Luis", items: [{ productoId: 5, cantidad: 4 }, { productoId: 6, cantidad: 1 }] },
];


console.log("--- PROCESANDO PANEL DE CONTROL DE TIENDAEXPRESS ---");

// MISIÓN 1
const catalogoSimple = productos.map(({ nombre, precio }) => ({ nombre, precio })); 
console.log("\n🔹 Misión 1 - Catálogo Simple:");
console.table(catalogoSimple);


//  MISIÓN 2:
const productosStockBajo = productos
  .filter(({ stock }) => stock <= 5) 
  .map(({ nombre }) => nombre); 

console.log("\n🔹 Misión 2 - Productos con stock bajo (<= 5):");
console.log(productosStockBajo); 


// MISIÓN 3
const valorTotalInventario = productos.reduce((acumulador, { precio, stock }) => {
  return acumulador + (precio * stock); 
}, 0); 
console.log(`\n🔹 Misión 3 - Valor total en bodega: $${valorTotalInventario}`);


// MISIÓN 4
const pedidosConTotal = pedidos.map((pedido) => {
  const totalPedido = pedido.items.reduce((acumuladorItems, item) => {
    
    const productoEncontrado = productos.find((p) => p.id === item.productoId); 
    const precioProducto = productoEncontrado ? productoEncontrado.precio : 0;
    
    return acumuladorItems + (precioProducto * item.cantidad); 
  }, 0); 

  return {
    id: pedido.id, 
    cliente: pedido.cliente, 
    total: totalPedido 
  };
});

console.log("\n🔹 Misión 4 - Totales por pedido:");
console.table(pedidosConTotal);


// MISIÓN 5
const facturacionTotalMes = pedidosConTotal.reduce((acc, pedido) => acc + pedido.total, 0); 
const totalNumeroPedidos = pedidosConTotal.length; 

const gastoPorCliente = pedidosConTotal.reduce((acc, { cliente, total }) => {
  return {
    ...acc, 
    [cliente]: (acc[cliente] || 0) + total 
  };
}, {}); 

const resumenMes = {
  facturacionTotal: facturacionTotalMes,
  numeroPedidos: totalNumeroPedidos,
  gastoPorCliente: gastoPorCliente
};

console.log("\n🔹 Misión 5 - Resumen del mes:");
console.log(resumenMes);


//  MISIÓN 6: 
const obtenerClientesPotenciales = async () => {
  const url = "https://jsonplaceholder.typicode.com/users";
  
  try {
    const respuesta = await fetch(url); 
    if (!respuesta.ok) throw new Error("Error al conectar con el servidor.");
    
    const usuariosAPI = await respuesta.json(); 
    
    const listaClientes = usuariosAPI.map(({ name, email }) => ({
      nombre: name, 
      correo: email 
    }));
    
    console.log("\n🔹 Misión 6 - Clientes potenciales de la API:");
    console.table(listaClientes.slice(0, 5)); 
    
  } catch (error) {
    console.error("\n❌ Error en Misión 6:", error.message); 
  }
};


obtenerClientesPotenciales();