---
title: Pagar comisiones a proveedoras
slug: pagar-comisiones
order: 10
type: Guía
aliases: cómo pago las comisiones, comisiones a abonar, dónde veo lo que tengo que
  pagar, registrar el pago a la proveedora, comisiones pendientes, pedido desde la
  web, la proveedora pidió la transferencia, solicitud de transferencia, cambió su
  cuenta, no me deja confirmar el pago, tienda desde la que pagás
---

# Pagar comisiones a proveedoras

Cuando una proveedora viene a cobrar, el pago se registra desde su ficha de cliente. Lo que pasa depende del medio de pago: con **efectivo, vale, débito o crédito**, el pago se registra en el momento — el sistema marca las comisiones como abonadas, genera el movimiento de caja, crea el vale si corresponde, factura y le avisa por mail. Con **transferencia o Mercado Pago**, el pago queda en **Pagos pendientes** hasta que alguien lo marca como pagado, porque el dinero sale después.

Si lo activas, la proveedora también puede pedir la transferencia ella misma, desde **Mis Ventas** en la web de la tienda. Viene apagado: se prende en **Configuración › Tienda web › Ajustes de la tienda**, pestaña **Checkout**, con **Permitir pedir la transferencia desde la web**. Ese pedido llega a **Pagos pendientes** como uno más: mira **Un pedido desde la web** más abajo.

### Estados de una comisión

| Estado | Qué significa |
| --- | --- |
| **Pendiente** | La venta ya ocurrió, pero todavía no llegó la fecha de pago. |
| **Para abonar** | Lista para pagar. Es lo que le tienes que dar hoy. |
| **Vencida** | No se cobró dentro del plazo. |
| **Cancelada** | La venta se devolvió o se canceló. |
| **Abonada** | Ya se pagó. |

!!! tip "Tip"
    El día de habilitación del pago de comisiones es configurable. El cambio aplica al mes siguiente.

### Encontrar sus comisiones

Entra a **clientes**, busca a la persona por nombre y abre su ficha. Ahí tienes todo lo suyo repartido en pestañas: **Productos** (la mercadería que dejó), **Ordenes** (lo que compró) y **Comisiones** (lo que se le vendió y le generó comisión).

Entra a **Comisiones**. Por defecto viene filtrado por estado **Para Abonar**, que es justo lo que necesitas.

![Comisiones pendientes de pago](/assets/pagar-comisiones/f3e11dae9fa1.webp)

Arriba de la lista tienes el resumen — **Total pendiente**, **Total pagada** y **Total a pagar** — y cada línea muestra el producto, la tienda y el importe. El número de orden es un link: si quieres ver de qué venta salió esa comisión, haz clic y vas directo a la orden.

### Registrar el pago

Haz clic en **pagar** para pagar todas las que están para abonar, o marca algunas y haz clic en **pagar seleccionado**. Pagar comisiones es solo para usuarios con rol **Administrador**: con otro rol, la lista se ve igual pero sin el botón **pagar** ni las casillas para marcar. Se abre la ventana **Pagar Comisiones Pendientes** con el detalle de cada comisión y el **TOTAL** a abonar.

Elige la forma de **Pago**:

| Opción | Cuándo se usa |
| --- | --- |
| **Efectivo** | Le pagas en el momento. |
| **Débito** / **Crédito** | Según el medio por el que le mandes el dinero. |
| **Transferencia** / **MercadoPago** | Le mandas el dinero después. El pago queda en **Pagos pendientes** hasta que lo marcas como pagado. |
| **Vale** | La persona prefiere dejar el importe como crédito para comprar en la tienda. Completa **Monto a pagar con vale**. |

![Ventana de pago con las formas disponibles](/assets/pagar-comisiones/8b13e0d8d483.webp)

Antes de confirmar, elige la **Tienda desde donde se paga**: es la caja de la que sale el dinero de las comisiones, y es obligatoria. Si tienes un solo local no hay nada que decidir, pero con varios conviene mirarla, porque de ahí va a salir el egreso.

Haz clic en **confirmar**.

- **Efectivo, vale, débito o crédito:** la ventana dice **Pago registrado**. Listo, no hay que hacer nada más.
- **Transferencia o Mercado Pago:** antes de confirmar vas a ver el aviso *El pago queda en «Pagos pendientes» hasta que se marque como pagado*. Al confirmar, la ventana dice **Pago enviado a «Pagos pendientes»** y trae el enlace **Ver pagos pendientes**.
Si un pago en efectivo, vale, débito o crédito no se puede registrar, aparece *No se pudo registrar el pago. Las comisiones siguen pendientes de pago: probá de nuevo.* y no queda nada a medias.

### Cerrar un pago por transferencia o Mercado Pago

