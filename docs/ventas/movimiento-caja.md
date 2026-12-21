---
title: 'Movimiento de caja: saldo inicial y cierre'
slug: movimiento-caja
order: 70
type: Guía
aliases: abrir caja, cerrar caja, ingresar el efectivo inicial, el saldo no coincide,
  retirar de caja, ver el total de ventas del día, conceptos de caja, crear un concepto,
  cambiar el nombre de un concepto, borrar un concepto, filtrar la caja por concepto,
  cuánto gasté en luz
---

# Movimiento de caja: saldo inicial y cierre

El movimiento de caja concilia el dinero físico con el sistema. Está en **pagos → movimiento de caja**.

### Qué se registra solo

La mayoría de los movimientos no los cargas a mano: el sistema los genera al operar.

- Cada **venta** genera un ingreso, desglosado por la forma en que se cobró.
- Cada **pago de comisiones** genera un egreso, que aparece **en rojo**.
![El efectivo en caja de cada local, con la línea «En este período» para los medios que no son efectivo, y los movimientos del período](/assets/movimiento-caja/28e21731a2fa.webp)

![Egreso por el pago de una comisión](/assets/movimiento-caja/8cb01f5718dc.webp)

### Cómo leer la pantalla

Arriba a la derecha está el **Efectivo en caja**. Cada fila muestra fecha, descripción, local y el importe en la columna del medio de pago que corresponda: **CONTADO**, **C.D.T.** (crédito, débito y transferencia), **VALE** o **MP** (Mercado Pago). Al pie de la lista está el total del día, como **Efectivo total**.

Los medios que no son efectivo se muestran aparte, con la aclaración de que **no cambian el efectivo**. Y si las tiendas que estás viendo usan monedas distintas, el total se muestra por moneda en vez de sumarse en uno solo.

Puedes filtrar por rango de fechas, tipo de movimiento, local, medio de pago y concepto, y bajar el resultado con **descargar**.

### Cargar el saldo inicial

1. Entra a **pagos → movimiento de caja**.
1. Haz clic en **Nuevo Movimiento**.
1. Elige la **Tienda** del movimiento: es la caja de la que entra o sale el dinero, y es obligatoria. Para la caja de tu tienda online, elige **Web**: aparece si eres Administrador o si tu usuario tiene el canal **Web**.
1. Carga un ingreso con el concepto "saldo inicial".
### Administrar los conceptos

El concepto dice por qué entró o salió el dinero (por ejemplo, "Luz"). Para cambiar la lista que se ofrece al registrar un movimiento, toca **Conceptos**, arriba a la derecha de la pantalla de movimientos de caja.

- **Crear:** escribe el nombre en **Nuevo concepto** y toca **Crear concepto**. No hace falta registrar un movimiento.
- **Renombrar:** abre las acciones del concepto, elige **Renombrar**, escribe el nombre nuevo y toca **Guardar**. Los movimientos que ya lo tenían pasan a mostrar el nombre nuevo.
- **Eliminar:** abre las acciones del concepto, elige **Eliminar** y confirma. Ya no se ofrece al registrar un movimiento, pero los movimientos que lo tienen lo conservan. Si vuelves a crear un concepto con ese nombre, se ofrece otra vez.
Si ves el aviso *Ya hay un concepto de caja que se llama o se llamó…*, ese nombre lo usa o lo usó otro concepto: elige uno distinto. Los conceptos que usa el sistema, como el de los pagos de órdenes o el de las comisiones, no aparecen en esta lista y no se pueden cambiar.

### Notas importantes

- Los medios que no son efectivo (débito, transferencia, vales) **no restan del saldo en caja**, porque ese saldo refleja el efectivo físico. Igual quedan registrados en su columna.
- Para sumar esos medios, descarga el Excel filtrando por medio de pago.
!!! tip "Tip"
    El total facturado de un período se ve en Órdenes, filtrando por fechas y descargando el Excel.

<p class="doc-aliases" markdown>Términos relacionados: abrir caja, cerrar caja, ingresar el efectivo inicial, el saldo no coincide, retirar de caja, ver el total de ventas del día, conceptos de caja, crear un concepto, cambiar el nombre de un concepto, borrar un concepto, filtrar la caja por concepto, cuánto gasté en luz</p>
