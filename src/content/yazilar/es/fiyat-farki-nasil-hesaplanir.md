---
title: "Por qué 2 métodos de revisión dan importes distintos"
seo: "¿Cómo se calcula la revisión de precios?"
description: "¿Por qué difieren el índice general y el ponderado en un pago de 10 millones de TL? El efecto de meses, pesos y redondeo."
answer: "En la obra pública turca la revisión de precios es F = An × B × (Pn − 1). An es el importe revisable, B un coeficiente fijo (0,90) y Pn la relación de índices. En el método general Pn sale de un índice; en el ponderado, de 8 términos con los pesos del pliego. En el ejemplo de 10 millones de TL la diferencia es de 582.976,35 TL. Qué método se aplica lo deciden el contrato y el pliego."
date: 2026-04-24
updated: 2026-12-26
tags: [revisión de precios, certificación de obra, Yİ-ÜFE, TÜFE, licitación pública]
---

La revisión de precios se puede calcular de 2 maneras: con el índice general o con una fórmula ponderada. En el ejemplo de 10 millones de TL, los 2 resultados se separan **582.976,35 TL**. En un contrato turco de obra pública, el método depende del pliego y del contrato. Para entender la diferencia, compare los códigos de índice y los meses.

Si se toma un índice de otro mes o de otra serie, la fórmula está bien y el resultado sigue mal. La [calculadora de revisión](/es/tools/price-escalation) carga los índices de los meses que elija; compare los códigos con su pliego.

<aside class="anlati" aria-label="Ejemplo breve">
<p>Supongamos que un simit cuesta 10 liras el día del acuerdo y 15 el día de ejecutar la obra; quién paga qué parte de las 5 liras debe pactarse al principio. La fórmula de revisión lo resuelve con índices oficiales y no a ojo.</p>
</aside>

## La fórmula

**F = An × B × (Pn − 1)**

- **An:** el importe revisable. El valor, a precios de contrato, del trabajo que toca ese mes según el programa aprobado.
- **B:** un coeficiente fijo, **0,90**. La revisión se calcula sobre el 90 % del pago; el 10 % restante se considera beneficio del contratista y no se revisa.
- **Pn:** el coeficiente de revisión. Muestra, como valor ponderado, cuánto se han encarecido los conceptos desde el mes de la licitación hasta el de ejecución.

## ¿Cómo se forma Pn?

En las licitaciones anunciadas a partir del 28 de marzo de 2022 la fórmula tiene un término propio para el gasóleo:

**Pn = a(İn/İo) + b1(Çn/Ço) + b2(Dn/Do) + b3(AYn/AYo) + b4(Yn/Yo) + b5(Kn/Ko) + b6(Gn/Go) + c(Mn/Mo)**

| Peso | Concepto | Fuente |
|---|---|---|
| a | Mano de obra | Precios de consumo (TÜFE), general |
| b1 | Productos minerales: cemento, hormigón, ladrillo | Precios de producción 23 |
| b2 | Hierro y acero | Precios de producción 24 |
| b3 | Gasóleo | Precio de venta EPDK, TL/litro |
| b4 | Otros combustibles sólidos y líquidos | Precios de producción 19 |
| b5 | Madera y corcho | Precios de producción 16 |
| b6 | Otros materiales | Precios de producción, general |
| c | Maquinaria y equipos | Precios de producción 28 |

El gasóleo usa un precio, no un índice: AYo es el precio en la fecha de licitación y AYn la media del mes de ejecución, ambos sin IVA. Las obras anunciadas antes no tienen término de gasóleo y el orden de los pesos es otro; compruebe la tabla que corresponde a su fecha y a su pliego. Los coeficientes los fija **la administración en el pliego**; suman 1 y no cambian durante la ejecución.

- **Índice base «o»:** el índice del mes en que cae la fecha de licitación.
- **Índice actual «n»:** el índice del mes en que toca el trabajo según el programa aprobado. No el mes en que se prepara la certificación.
- Para **mano de obra** se usa el índice general TÜFE de TurkStat; para materiales y maquinaria, los índices Yİ-ÜFE (precios de producción interior).

Algunos contratos fijan el **índice general** en lugar de la fórmula ponderada. Entonces Pn es simplemente la relación actual/base del índice general Yİ-ÜFE.

## Un ejemplo

Suponga una licitación en noviembre de 2025 y un programa que prevé 10.000.000 TL de obra para noviembre de 2026. La misma certificación da 2 resultados según el método:

