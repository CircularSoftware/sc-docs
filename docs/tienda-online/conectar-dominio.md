---
title: Conectar tu propio dominio
slug: conectar-dominio
order: 30
type: Guía
aliases: conectar mi dominio, comprarlo en godaddy, apuntar el dominio, a dónde apunto
  los DNS, delegar el dominio, sacar el softwarecircular.com.uy, google muestra la
  dirección vieja, agregar mi dominio a search console, sitemap, redirigir a mi dominio,
  mi dominio dejó de funcionar, elegir la dirección principal, tengo dos dominios,
  cambiar el dominio principal
---

# Conectar tu propio dominio

Tu tienda arranca en un subdominio nuestro, y puedes conectar tu dominio propio.

### Pasos

1. Compra tu dominio (por ejemplo en GoDaddy).
1. Escríbenos dónde está alojado.
1. Te pasamos los servidores/registros DNS a los que apuntar (o coordinamos el acceso para configurarlo).
!!! tip "Tip"
    El cambio puede tardar unos días en propagarse; durante ese tiempo la web puede no estar disponible.

### Qué pasa cuando tu dominio queda activo

En **Configuración › Dominios** ves el estado de tu dominio. Cuando dice **Activo**, pasa a ser la dirección principal de tu tienda:

- Quien entra por la dirección de Circular llega solo a la misma página en tu dominio. Los enlaces que ya compartiste siguen funcionando.
- Los emails a tus clientes y lo que leen los buscadores usan tu dominio.
- El panel no cambia: puedes seguir entrando por la misma dirección de siempre.
### Elegir cuál es tu dirección principal

Si tienes más de un dominio activo, la dirección principal es el primero que agregaste, salvo que elijas otro. Lo puede hacer un usuario **Administrador**:

1. Entra a **Configuración › Dominios**.
1. En **Tus dominios**, busca el dominio que quieres usar. Tiene que estar en **Activo**.
1. Toca **Usar como dirección principal**.
Ese dominio queda marcado como **Dirección principal**, y tus otras direcciones, la de Circular incluida, llevan a él. Si deja de estar activo o lo quitas, la dirección principal pasa a ser el primero de tus otros dominios activos o, si no hay ninguno, la de Circular.

### Qué conviene hacer después

- **Google Search Console.** Agrega tu dominio ahí y envía tu sitemap, que es la dirección de tu tienda terminada en `/sitemap.xml` (por ejemplo, `https://www.mitienda.com/sitemap.xml`). Así Google conoce antes la dirección nueva.
- **Anuncios de catálogo.** Si usas el feed de productos en Meta o en Google, copia otra vez la URL del feed y pégala ahí: con el dominio activo, empieza con tu dominio. Mira [Conectar tu catálogo a los anuncios de Meta y Google](feed-catalogo-anuncios.md).
### Tener en cuenta

- **Tus clientes tienen que volver a iniciar sesión una vez.** Quien había ingresado en la dirección de Circular ingresa de nuevo en tu dominio.
- **Si tu dominio deja de apuntar a tu tienda, deja de estar activo.** Lo revisamos cada hora. Si cambias el DNS o vence el certificado, el estado pasa a **Esperando DNS** o a **Certificado en curso**, y mientras tanto la tienda vuelve a funcionar en la dirección de Circular (o en otro de tus dominios, si tienes otro activo). No dejes vencer el dominio ni cambies sus registros sin avisarnos.

<p class="doc-aliases" markdown>Términos relacionados: conectar mi dominio, comprarlo en godaddy, apuntar el dominio, a dónde apunto los DNS, delegar el dominio, sacar el softwarecircular.com.uy, google muestra la dirección vieja, agregar mi dominio a search console, sitemap, redirigir a mi dominio, mi dominio dejó de funcionar, elegir la dirección principal, tengo dos dominios, cambiar el dominio principal</p>
