---
title: Preguntas frecuentes
icon: material/help-circle
hide:
  - toc
---

# Preguntas frecuentes

Respuestas rápidas a las dudas más comunes. Tocá una pregunta para ver la respuesta.

## Catálogo

<a id="fotos-productos"></a>
??? question "No puedo subir las fotos de un producto"
    Las imágenes deben ser JPG, PNG o WEBP y medir al menos 500x500 píxeles.

    ### Si usas iPhone (fotos HEIC)

    1. Abre Ajustes → Cámara → Formatos.
    1. Elige "Más compatible" para que las fotos se guarden como JPEG.
    ### Pasos para cargarlas

    1. Entra al producto ya creado.
    1. Sube las fotos (el sistema ajusta el tamaño para la web).
    1. Elige la portada.
    !!! tip "Tip"
        Si una foto pesa mucho o tiene un formato no aceptado, dará error. Baja la resolución o conviértela a JPG.
    <p class="doc-aliases" markdown>Términos relacionados: no me deja subir la foto, qué formato, las fotos quedan en baja calidad, HEIC, se ven como iconos, no acepta la imagen</p>

<a id="estados-producto"></a>
??? question "Estados de un producto y por qué no se pueden eliminar"
    Los productos no se eliminan: se **pausan**. Así dejan de estar disponibles sin perder su historial.

    ### Pasos

    1. Entra a Productos y busca el producto.
    1. En la columna "Acciones" cambia el estado a "Pausado".
    ### Estados posibles

    - **Pendiente de aprobación**: recién cargado, no se vende ni se muestra en la web.
    - **Sin precio**: se guardó sin precio. No se vende ni se muestra en la web hasta que le pones precio editándolo; ahí pasa solo a **Disponible** (o a **Pendiente de aprobación**). Ver la guía [Precios sugeridos: que el panel proponga el precio de cada prenda](catalogo/precios-sugeridos.md).
    - **Disponible**: a la venta.
    - **Vendido**: se marca solo al concretar la venta. Si esa venta después se devuelve, el producto vuelve automáticamente a **Disponible** y se puede vender de nuevo (ver la guía *Devoluciones y cambiar el estado de una orden*).
    - **Pausado**: fuera de circulación.
    !!! tip "Tip"
        Si duplicaste un producto por error, páusalo. Para eliminarlo definitivamente, pásanos el código y lo damos de baja.
    <p class="doc-aliases" markdown>Términos relacionados: cómo elimino un producto, borrar una prenda cargada mal, subí dos veces lo mismo, quedan dobles, cómo pauso un producto, anular un código</p>

