sistema web de registro y liquidacion de pedidos

proyecto final del curso programacion con javascript - adso - ctma (sena).

integrantes del grupo

- sebastian hernandez mendoza
- daniel josue acosta galindo

estructura del proyecto

proyecto-final/
├── index.html
├── css/
│   └── estilos.css
├── js/
│   └── app.js
└── README.md

flujo funcional del proyecto

1. carga del catalogo: al abrir la aplicacion, javascript llena el selector de productos con los articulos disponibles del establecimiento y sus precios unitarios.
2. vista previa y seleccion: al elegir un producto y escribir una cantidad, se muestra el precio unitario y se calcula el subtotal previo de esa linea.
3. validacion y registro: al pulsar "agregar al pedido", se comprueba que exista un producto seleccionado y que la cantidad sea un numero entero mayor que cero. si hay error, se muestra un mensaje; si es valido, se crea un objeto con nombre, precio, cantidad y subtotal y se guarda en el arreglo del pedido.
4. detalle y liquidacion: cada vez que se agrega un producto, se actualiza la tabla del detalle del pedido y se calcula la liquidacion general (unidades totales, subtotal acumulado, porcentaje de descuento de 0%, 5% o 10%, valor del descuento y total a pagar).
5. reinicio del pedido: al hacer clic en "nuevo pedido", se vacia el arreglo de registros, se limpian los campos y mensajes, y los valores vuelven a cero.