| | Índice general | Fórmula ponderada |
|---|---:|---:|
| Índice usado | Yİ-ÜFE general | TÜFE y subsectores de Yİ-ÜFE |
| Pn | 1,279969 | 1,344744 |
| Con el coeficiente redondeado | 10.000.000 × 0,90 × 0,279969 ≈ 2.519.721 TL | 10.000.000 × 0,90 × 0,344744 ≈ 3.102.696 TL |
| **Revisión con toda la precisión** | **2.519.722,47 TL** | **3.102.698,82 TL** |
| Abrir en la herramienta | [ejemplo con índice general](/es/tools/price-escalation/#?ornek=genel) | [ejemplo ponderado](/es/tools/price-escalation/#?ornek=1) |

| En la fórmula | En el ejemplo (índice general) |
|---|---|
| An, importe de la certificación | 10.000.000 TL |
| B, coeficiente fijo | 0,90 |
| Pn − 1, tasa de subida | 1,279969 − 1 = 0,279969 |
| **F = An × B × (Pn − 1)** | **10.000.000 × 0,90 × 0,279969 ≈ 2.519.721 TL** |

Pn está redondeado a 6 decimales en la tabla, por eso el cálculo a mano difiere en unas liras; la herramienta usa el coeficiente sin redondear. Compruebe en su pliego cuántos decimales usa el cálculo oficial.

La columna ponderada usa pesos de ejemplo: a = 0,30, b1 = 0,20, b2 = 0,20, b3 (gasóleo) = 0, b4 = 0,10, b5 = 0,05, b6 = 0,05, c = 0,10. La diferencia de 582.976,35 TL aparece porque la cesta de esos pesos subió más deprisa que el índice general; otros pesos pueden invertir el resultado. Lea el método en el contrato, no en el tamaño del resultado.

<aside class="anlati" aria-label="Ejemplo breve">
<p>Aunque la inflación general parezca baja, la subida de la carne pesa más si es lo que más se cocina en su casa. Si en su obra domina el acero, la fórmula ponderada dará igualmente un resultado distinto del índice general.</p>
</aside>

Calcule la revisión de cada mes y lleve la suma acumulada; la misma línea va al plan de caja.

## Revisión negativa

Si Pn baja de 1 (el índice cae), la revisión es **negativa** y se resta del pago. En ese caso el anticipo no se descuenta de An. Cuando Pn supera 1, el anticipo recuperado en esa certificación se resta primero de An. Las bajadas son raras, pero la fórmula ponderada puede salir negativa, sobre todo en partidas volátiles como hierro y acero.

| Pn | Cálculo | Revisión | Qué significa |
|---|---|---:|---|
| 1,03 | 10.000.000 × 0,90 × 0,03 | **+270.000 TL** | Se suma al pago |
| 0,97 | 10.000.000 × 0,90 × (−0,03) | **−270.000 TL** | Se resta del pago |

El signo menos no es un error; indica que el índice ha bajado un 3 % desde el mes de la licitación. La balanza se inclina hacia los dos lados: si los precios bajan, la diferencia va al cliente.

## Errores habituales

1. **Usar el índice del mes de pago.** Cuenta el mes del programa. Si el retraso es culpa del contratista, se aplica el **menor** de los índices del mes previsto y del real.
2. **Calcular con pesos de ejemplo.** Los coeficientes son parte del contrato; solo valen los del pliego.
3. **Leer la fila equivocada.** Un código de fila corrido en los subsectores es un error frecuente. 2 personas deben comprobar que cada mes se lee la misma tabla y la misma fila.
4. **Tomar el mes del contrato como base.** El mes base es el de la fecha de licitación (oferta).
5. **Dejar la revisión fuera de la caja.** Con inflación alta puede ser una parte notable del pago; si no está en el plan de financiación, el circulante se ahoga sin aviso.

## Lista de comprobación

- ¿La cláusula y los coeficientes (a, b1–b6, c) se tomaron exactamente del contrato?
- ¿El índice base es el del mes de la oferta?
- ¿El índice actual es el del mes en que tocaba el trabajo según el programa?
- Si el retraso es del contratista, ¿se aplicó el índice menor?
- ¿Se separaron de An los anticipos y los importes fuera de contrato?
- ¿Se leen cada mes las filas en la misma tabla y las comprueba otra persona?

## Preguntas frecuentes

**¿La revisión vale también en contratos privados?**
Solo si el contrato lo dice. En lo privado las partes fijan libremente fórmula e índices; la fórmula de la obra pública suele servir de modelo, pero no es obligatoria.

**¿Qué mes es el índice base?**
El mes en que cae la fecha de licitación (oferta), no el de la firma.

**¿Qué obras tienen término de gasóleo?**
Las licitaciones públicas anunciadas a partir del 28 de marzo de 2022. En su tabla de pesos b3 es el gasóleo. En obras anteriores compruebe por la fecha y el pliego qué representa b3.

**¿De dónde salen los índices?**
De los índices de precios de producción por subsector y del de precios de consumo de TurkStat. La [calculadora de revisión](/es/tools/price-escalation) del sitio carga estas series sola.

**¿La revisión lleva IVA?**
Como se factura dentro del pago, normalmente sí. Confirme con su contable el tratamiento fiscal de su contrato.

<p class="fine">Solo información general; para el cálculo oficial prevalecen su contrato, el pliego y las tablas publicadas por TurkStat.</p>

## Fuentes

- [Principios sobre diferencias de precio en obras de la Ley 4734 de contratación pública (Boletín Oficial 31.08.2013, n.º 28751; texto del ministerio, en turco)](https://webdosya.csb.gov.tr/db/yfk/icerikler//8-yap-m--sler-nde-uygulanacak-f-yat-fark-na--l-sk-n-esaslar-29.11.2013-ve-sonrasi-20190924100020.doc): la fórmula y los pesos están en el artículo 5.
- [Texto consolidado con modificaciones (30.10.2023, en turco)](https://webdosya.csb.gov.tr/db/corum/icerikler/yap-m_-sler-nde_uygulanacak_f-yat_fark-na_-l-sk-n_esaslar_deg-s-kl-kler_-slenm-s-20231030134645.pdf)
- [Anuncio de la autoridad turca de contratación, 30.07.2025: cambios en la normativa (en turco)](https://ihale.gov.tr/Duyuru/759/kamu_ihale_mevzuatinda_degisiklik_duyurusu.html)
- Decisión presidencial 5202 (Boletín Oficial 24.02.2022, n.º 31760): la modificación que añadió el término de gasóleo para obras anunciadas después del 28.03.2022.
- [Portal de datos de TurkStat](https://data.tuik.gov.tr): tablas de precios de producción por subsector y de precios de consumo.
- [Autoridad turca de contratación pública](https://www.kik.gov.tr): normativa vigente y resoluciones (en turco).
