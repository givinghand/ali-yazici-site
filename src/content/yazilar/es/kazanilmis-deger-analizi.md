---
title: "Leer el rendimiento de coste y plazo con el valor ganado"
seo: "Análisis del valor ganado (EVM)"
description: "Mida el rendimiento de coste y plazo con PV, EV y AC. Interprete CPI y SPI en la misma fecha."
answer: "La parte gastada del presupuesto no muestra el avance real. El análisis del valor ganado (EVM) compara el valor presupuestado del trabajo hecho (EV) con el coste real (AC) y el valor planificado (PV) en la misma fecha: CPI = EV ÷ AC y SPI = EV ÷ PV. Incluso en una obra con retraso EV y PV coinciden al final, así que revise aparte la fecha de término."
date: 2026-06-19
updated: 2026-12-26
tags: [valor ganado, EVM, control de costes, planificación, informes]
---

Va a preparar una olla grande de guiso y ya se ha ido el 60 % del dinero de la compra. La cebolla está picada y la olla sigue vacía. Haber gastado casi todo no significa tener casi hecha la comida.

Haber gastado el 60 % del presupuesto dice poco sobre cuánto está hecho. Busque primero el valor presupuestado del trabajo terminado. Comparado con el coste real en la misma fecha da el rendimiento de coste; comparado con el valor planificado, el avance frente al programa.

