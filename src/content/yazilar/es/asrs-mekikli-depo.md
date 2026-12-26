---
title: "Shuttle de palés en canales profundos"
seo: "¿Qué es un AS/RS con shuttle de palés?"
description: "En un AS/RS con shuttles hay un vehículo por nivel y los palés van uno tras otro en el canal. Profundidad, elevador y supuestos en 3D, comparados con otros tipos."
answer: "Un AS/RS con shuttle de palés no tiene transelevador. En cada nivel, un vehículo sobre carriles lleva el palé a la boca del canal, un shuttle pequeño lo mete dentro y un elevador une los niveles. Como los palés van uno tras otro, hacen falta menos pasillos y sube la densidad; a cambio, no se llega directamente a todos los palés."
date: 2026-12-25
updated: 2026-12-26
category: Maliyet
tags: [AS/RS, shuttle, estantería shuttle, almacén, estanterías]
---

En un almacén con transelevadores trabaja una máquina por pasillo; si está ocupada, el palé siguiente espera. El almacén con shuttles reparte ese trabajo entre los niveles. En 5 niveles pueden trabajar 5 vehículos a la vez. Entonces el límite lo pone el elevador. Como en un edificio con un solo ascensor: aunque haya un portero en cada planta, todos esperan ante la misma puerta.

## Cómo funciona

<div data-gorsel="asrs-mekik-sistem"></div>

1. El palé llega al elevador por el transportador y sube a su nivel.
2. El **carro** del pasillo de ese nivel lo lleva a la boca del canal.
3. El **shuttle** sale del carro, entra en el canal bajo el palé y lo deja en el sitio libre.
4. La salida sigue el orden contrario.

Algunos sistemas no tienen carro; un shuttle de 4 direcciones circula por el pasillo y por el canal. En el cálculo previo, ambos se cuentan como vehículos por nivel más elevadores.

## Medidas del módulo

<div data-gorsel="asrs-mekik-modul"></div>

- **Profundidad del canal:** número de palés seguidos. Es la decisión más importante de este tipo y va de unos pocos palés a 20.
- **Ancho del canal:** un palé más la holgura de los carriles a ambos lados. No hay 3 palés por módulo como con el transelevador; cada canal tiene sus carriles.
- **Paso entre niveles:** altura del palé y su carga más la del shuttle y el carril. Por eso es algo mayor con el mismo palé.
- **Ancho de pasillo:** según el ancho del carro y del palé.

## Elegir la profundidad

En un canal va un solo producto. Si un producto tiene 6 palés, en un canal de 20 quedan 14 sitios vacíos. La regla es sencilla: **el canal no debe ser más profundo que el número de palés de un producto en el mismo lote.** Piense en quien va sentado al fondo de un minibús lleno: si baja en la primera parada, todos los de delante tienen que levantarse.

| Palés por producto | Canal de 5 | Canal de 10 | Canal de 20 |
|---:|---:|---:|---:|
| 5 | 100 % lleno | 50 % lleno | 25 % lleno |
| 10 | 100 % lleno | 100 % lleno | 50 % lleno |
| 20 | 100 % lleno | 100 % lleno | 100 % lleno |

En un canal que se atiende por un solo lado, el último palé en entrar es el primero en salir. Si debe salir primero el primero que entró, hace falta un pasillo en cada extremo. Con productos que caducan, decídalo al principio. Si pone el yogur nuevo delante en la nevera, el de atrás caduca. Aquí pasa lo mismo, pero con palés.

## Nuestros supuestos

<div data-gorsel="asrs-kabul-mekik"></div>

En este tipo no saco la capacidad solo del número de pasillos, porque la profundidad del canal cambia mucho de un proyecto a otro. La capacidad en palés se introduce desde el proyecto, y los vehículos y elevadores se calculan con los movimientos por hora. Por los carriles de los canales, hay más acero por palé que en la estantería interior con transelevador.

## Ejemplo de cálculo

<div data-gorsel="asrs-ornek-mekik"></div>

Añadir vehículos es fácil; añadir un elevador después es difícil. Si el movimiento va a crecer, deje el hueco del elevador en el primer proyecto. Quien haya intentado poner un ascensor en un edificio ya terminado sabe bien lo que significa.

## Frente a otros tipos

<div data-gorsel="asrs-kiyas-mekik"></div>

<div data-gorsel="asrs-kiyas-tablo"></div>

El [almacén con transelevadores](/es/posts/pallet-stacker-crane-asrs) gana con muchos productos, y el de shuttles con muchos palés del mismo producto. También fallan de otra manera: si se para un transelevador, espera todo el pasillo; si se para un shuttle, solo se ve afectado su nivel. Si hay un único elevador, su avería para todos los niveles.

## Cuándo elegirlo

- Pocos productos y muchos palés: bebidas, alimentación, frío.
- Muchos movimientos por hora.
- Un edificio bajo pero ancho.
- Un movimiento que crecerá con los años añadiendo vehículos.

La estantería de shuttles también puede sostener la cubierta y la fachada. Entonces se suman las reglas del [almacén autoportante](/es/posts/rack-supported-asrs-warehouse).

## Preguntas frecuentes

**¿Es AS/RS una estantería shuttle servida con carretilla?**
Si una carretilla mueve el shuttle de canal en canal, el sistema es semiautomático. Si lo hacen un carro, un elevador y el software, se considera AS/RS. La versión semiautomática está en el [artículo sobre tipos de estanterías](/es/posts/warehouse-racking-system-types).

**¿Hace falta un shuttle por nivel?**
No. En algunos sistemas el vehículo cambia de nivel con el elevador. Se necesitan menos vehículos, pero ese tiempo resta movimientos por hora.

**¿Qué pasa si se agota la batería?**
El shuttle se carga entre trabajos, en el carro o en un punto de carga. Sume ese tiempo al cálculo de capacidad y prevea un vehículo de reserva si el almacén no para entre turnos.
