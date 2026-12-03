---
title: Sección web para proveedores
slug: web-proveedoras
order: 60
type: Guía
aliases: el proveedor no ve sus comisiones, la proveedora no ve sus comisiones, mis
  ventas aparece vacío, cómo entra el proveedor a la web, no le aparecen las comisiones
  en la web, iniciar sesión proveedor, mi cuenta sitio web, solicitar transferencia,
  la proveedora quiere cobrar por transferencia, cargar cuenta bancaria, datos bancarios
  de la proveedora, disponible para cobrar, transferencia solicitada, mínimo para
  solicitar, monto mínimo para pedir la transferencia, no me deja solicitar la transferencia,
  solicitar transferencia deshabilitado, texto de revisar solicitud, avisar que la
  transferencia tiene costo
---

# Sección web para proveedores

Las personas que dejan mercadería pueden entrar al sitio web y ver sus comisiones ellas mismas, sin pedirlas por WhatsApp. Esta guía es para que sepas cómo se ve del lado de la persona y qué revisar cuando algo no aparece.

### Cómo entra la persona

Desde el sitio web, arriba a la derecha, **INGRESAR**. Puedes llegar al sitio desde **mi sitio web** en el menú del backoffice.

![Sitio web con el botón INGRESAR](/assets/web-proveedoras/544d251d118a.webp)

Se puede iniciar sesión con usuario y contraseña o con **continuar con Google**, que es lo más rápido.

### Qué ve una vez adentro

Desplegando su nombre, en **mi cuenta**, tiene cuatro secciones:

- **mis datos** — sus datos personales, que puede corregir ella misma.
- **mis órdenes** — lo que compró.
- **mis ventas** — las comisiones que le corresponden por la mercadería que dejó. Si activaste el pedido de transferencia, desde ahí también puede pedirte la transferencia de las que están para abonar (ver abajo).
- **favoritos**
![Sección mi cuenta en el sitio web](/assets/web-proveedoras/140ba68bce92.webp)

Lo que aparece en **mis ventas** es exactamente lo mismo que ves tú en el backoffice, en la ficha de esa persona, pestaña **Comisiones**. Si ahí no hay comisiones para cobrar, del lado de la persona también va a figurar vacío.

![Comisiones en el backoffice](/assets/web-proveedoras/448ac470864f.webp)

### Pedir la transferencia de sus comisiones

!!! danger "Importante"
    El pedido de transferencia viene apagado. Para que la persona pueda pedirla, entra a **Configuración › Tienda web › Ajustes de la tienda**, abre la pestaña **Checkout** y, en **Comisiones de vendedores**, prende **Permitir pedir la transferencia desde la web** y toca **Guardar**. Solo se puede prender con **Mostrar comisiones a los vendedores** prendido. Con el pedido apagado, la persona sigue viendo sus comisiones en **mis ventas**, pero sin la tarjeta **Disponible para cobrar** ni **Solicitar transferencia**.

Debajo de ese interruptor hay dos campos más. Solo se pueden editar con el pedido prendido, y no se borran si lo apagas:

- **Texto al revisar el pedido**: lo que la persona lee en **Revisar solicitud** antes de confirmar, en lugar del texto de siempre (*La tienda revisa la solicitud y hace la transferencia. Te avisamos por email cuando esté abonada.*). Sirve, por ejemplo, para avisar que la transferencia tiene un costo o invitar a cobrar en el local. Si lo dejas vacío, se muestra el de siempre.
- **Monto mínimo para pedir la transferencia**: con menos comisiones para abonar, la persona no puede pedirla. Va sin decimales. Vacío o 0 es sin mínimo.
Arriba de **mis ventas**, la tarjeta **Disponible para cobrar** muestra cuánto tiene para abonar y cuánto le queda pendiente. Cuando tiene algo para cobrar, la persona:

1. Toca **Solicitar transferencia**. Se abre **Revisar solicitud**, con el monto (**Vas a cobrar**) y las comisiones que se transfieren.
1. Revisa la cuenta en **Se transfiere a**. Si todavía no cargó una, toca **Agregar datos bancarios**; para cambiarla, **Editar**. Elige su **Banco**, escribe el **Número de cuenta** (solo números, sin guiones ni espacios) y toca **Guardar**.
1. Toca **Confirmar solicitud**.
Si fijaste un mínimo y lo que tiene para abonar no llega, **Solicitar transferencia** se ve deshabilitado, con el aviso *Mínimo para solicitar*, que le dice el mínimo de la tienda y cuánto tiene ella. Con un monto igual al mínimo ya puede pedirla. El mínimo es solo para el pedido desde la web: cuando le pagas tú desde su ficha, no se aplica.

El pedido incluye todas sus comisiones para abonar. En **mis ventas** pasa a verse como **Transferencia solicitada**, y a ti te llega a **Pagos pendientes**: cómo cerrarlo está en [Pagar comisiones a proveedoras](../pagos/pagar-comisiones.md). Cuando lo marcas pagado, a la persona le llega el mail de siempre.

!!! tip "Tip"
    La persona no puede cancelar un pedido que ya hizo. Si hay que anularlo, se cancela desde **Pagos pendientes**.

### Si un proveedor dice que no ve sus comisiones

!!! danger "Importante"
    Lo primero a revisar es el **correo electrónico**. El sistema cruza la cuenta del sitio web con la ficha de cliente por email: si la persona se registró con un correo distinto al que figura en su ficha, no hay forma de vincular las comisiones y le va a aparecer todo vacío.

Entra a su ficha en **clientes**, compara el email con el que usó para registrarse y corrígelo si no coinciden.

<p class="doc-aliases" markdown>Términos relacionados: el proveedor no ve sus comisiones, la proveedora no ve sus comisiones, mis ventas aparece vacío, cómo entra el proveedor a la web, no le aparecen las comisiones en la web, iniciar sesión proveedor, mi cuenta sitio web, solicitar transferencia, la proveedora quiere cobrar por transferencia, cargar cuenta bancaria, datos bancarios de la proveedora, disponible para cobrar, transferencia solicitada, mínimo para solicitar, monto mínimo para pedir la transferencia, no me deja solicitar la transferencia, solicitar transferencia deshabilitado, texto de revisar solicitud, avisar que la transferencia tiene costo</p>
