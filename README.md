# Esta aplicación es un ejemplo del uso de plantillas ejs

- Se ejecuta con nodemon app.js
- Se adiciona Bootstrap para entender el funcionaiento sobre las plantillas ejs
- Explicación de plantillas ejs

🧠 ¿Qué es EJS en pocas palabras?

EJS significa:

Embedded JavaScript Templates

👉 Es una forma de meter JavaScript dentro del HTML
👉 Pero se ejecuta en el servidor (Node.js), no en el navegador

🔄 Flujo completo de tu ejercicio

Así funciona TODO lo que hiciste:

app.js → envía datos → index.ejs → incluye card.ejs → HTML final → navegador

✅ 1. El backend (app.js)

Aquí defines los datos:

const products = [
    { name: "Laptop", price: 1200, inStock: true },
    { name: "Mouse", price: 25, inStock: false }
];

app.get("/", (req, res) => {
    res.render("index", { products });
});

👉 Clave:

res.render("index", { products });

✔ Le estás pasando products a la vista
✔ EJS ahora puede usar esa variable

✅ 2. La plantilla principal (index.ejs)

Aquí usas EJS para recorrer datos:

<% products.forEach(product => { %>

    <%- include('../components/card', {
        title: product.name,
        price: product.price,
        inStock: product.inStock
    }) %>

<% }) %>

🔍 ¿Qué significa cada símbolo?
🟡 <% %> → lógica (NO imprime)
<% products.forEach(...) %>

👉 Ejecuta JS pero no muestra nada

🟢 <%= %> → imprime con escape
<%= title %>

👉 Muestra texto seguro (evita HTML malicioso)

🔵 <%- %> → imprime sin escape
<%- include(...) %>

👉 Inserta HTML directamente (clave para componentes)

✅ 3. Componentes (card.ejs)

Tu componente:

<h5><%= title %></h5>
<p>$<%= price %></p>

👉 Este archivo es como una función reutilizable

🧩 ¿Cómo funciona el include?

Esto:

<%- include('../components/card', { title, price, inStock }) %>

👉 Es equivalente a:

renderCard({ title, price, inStock })

✔ Le pasas datos
✔ Devuelve HTML

🔥 Resultado final (lo importante)

El navegador NUNCA ve EJS.

Solo ve HTML final, algo así:

<div class="col-md-4">
    <div class="card">
        <h5>Laptop</h5>
        <p>$1200</p>
    </div>
</div>

👉 Todo lo dinámico ya fue procesado en el servidor

🎯 Analogía simple

Piensa en EJS como:

🍔 Una cocina de restaurante

app.js → ingredientes (datos)
index.ejs → receta principal
card.ejs → sub-receta reutilizable
navegador → cliente que recibe el plato listo

⚠️ Errores típicos (como el que tuviste)
❌ No pasar variables
res.render("index");

👉 Resultado:

products is not defined
❌ Usar mal include
<%= include(...) %>

👉 Puede romper HTML

✔ Correcto:

<%- include(...) %>
🧠 Conceptos clave que ya estás usando (nivel pro)

✔ Renderizado del lado servidor (SSR)
✔ Componentes reutilizables
✔ Separación de lógica y vista
✔ Integración con Bootstrap
✔ Preparado para APIs reales