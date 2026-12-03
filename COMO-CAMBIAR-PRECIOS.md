# Cómo cambiar precios, promos y stock de Punto Sano

Todos los precios de la web están en un solo archivo: **precios.js**.
Lo que cambies ahí aparece en la página en 1 o 2 minutos. No necesitás a nadie.

## Pasos (desde el celular o la compu)

1. Entrá a **github.com/francogavazza/punto-sano** con tu cuenta.
2. Tocá el archivo **precios.js**.
3. Tocá el **lápiz** (Edit this file), arriba a la derecha.
4. Buscá el producto (cada línea dice su nombre al final, después de `//`).
5. Cambiá solo los números o `true` / `false`.
6. Bajá hasta el final y tocá **Commit changes** (y otra vez **Commit changes** en la ventanita).
7. Esperá 1 o 2 minutos y recargá la web.

## Qué significa cada dato

| Dato | Ejemplo | Qué hace |
|---|---|---|
| `precio` | `precio: 6000` | Precio por unidad. Sin puntos: 6000, no 6.000 |
| `precio: 0` | `precio: 0` | Muestra "Precio a confirmar" y no se puede comprar |
| `promo2` | `promo2: 5000` | Precio de **cada uno** llevando 2 o más (budines y pizza). `0` = sin promo |
| `promo6` | `promo6: 16000` | Precio de la **media docena** (alfajores). `0` = sin promo |
| `stock` | `stock: false` | `false` = "Sin stock", no se puede comprar. `true` = vuelve a estar disponible |

## Ejemplos

Subir el budín de vainilla a $6.500:
`"b-vainilla": { precio: 6500, promo2: 5000, stock: true },`

Sacar la promo del budín de limón:
`"b-limon": { precio: 7000, promo2: 0, stock: true },`

Poner sin stock el pan de coco:
`"p-coco": { precio: 17000, stock: false },`

## Reglas para no romper nada

- No borres comillas `" "`, llaves `{ }` ni comas `,`.
- Los precios van sin punto ni signo $.
- Si algo sale mal, en GitHub podés volver atrás: abrí **precios.js** → **History** → elegí la versión anterior.

## Lo que este archivo NO cambia

Fotos, textos, productos nuevos o eliminar productos. Para eso pedímelo.
