# Pedidos de la web → Google Sheets + panel admin

Cada vez que un cliente aprieta **"📲 Copiar pedido y abrir Instagram"**, el pedido queda guardado en una hoja de Google, como 🟡 Pendiente.
Los ves y les cambias el estado en **notacero.github.io/?admin=true**, con tu clave.

> Ojo: el pedido se guarda al apretar el botón, aunque el cliente después no mande el DM. Confírmalo siempre por Instagram.

## Estado: CONECTADO (5-12-2026)

- Hoja: **Pedidos Nota Cero** en tu Google Drive (pestañas "Pedidos" y "Clave panel").
- Script: proyecto **Pedidos Nota Cero** en script.google.com (independiente de la hoja, porque con varias cuentas abiertas el de la hoja no abre).
- Tu clave del panel está en la pestaña **Clave panel** de la hoja. Para cambiarla: en el script, elige `crearClave` y aprieta Ejecutar.

## (Referencia) Cómo se conectó

1. Entra a **sheets.new** con tu cuenta de Google (la de Nota Cero) y ponle de nombre **Pedidos Nota Cero**.
2. Menú **Extensiones → Apps Script**.
3. Borra lo que aparece y pega todo el contenido de `admin/pedidos_apps_script.gs`. Guarda (💾).
4. A la izquierda, **⚙️ Configuración del proyecto** → abajo **Propiedades de la secuencia de comandos** → **Agregar propiedad**:
   - Propiedad: `ADMIN_KEY`
   - Valor: la clave que quieras para el panel (inventa una, que no sea la de tu correo).
   Guarda.
5. Arriba a la derecha: **Implementar → Nueva implementación** → tipo **App web**:
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario**
   → **Implementar** → **Autorizar acceso** → elige tu cuenta → "Configuración avanzada" → "Ir a … (no seguro)" → **Permitir**.
   (Es tu propio script; Google muestra ese aviso porque no está publicado en su tienda.)
6. Copia la **URL de la app web** (termina en `/exec`) y mándamela. Yo la pongo en `index.html` (`PEDIDOS_URL`) y la subo.

## Usar el panel

- Abre `notacero.github.io/?admin=true` y pon tu clave.
- Ves cada pedido: cliente y su @ de Instagram, los perfumes y tamaños, el total, la entrega, el pago y la hora.
- Botones de estado: **🟡 Pendiente → 🔵 En preparación → 🟢 Entregado**. Arriba sale cuánto llevas por cobrar o entregar.
- También lo ves todo en la hoja de Google, y ahí puedes borrar pedidos de prueba.
- **Salir** borra la clave de ese navegador.

## Seguridad

- La clave NO está en la web: la revisa Google. Sin la clave, nadie puede ver los pedidos.
- La hoja guarda nombres y comunas de clientes: no la compartas.
- Si cambias el código del script, haz **Implementar → Administrar implementaciones → ✏️ → Nueva versión**, así la URL sigue siendo la misma.