<a id="que-impresora-comprar"></a>
??? question "Qué impresora de etiquetas comprar para el local"
    Con una impresora **Brother QL** (como la QL-800), las etiquetas se imprimen directo desde la página, sin archivo ni otro programa. Con cualquier otra impresora, el sistema genera un archivo con el nombre y el código de cada producto, que se carga en el software de la impresora. Aquí encuentras qué características debe cumplir esa impresora para que funcione con el archivo, y cómo buscarla en el marketplace de tu país.

    Si ya tienes la impresora y lo que necesitas es imprimir, ve a [Imprimir etiquetas de productos](catalogo/imprimir-etiquetas.md).

    ### Lo mínimo que debe cumplir

    Para imprimir con el archivo no importa la marca. Lo que importa es que cumpla estas características.

    | Característica | Qué buscar | Por qué importa |
    | --- | --- | --- |
    | Tipo de impresora | De etiquetas, de escritorio (no una impresora de tickets ni una común de oficina) | Las de tickets imprimen en rollo continuo sin adhesivo y no sirven para etiquetar producto |
    | Tecnología | Transferencia térmica, idealmente que también haga térmica directa | La transferencia térmica usa una cinta y la etiqueta dura años. La térmica directa se borra con el calor, el sol y el roce |
    | Ancho de impresión | 4 pulgadas (entre 104 y 110 mm) | Te deja usar cualquier tamaño de etiqueta comercial y no te limita a futuro |
    | Resolución | 203 dpi como mínimo | Es suficiente para un código de barras en una etiqueta pequeña. 300 dpi solo hace falta en etiquetas muy pequeñas |
    | Conexión | USB. Ethernet (cable de red) si vas a imprimir desde más de una computadora | Con USB la impresora queda atada a una sola computadora |
    | Memoria | Cuanta más, mejor | Con poca memoria, mandar 300 etiquetas juntas puede trabar la impresión. Hay equipos de 8 MB y equipos de 128 MB en el mismo rango de precio |
    | Lenguaje de impresión | ZPL, EPL o TSPL (o que los emule) | Son los estándares del rubro: garantizan compatibilidad con el software de etiquetas |
    | Software incluido | Que permita importar un archivo con la lista de productos | Es el punto crítico. Lo explicamos abajo |
    | Servicio en tu país | Que la marca tenga distribuidor o servicio técnico local | El cabezal es la pieza que se gasta y es cara. Sin repuestos, la impresora se vuelve descartable |

    !!! tip "Tip"
        Marcas que cumplen y tienen presencia en la región: **Zebra**, **Honeywell**, **TSC**, **Godex**, **Argox**, **Bixolon** y **Elgin** (muy común en Brasil).

    ### El punto que más se pasa por alto: el software

    Salvo con una Brother QL, el sistema no imprime directo en la impresora. Genera un archivo con el nombre y el código de tus productos, y ese archivo se carga en el software de la impresora, que es donde se arma el diseño de la etiqueta.

    Aquí está el problema: **varios de los programas gratuitos que vienen con las impresoras no pueden importar archivos**. Sirven para diseñar una etiqueta y escribir el dato a mano, pero no para imprimir una lista.

    | Software | Con qué impresoras viene | ¿Importa una lista desde un archivo? |
    | --- | --- | --- |
    | BarTender UltraLite | Zebra, TSC, Honeywell y otras marcas, como versión gratuita | No. Imprimir desde hojas de cálculo, archivos de texto o bases de datos requiere pagar una edición superior |
    | ZebraDesigner Essentials | Zebra, versión gratuita | No. La conexión a Excel o CSV está solo en ZebraDesigner Professional, que es de pago |
    | GoLabel / GoLabel II | Godex, incluido y gratuito | Sí. Importa datos desde CSV, Excel o base de datos |

    !!! danger "Importante"
        Antes de comprar, hazle esta pregunta exacta al vendedor: **"¿el software que viene incluido permite imprimir una lista de etiquetas importando un archivo?"**. Si la respuesta es no, vas a tener que pagar una licencia aparte o elegir otro equipo. Es el costo oculto más común en esta compra.

    ### ¿Con cinta o sin cinta?

    Es la decisión que más cambia el resultado y la que más se subestima.

    |   | Térmica directa (sin cinta) | Transferencia térmica (con cinta) |
    | --- | --- | --- |
    | Cómo imprime | Quema un papel sensible al calor | Transfiere tinta desde una cinta al papel |
    | Cuánto dura la etiqueta | Meses. Se pone gris con el calor, el sol y el roce | Años |
    | Costo del equipo | Más bajo | Más alto |
    | Costo por etiqueta | Apenas más bajo | La cinta agrega muy poco: rinde miles de etiquetas por rollo |
    | Cuándo es suficiente | Etiquetas de envío, o producto que rota rápido | Producto que queda semanas o meses en exhibición |

    Para una tienda que etiqueta prendas que quedan colgadas en el local, la transferencia térmica es la opción correcta. El ahorro de la térmica directa está en el equipo, no en el uso diario.

    !!! tip "Tip"
        Los equipos que hacen las dos cosas te dejan empezar sin cinta y pasar a cinta más adelante, sin cambiar de impresora.

    ### Qué tipo de código de barras usar

    Cuando el software te pida elegir la simbología, usa **Code 128**.

    El otro código conocido, el EAN-13, es el de góndola de supermercado y requiere contratar un prefijo de empresa con GS1, que se paga y se renueva. Solo tiene sentido si tu producto se va a vender en el sistema de otro comercio. Code 128 no requiere registrarse con nadie, acepta letras y números, ocupa poco espacio y lo lee cualquier lector del mercado.

    ### Cómo buscarla en tu país

    Mercado Libre opera en la mayoría de los países de la región y suele ser el lugar más rápido para comparar. En varios mercados conviene además pedir cotización a un distribuidor local de Zebra o TSC: a veces el precio es parecido y el servicio posventa es mucho mejor.

    | País | Dónde buscar |
    | --- | --- |
    | Argentina | Mercado Libre Argentina, distribuidores locales de Zebra y TSC |
    | Uruguay | Mercado Libre Uruguay, distribuidores locales |
    | Paraguay | Mercado Libre Paraguay, importadores de equipamiento comercial |
    | Chile | Mercado Libre Chile, Falabella |
    | Colombia | Mercado Libre Colombia, Falabella |
    | Perú | Mercado Libre Perú, Falabella |
    | México | Mercado Libre México, Amazon México |
    | Brasil | Mercado Livre Brasil, Amazon Brasil |

    Qué escribir en el buscador:

    - `impresora de etiquetas térmica 4 pulgadas`
    - `impresora de código de barras transferencia térmica`
    - `etiquetadora código de barras`
    - En Brasil: `impressora de etiquetas transferência térmica`
    - O directo por marca y modelo: `Zebra ZD220`, `Honeywell PC42e`, `TSC TE200`, `Godex GE300`
    !!! warning "Atención"
        Las fichas técnicas de los marketplaces suelen estar mal cargadas. Es muy común encontrar equipos publicados como "transferencia térmica" cuya propia descripción aclara que no usan cinta. Lee siempre la descripción del vendedor, no solo el cuadro de características, y si hay contradicción pregunta antes de comprar.

    ### Cuánto cuesta

    Los precios cambian bastante entre países por impuestos de importación, así que tómalo como orientación y verifica en tu mercado:

    | Rango | Qué consigues |
    | --- | --- |
    | Desde unos USD 100 | Equipos genéricos de 4 pulgadas, solo térmica directa, USB, poca memoria y sin repuestos locales |
    | Entre USD 250 y 500 | Equipos de marca con transferencia térmica, el rango donde está la mayoría de las opciones recomendables |
    | Más de USD 900 | Equipos industriales, pensados para línea de producción. Sobredimensionados para una tienda |

    ### Qué más necesitas comprar

    - **Rollos de etiquetas autoadhesivas** del tamaño que uses. Los tamaños más comunes para etiquetar producto son 50 x 25 mm y 40 x 25 mm.
    - **Cinta (ribbon)**, si elegiste transferencia térmica. Tiene que coincidir en ancho con la etiqueta y en diámetro del tubo con la impresora.
    - **Un lector de código de barras USB**, del tipo que funciona como teclado: se conecta, escaneas y el código aparece donde esté el cursor, sin instalar nada. Para Code 128 es suficiente un lector 1D común.
    ### Qué pasa después

    Una vez que tienes la impresora conectada y su software instalado, el flujo queda así: descargas el archivo desde el botón **Etiquetas**, lo cargas en el software de la impresora y ajustas ahí el diseño y el tamaño. Cada etiqueta sale con el nombre del producto y con el mismo código con el que el sistema lo identifica.

    El diseño y el tamaño de la etiqueta se configuran una sola vez en el software de la impresora, no en el sistema. Después de eso, imprimir es solo repetir el paso de cargar el archivo.

    !!! tip "Tip"
        Si tienes dudas con la configuración de tu impresora, escríbenos y te ayudamos.
    <p class="doc-aliases" markdown>Términos relacionados: qué impresora necesito, cuál impresora me sirve, comprar impresora de etiquetas, impresora de códigos de barra, qué impresora recomiendan, dónde compro la impresora, impresora térmica para etiquetas, características de la impresora, la etiqueta se borra, brother ql-800, impresora brother</p>