1. Entra a **Dinero › Pagos pendientes**. El texto de arriba dice *Pagos a vendedores esperando la transferencia o el pago por Mercado Pago*.
1. Haz la transferencia o el pago por Mercado Pago. En un pago por Mercado Pago, la columna **Datos bancarios** muestra un guion: es normal, no hace falta una cuenta bancaria.
1. Haz clic en **Marcar pagado**. A la pregunta *¿Ya hiciste el pago?*, haz clic en **Confirmar**.
1. Recién ahí el pago se anota en la caja, se factura y se le avisa a la proveedora.
#### Un pedido desde la web

Cuando la proveedora pide la transferencia desde **Mis Ventas**, el pedido aparece en **Pagos pendientes** con la etiqueta **Pedido desde la web** y la cuenta a la que pidió que le transfieras. Incluye todas sus comisiones que estaban para abonar en ese momento. El número junto a **Pagos pendientes**, en el menú, te avisa cuando llega uno nuevo, y si la tienda tiene un email cargado también le llega el aviso **Pedido de transferencia de comisiones**.

1. Haz la transferencia a la cuenta que muestra la fila.
1. Haz clic en **Marcar pagado**.
1. En **Tienda desde la que pagás**, elige la tienda de cuya caja sale el dinero. Hasta que la eliges, **Confirmar** queda apagado.
1. Haz clic en **Confirmar**. El egreso se registra en la caja de esa tienda.
- **Si la fila dice «Cambió su cuenta»**, la persona guardó otra cuenta después de pedir. La que se muestra es la del pedido: si no estás segura de a cuál transferir, consúltale antes.
- **Si aparece** *Para marcarlo pagado necesitás una tienda activa a tu cargo desde la que pagar.*, tu usuario no tiene ninguna tienda desde la que pagar. Lo tiene que marcar alguien que sí tenga una.
- **La proveedora no puede cancelar su pedido.** Si no corresponde pagarlo, cancélalo desde **Pagos pendientes** con **Cancelar pago**: sus comisiones vuelven a quedar para abonar.
- **Si apagas el pedido de transferencia, los pedidos que ya llegaron siguen en Pagos pendientes.** Los puedes marcar pagados o cancelar como siempre; solo dejan de llegar pedidos nuevos.
!!! tip "Tip"
    Los pagos en efectivo que hayan quedado en **Pagos pendientes** de antes de este cambio no se mueven solos: se cierran con **Marcar pagado**.

### Qué pasa después

Con efectivo, vale, débito o crédito, esto pasa en el momento de confirmar. Con transferencia o Mercado Pago, al hacer clic en **Marcar pagado**.

#### Las comisiones pasan a Abonada

Si vuelves a la pestaña Comisiones con el filtro **Para Abonar**, ya no aparece nada. Saca ese filtro y elige el estado **Abonada** para verlas: cada línea ahora muestra la fecha en que se pagó, quién la pagó y desde qué tienda.

![Comisiones ya abonadas](/assets/pagar-comisiones/35dc205171ad.webp)

El histórico queda completo, así que puedes revisar pagos de meses anteriores cambiando el filtro de fechas.

También tienes una pantalla con todos los pagos de comisiones juntos, sin entrar cliente por cliente: **Dinero › Liquidaciones**. Muestra fecha y hora, cliente, montos y método de pago de cada pago registrado, y se puede filtrar por rango de fechas.

#### Si pagaste con vale, se crea el vale

En **vales** aparece uno nuevo a nombre de la persona, por el importe pagado y en estado **Activo** — o sea, todavía sin usar. En su ficha, el campo **Origen Vale** dice *Pago comisiones*.

![Vale generado por el pago de comisiones](/assets/pagar-comisiones/6c0344dd9de2.webp)

El título del vale es su identificador, y es lo que se usa para aplicarlo cuando esa persona compre algo.

#### Se registra la salida de caja

En **pagos → movimiento de caja** queda el egreso, **en rojo** porque es dinero que sale. La descripción indica de quién era la comisión y de qué mes.

El importe cae en la columna del medio con el que pagaste: si fue un vale va a **VALE**, y si fue efectivo, crédito, débito, transferencia o MercadoPago aparece en **CONTADO**, **C.D.T.** o **MP** según corresponda.

![Movimiento de caja del pago](/assets/pagar-comisiones/8cb01f5718dc.webp)

#### Se le avisa por mail

La persona recibe automáticamente un correo avisándole que se le pagaron comisiones y por qué monto.

![Mail de comisiones pagadas](/assets/pagar-comisiones/2f3d2ea751c6.webp)

Si el pago fue con vale, además recibe un segundo mail con el número del vale generado.

!!! video "Video"
    Ver el video tutorial: [https://youtu.be/F0PAr31s0I0](https://youtu.be/F0PAr31s0I0)

<p class="doc-aliases" markdown>Términos relacionados: cómo pago las comisiones, comisiones a abonar, dónde veo lo que tengo que pagar, registrar el pago a la proveedora, comisiones pendientes, pedido desde la web, la proveedora pidió la transferencia, solicitud de transferencia, cambió su cuenta, no me deja confirmar el pago, tienda desde la que pagás</p>
