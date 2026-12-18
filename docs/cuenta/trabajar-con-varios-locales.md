---
title: 'Trabajar con varios locales: el selector de tienda'
slug: trabajar-con-varios-locales
order: 35
type: Guía
aliases: cambiar de local, cambiar de tienda, todas las tiendas, filtrar por local,
  ver solo un local, no veo los productos de la otra tienda, se me mezclan las sucursales,
  elegir sucursal, selector de tienda, trabajar en varias sucursales
---

# Trabajar con varios locales: el selector de tienda

Si tu negocio tiene más de un local, los listados del panel muestran por defecto **todo lo que puedes ver**: las órdenes, los productos y la caja de todas tus tiendas juntas. El selector del menú lateral sirve para acotar esa vista a una tienda y dejar de mezclar sucursales.

### Dónde está y cómo se usa

Abajo de todo en el menú lateral, debajo de tu nombre de usuario, está el selector. Haz clic y se despliegan las opciones:

- **Todas las tiendas**, siempre primero. Es la vista sin acotar: cada listado muestra todo lo que tu usuario puede ver.
- Debajo, cada una de tus tiendas.
- Al final, **Web**: las órdenes, la caja y las comisiones de tu tienda online y, en **Productos**, las prendas publicadas en la web. La ven los Administradores y los usuarios con el canal **Web**.
Las ventas de la web se cuentan en **Web**, aunque la prenda salga de uno de tus locales. Si eliges un local, ahí solo ves las órdenes web que ese local tiene que preparar o entregar.

Al elegir una, los listados pasan a mostrar solo esa. La elección queda guardada en tu sesión, así que la próxima vez que entres sigue puesta. Para volver a ver todo, elige **Todas las tiendas**.

!!! danger "Importante"
    El selector **acota, nunca amplía**. No es un permiso: solo ofrece las tiendas que tu usuario ya tiene asignadas, y no te da acceso a nada nuevo. Si trabajas en una sola tienda, ahí vas a ver solo esa. Quién puede ver qué se define en [Usuarios y roles](../cuenta/usuarios-roles.md).

### Qué cambia cuando eliges una tienda

Cambia lo que muestran los listados: órdenes, reservas, productos, movimientos de caja, comisiones.

Y cambia algo menos evidente: la columna **Entrega** de Ventas y Alquileres describe cada orden **desde el punto de vista de las tiendas que estás mirando**. La misma orden puede decir *Retiro* cuando miras todas tus tiendas y *Otro local* cuando miras solo una. No es un error: mira [Entrega entre locales: qué significa cada símbolo](../ventas/entrega-entre-locales.md).

### El selector no reemplaza elegir la tienda al operar

Esto es lo que más confunde al principio. El selector decide **qué ves**; cada operación decide aparte **dónde entra o sale el dinero**, y eso se elige en su propia pantalla:

| Operación | Dónde se elige la tienda |
| --- | --- |
| Una venta o un alquiler | Campo **Tienda** de la orden, en el bloque de Pagos. |
| Un cobro de una orden ya creada (**Registrar pago** o **Cambiar estado**) | Campo **Tienda** de la ventana de pago. |
| Un movimiento de caja | Campo **Tienda** del movimiento. |
| Un pago de comisiones | **Tienda desde donde se paga**. |
| Un vale nuevo | **Quién emite el vale**. |

Si tienes el canal **Web**, en los cobros de una orden ya creada, los movimientos de caja y los pagos de comisiones la lista suma **Web**, que es la caja de tu tienda online.

En todos los casos el sistema lo aclara con la misma frase: *a esta caja entra la plata*. Aunque tengas el selector puesto en una tienda, cada operación te sigue pidiendo la suya. Lo único que hace el selector ahí es proponerla: al cobrar una orden ya creada, el campo **Tienda** de la ventana de pago viene con la tienda del selector, y la puedes cambiar antes de confirmar.

### Qué pasa después

La preferencia es tuya y de tu sesión: no cambia lo que ven tus compañeros ni modifica ningún dato. Es un filtro de visualización que, además, propone la tienda al cobrar una orden, así que puedes moverlo todas las veces que quieras: antes de confirmar un cobro, revisa que la **Tienda** sea la del local donde estás cobrando.

!!! tip "Tip"
    Si un listado te aparece vacío o falta algo que esperabas, lo primero que conviene revisar es el selector: puede estar acotado a una tienda que no es la que buscabas.

<p class="doc-aliases" markdown>Términos relacionados: cambiar de local, cambiar de tienda, todas las tiendas, filtrar por local, ver solo un local, no veo los productos de la otra tienda, se me mezclan las sucursales, elegir sucursal, selector de tienda, trabajar en varias sucursales</p>