## Cuenta

<a id="proveedoras-comisiones-web"></a>
??? question "Que tus proveedoras vean sus comisiones (activación)"
    Tus proveedoras pueden registrarse en la web para ver las comisiones que van generando.

    ### Pasos

    1. La proveedora entra a la web y crea su cuenta con su correo.
    1. Confirma la cuenta con el enlace que le llega por mail (paso indispensable; suele caer en Spam).
    1. Ya activa, ingresa a su perfil y ve sus comisiones.
    !!! tip "Tip"
        Si figura como "pendiente de activación", reenvíale el mail de activación desde la sección Clientes.

    Para ver cómo se ve del lado de la persona, qué encuentra en **mi cuenta** y qué revisar cuando las comisiones le figuran vacías, mira la guía *Sección web para proveedores*.
    <p class="doc-aliases" markdown>Términos relacionados: mi proveedora no puede entrar, no le llega el mail de activación, pendiente de activación, ver sus comisiones, la cuenta no puede ser confirmada</p>

<a id="email-obligatorio-cliente"></a>
??? question "El email es obligatorio al crear un cliente"
    Al crear un cliente el correo es obligatorio, porque por ahí viajan las ventas y comisiones.

    ### Si no tienes el correo real

    1. Carga un correo ficticio (por ejemplo nombre + gmail).
    1. Activa la opción "desactivar envío de mails" en la ficha del cliente.
    1. Para el identificador puedes usar el tipo "Otros" con un código interno.
    !!! tip "Tip"
        Cuando consigas el correo real, cárgalo para que la persona reciba sus comprobantes y avisos.

    !!! video "Video"
        Ver el video tutorial: [https://youtu.be/Y-75z5Cvny4](https://youtu.be/Y-75z5Cvny4)
    <p class="doc-aliases" markdown>Términos relacionados: el mail es obligatorio, no tengo el correo de la clienta, nos manejamos por whatsapp, puedo inventar un correo, desactivar envío de mails</p>

## Facturación

<a id="errores-facturacion"></a>
??? question "Errores de facturación y notas de crédito"
    Cuando una orden queda con **facturación electrónica: Error**, casi siempre es un problema de conexión con el facturador o de datos fiscales incompletos. En la mayoría de los casos lo puedes resolver tú, sin escribirnos.

    ### Dónde ver qué pasó

    Hay dos lugares:

    - **En la orden**, el bloque de facturación electrónica muestra el estado y el detalle del error.
    - **En Dinero › Facturación**, el listado de todos los comprobantes, con su estado, su tipo y el detalle del error de cada uno. Se puede filtrar por **Solo errores** y por rango de fechas, y bajar todo con **Descargar reporte de facturación**.
    Los estados que vas a ver son **Facturado**, **Pendiente de Facturación**, **Facturando**, **Reintentando**, **Error**, **Falló definitivamente**, **Envío interrumpido: revisar en el proveedor** y **Omitido**.

    ### Cómo resolverlo

    1. Abre la orden y mira el detalle del error.
    1. Si el problema son los datos fiscales, corrígelos en la ficha del cliente o de la proveedora. El caso más común es el documento: si la persona tributa IVA, su identificación tributaria es obligatoria.
    1. Vuelve a la orden y usa **Reintentar facturación**.
    !!! tip "Tip"
        **Reintentar facturación** vuelve a emitir solo lo que falta: lo ya facturado no se emite de nuevo. Al terminar te dice cuántos comprobantes se reintentaron, cuántos se omitieron por estar ya facturados y cuántos quedaron con error.

    !!! warning "Atención"
        Si el estado es **Omitido** por falta del documento de la proveedora, reintentar no alcanza: primero hay que cargar ese dato en su ficha. Sin él, el comprobante por cuenta ajena no se puede emitir.

    !!! warning "Atención"
        Si el error dice que **Biller ya tiene al dueño de estos productos como contacto de cuenta ajena**, con el mismo documento pero otro tipo de documento o nombre, el dato a corregir está en Biller, no en la ficha: corrige ese contacto en Biller con los datos que manda la facturación y luego usa **Reintentar facturación**. Revisa también que la proveedora no esté cargada dos veces con el mismo documento.

    ### Cuando dice **Envío interrumpido: revisar en el proveedor**

    Si facturas con Biller, un comprobante puede quedar con este estado: su envío a Biller se cortó a mitad de camino y no se sabe si Biller llegó a emitirlo. Ese comprobante no se vuelve a enviar solo, y **Reintentar facturación** lo saltea, para no emitir una factura duplicada. Lo decide una persona con rol **Encargado** o superior.

    1. Entra a **Dinero › Facturación** y abre el comprobante (aparece también con el filtro **Solo errores**). En la orden, el bloque de facturación te avisa que hay que abrirlo.
    1. Busca ese comprobante en Biller.
    1. Si está en Biller, completa en **Se emitió** el **Id en Biller**, la **Serie** y el **Número** como figuran allí, y toca **Marcar como emitido**. El id es el número al final de la dirección de la página del comprobante en Biller.
    1. Si no está en Biller, toca **Enviar de nuevo** y confirma con **Sí, enviar de nuevo**.
    !!! warning "Atención"
        Usa **Enviar de nuevo** solo si verificaste en Biller que el comprobante no existe: si sí se emitió, enviarlo de nuevo genera una factura duplicada.

    ### Cuando la orden dice **No aplica**

    Si la facturación electrónica de tu tienda está apagada, las ventas no se facturan: en el bloque de facturación de la orden el estado es **No aplica**. La venta se registra igual.

    Si después se enciende la facturación, esas órdenes muestran el botón **Facturar** en el mismo bloque:

    - Si la orden está finalizada, al tocar **Facturar** se emiten sus comprobantes.
    - Si todavía no está finalizada, al tocar **Facturar** la orden queda para facturarse cuando la finalices.
    !!! tip "Tip"
        **Facturar** lo ven los usuarios **Encargado** o de un rol superior. No aparece en las órdenes canceladas o rechazadas, ni en las que dicen **Desactivado manualmente**.

    ### Notas de crédito

    Las devoluciones y las cancelaciones generan una nota de crédito automática, que referencia el comprobante original. No hay que emitirla a mano.

    Si devuelves o cancelas mientras la orden todavía se está facturando, la devolución se guarda igual y la nota sale cuando termina la facturación.

    Hay dos casos en que la nota no sale sola, y la orden lo avisa en su bloque de facturación:

    | Dice | Significa | Qué hacer |
    | --- | --- | --- |
    | **… devueltos sin nota de crédito: la factura no tenía más para acreditar** | Una nota nunca acredita más de lo que le queda a su comprobante, y ese comprobante ya no tenía más. | Revisa con tu contador si corresponde otro comprobante. |
    | **… devueltos sin nota de crédito: la facturación de la orden está en error** (o **Una devolución quedó sin nota de crédito**, sin monto) | La orden tenía la facturación en error cuando se devolvió, así que la nota no se emitió. | Revisa qué comprobantes salieron y emite la nota que corresponda. |

    ### El comprobante en PDF

    Si facturas en Argentina con ARCA, cada comprobante emitido tiene **Descargar PDF**: lo encuentras en el listado de facturación y también dentro de la orden. Ese PDF es el comprobante imprimible para darle al cliente.

    ### Qué pasa después

    Una vez reintentado y emitido, el comprobante aparece con estado **Facturado** y su número, tanto en la orden como en el listado de facturación. Si después de corregir los datos sigue dando error, escríbenos con el ID de la orden: hay casos que se resuelven de nuestro lado.

    Para entender qué comprobantes genera cada venta, mira [Cómo se factura al vender y al pagar comisiones](facturacion/como-se-factura.md).
    <p class="doc-aliases" markdown>Términos relacionados: facturación electrónica error, no me sale la factura para imprimir, notas de crédito de más, no aparece el comprobante, cuenta ajena con IVA, reintentar facturación, cómo reproceso una factura, descargar reporte de facturación, comprobante omitido, falta documento del proveedor, falló definitivamente, envío interrumpido, revisar en el proveedor, no sé si se emitió la factura, marcar como emitido, enviar de nuevo</p>

## Primeros pasos

<a id="errores-importacion"></a>
??? question "Errores al importar la planilla masiva"
    Si la subida falla, el sistema te devuelve la misma planilla con una hoja extra que indica el error y la fila exacta.

    ### Causas más comunes

    - Usar una planilla vieja: descarga siempre la versión actualizada.
    - Una categoría que no existe: elige una categoría válida del desplegable.
    - Un proveedor que todavía no fue cargado: carga primero los clientes.
    - Un valor de atributo que no está en su lista (*Valor inválido … para el atributo …*): agrégalo primero en Inventario › Productos › Atributos y descarga la plantilla de nuevo.
    - Tildes o caracteres especiales mal codificados en los nombres.
    ### Pasos

    1. Abre la planilla de errores que devuelve el sistema.
    1. Corrige las filas indicadas.
    1. Vuelve a subir la planilla.
    <p class="doc-aliases" markdown>Términos relacionados: subida fallida, generic error, me da error el documento, proveedor original incorrecto, la categoría no existe, caracteres raros por las tildes</p>

## Stock

<a id="varias-unidades"></a>
??? question "Cargar varias unidades iguales de un producto"
    El sistema maneja productos únicos (un código por prenda), algo pensado para segunda mano. Para artículos repetidos usa las copias.

    ### Pasos

    1. Carga un producto como de costumbre.
    1. Indica la cantidad de copias a generar.
    1. El sistema crea varios artículos individuales, cada uno con su propio código.
    !!! tip "Tip"
        Cada copia es un producto independiente (se vende y se etiqueta por separado).
    <p class="doc-aliases" markdown>Términos relacionados: tengo 12 iguales, cómo cargo varias unidades, vender por cantidad, tengo que crear 12 productos, poner la cantidad que hay, 5 del mismo</p>

<a id="como-funciona-el-stock"></a>
??? question "Cómo funciona el stock"
    En el sistema cada producto es una unidad física, no una cantidad. Entender esto evita confusiones.

    ### La idea principal

    - Cada prenda o artículo se carga como un producto con su propio ID.
    - No hay un campo "cantidad en stock" por talle o color: el talle y el color son datos del producto, no unidades separadas.
    - Si tienes varias unidades iguales, creas copias (ver "Cargar varias unidades iguales de un producto").
    ### Cómo baja el stock

    - Un producto deja de estar disponible cuando se vende o cuando lo pausas.
    - Al venderse, pasa a "Vendido" y ya no aparece para vender ni en la web.
    - Para sacarlo de la venta sin venderlo, cámbialo a "Pausado".
    !!! tip "Tip"
        El "stock" es la cantidad de productos "Disponibles" que tienes cargados. Para reponer, cargas nuevas unidades o copias.
    <p class="doc-aliases" markdown>Términos relacionados: no se actualiza el stock, cómo cargo cantidades, cuántas unidades tengo, control de inventario, el stock no baja, no me aparece la cantidad</p>

## Ventas

<a id="finalizar-ordenes"></a>
??? question "Finalizar órdenes para habilitar las comisiones"
    Las comisiones de las proveedoras recién quedan disponibles para pagar cuando la orden está **finalizada**.

    ### Pasos (cierre de mes)

    1. Entra a Órdenes.
    1. Filtra por fecha y local.
    1. Cambia a "Finalizada" cada orden ya entregada.
    !!! tip "Tip"
        Hasta que la orden no queda finalizada, su comisión no aparece en Dinero › Comisiones.
    <p class="doc-aliases" markdown>Términos relacionados: las comisiones no aparecen, no me figura la comisión, hasta que no entrego no la pasa, cerrar el mes, marcar como finalizada</p>