Este es el **método del valor ganado** (Earned Value Management, [EVM](https://www.energy.gov/sites/default/files/maprod/documents/EVMModule6.pdf)).

<aside class="anlati" aria-label="Ejemplo breve">
<p>Haber pagado la mitad de un libro no significa haber leído la mitad. Gastar la mitad del presupuesto tampoco significa tener hecha la mitad de la obra.</p>
</aside>

## 3 magnitudes básicas

- **PV (valor planificado):** valor presupuestado del trabajo que debería estar hecho hoy según el programa. Es la línea prevista de la [curva S](/es/posts/cash-flow-and-s-curve).
- **EV (valor ganado):** valor presupuestado del trabajo **realmente hecho** hasta hoy. Cantidad ejecutada × precio unitario del presupuesto.
- **AC (coste real):** lo gastado de verdad en el trabajo hecho.

<aside class="anlati" aria-label="Ejemplo breve">
<p>Sale a un viaje de 200 kilómetros; a las dos horas debería llevar 100, lleva 80 y el depósito ha bajado más de lo previsto. El SPI dice cuánto va de retraso; el CPI, lo caro que le sale el combustible.</p>
</aside>

## Desviaciones e índices

- **Desviación de coste** CV = EV − AC. Si es negativa, el trabajo cuesta más que el presupuesto.
- **Desviación de plazo** SV = EV − PV. Si es negativa, vamos por detrás del programa.
- **CPI** = EV ÷ AC. Por debajo de 1, cada lira gastada produce menos de una lira de trabajo.
- **SPI** = EV ÷ PV. Por debajo de 1, se avanza más despacio de lo previsto.

## Un ejemplo

Valores acumulados de una obra con presupuesto (BAC) de 10.000.000 TL; las mismas cifras vienen cargadas como ejemplo en la plantilla:

| Mes | PV | EV | AC | CPI = EV ÷ AC | SPI = EV ÷ PV | EAC = BAC ÷ CPI |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 500.000 | 450.000 | 480.000 | 0,94 | 0,90 | 10.666.667 |
| 2 | 1.300.000 | 1.200.000 | 1.320.000 | 0,91 | 0,92 | 11.000.000 |
| 3 | 2.600.000 | 2.300.000 | 2.550.000 | 0,90 | 0,88 | 11.086.957 |
| 4 | 4.200.000 | 3.700.000 | 4.100.000 | 0,90 | 0,88 | 11.081.081 |
| 5 | 5.800.000 | 5.100.000 | 5.650.000 | 0,90 | 0,88 | 11.078.431 |

Las 3 cifras y los 2 índices del mes 1, con su nombre completo:

| Sigla | Nombre | Mes 1 |
|---|---|---:|
| PV | Valor planificado | 500.000 TL |
| EV | Valor ganado | 450.000 TL |
| AC | Coste real | 480.000 TL |
| **CPI** | Índice de coste, EV ÷ AC | **0,94** |
| **SPI** | Índice de plazo, EV ÷ PV | **0,90** |

**Mes 1:** CPI = 450.000 ÷ 480.000 = 0,9375. Cada 1 TL gastada produjo 0,94 TL de trabajo. SPI = 450.000 ÷ 500.000 = 0,90; el trabajo va un 10 % por detrás del plan. Si sigue el mismo rendimiento de coste, EAC = 10.000.000 ÷ 0,9375 = 10.666.666,67 TL.

**Mes 5:** la previsión supera el presupuesto en **1.078.431 TL**, un 10,8 %. En el mes 1 la diferencia era de 666.667 TL; desde el mes 2 el CPI se quedó en torno a 0,90. La desviación no se limitó al mes 1; siguió al mismo nivel 4 meses. Para terminar los 4.900.000 TL de trabajo restantes dentro del presupuesto, el CPI debería ser desde ahora 4.900.000 ÷ 4.350.000 = 1,13. Hasta hoy es 0,90, así que escriba partida por partida qué va a cambiar; si no puede, hable este mismo mes de revisar el presupuesto. Es la diferencia entre una mala semana y un hábito de 4 meses. Lo primero se compensa; para lo segundo hay que cambiar de dieta.

## En la práctica

1. **El mismo desglose:** para que funcione, programa, presupuesto y registro de costes deben compartir desglose. Por qué el programa debe casar con los códigos de coste se explica en el [artículo del programa de obra](/es/posts/construction-schedule-and-critical-path).
2. **Medir el avance:** la fiabilidad de EV depende de cómo se mide. Use cantidades medidas en lugar de porcentajes estimados siempre que pueda.
3. **Anotar los costes a tiempo:** si AC entra con un mes de retraso, el CPI parece bueno sin serlo. El trabajo hecho y no facturado debe entrar como gasto devengado.
4. **Efecto de la inflación:** con inflación alta, AC crece frente a los precios del presupuesto. Al leer el CPI, muestre aparte la subida de precios y los ingresos por revisión.

## Lo que el EVM no dice

El EVM muestra que hay un problema y su tamaño, no **por qué**. Si el CPI es bajo, ¿cayó el rendimiento, aumentó la merma, subieron los precios unitarios? La respuesta está en el análisis por partidas. 39 °C de fiebre dicen que está enfermo, no por qué. El termómetro ha hecho su trabajo; lo demás es cosa del médico.

## Lista para ponerlo en marcha

- ¿Está el presupuesto repartido en las actividades del programa o en la estructura de desglose?
- ¿Se ha definido cómo medir el avance (cantidad, hito, porcentaje) en cada actividad?
- ¿Se puede sacar el coste real de contabilidad con los mismos códigos?
- ¿Se miden PV, EV y AC en la misma fecha?
- ¿Muestra el informe CPI, SPI y la estimación final (EAC) en una página?

## Preguntas frecuentes

**¿Qué significa un CPI menor que 1?**
El trabajo hecho ha costado más que su valor presupuestado. Lo que pase hasta el final necesita otra suposición. Un CPI de 0,90 significa, por ejemplo, que se entregaron 0,90 unidades de trabajo por cada 1 gastada.

**¿Por qué engaña el SPI cerca del final?**
Incluso en una obra con retraso EV y PV pueden coincidir al final y el SPI marca 1. No da días de retraso; revise aparte el camino crítico y la fecha final.

**¿Cómo se calcula el EAC?**
Si sigue el mismo rendimiento de coste, EAC = BAC ÷ CPI. BAC es el presupuesto total. Si aún no hay trabajo hecho, EV y CPI son cero; ese mes no se calcula el EAC y la celda dice «aún sin calcular». Si AC es cero, el CPI no está definido.

**¿Sirve el EVM en obras pequeñas?**
De forma simplificada, sí. Basta con seguir cada mes PV, EV y AC de unas pocas partidas principales para ver pronto los problemas. La [curva S](/es/posts/cash-flow-and-s-curve) puede servir como valor planificado.

**[Descargar la plantilla de valor ganado (EVM) (.xlsx)](/sablonlar/earned-value-evm.xlsx)** · [Todas las plantillas](/es/templates)
