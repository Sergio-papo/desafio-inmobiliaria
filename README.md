Desafío Inmobiliaria

(A) Descripción del proyecto: El sitio muestra propiedades en venta y en alquiler, renderizadas dinámicamente desde arreglos de objetos definidos en JavaScript.

(B) Requerimientos del desafío:
1.  Crear una página principal (index.html) que muestre: 3 propiedades en venta y 3 propiedades en alquiler
2.	Crear dos páginas adicionales:
      propiedades_venta.html → muestra todas las propiedades en venta
      propiedades_alquiler.html → muestra todas las propiedades en alquiler
3.	Definir dos arreglos de objetos:
      propiedades_venta
      propiedades_alquiler
4.	Renderizar las propiedades usando:
    	Ciclos
      innerHTML
      Manipulación del DOM
5.	Utilizar condicionales con if / else para mostrar:
      Si se permite fumar
      Si se permiten mascotas
      Cambiando texto, color e íconos según corresponda

(C) Estructura del proyecto
assets/
  css/
    estilos.css
  img/
    img-main.jpeg
  js/
    propiedades.js   
    render.js        
    index.js
    venta.js
    alquiler.js

index.html
propiedades_venta.html
propiedades_alquiler.html
README.md

(D) Sobre la plantilla HTML original: 
El proyecto parte de una plantilla base entregada por el desafío.
Dicho contenido fue comentado en el archivo index.html (no lo borré para que quedara la evidencia de lo que inicialmente estaba) y reemplazado por contenido generado dinámicamente mediante JavaScript.

(E) Uso de console.log 
Durante el desarrollo y por sugerencias de las clases en las que participé, se mantuvieron varios console.log() en los archivos JavaScript para poder mantener comprobaciones:
•	propiedades.js
•	render.js
•	index.js
•	venta.js
•	alquiler.js

(F) Funcionamiento general
•	propiedades.js contiene los datos en forma de arreglos de objetos.
•	render.js contiene la función renderPropiedades() que:
    Recorre los arreglos con un for
    Genera el HTML con innerHTML
    Usa if / else para decidir qué mostrar según smoke y pets
•	index.js: Muestra solo 3 propiedades en venta y 3 en alquiler.
•	venta.js: Muestra todas las propiedades en venta
•	alquiler.js: Muestra todas las propiedades en alquiler


