# Pollitos del Daily 🐣

App 100% frontend para sortear el orden de los updates en una reunión.

1. Escribe los nombres de los participantes (uno por línea o separados por comas).
   Debajo eliges si cada persona es de 💻 programación o de 🎨 diseño: los
   mensajes de despedida y de la pantalla final cambian según su rol.
   Con 🕶️ marcas a quien está ausente hoy: al empezar la ronda se pone gafas
   de agente, dice que tiene una misión secreta y se lo lleva un helicóptero.
   No se pide ni se muestra el motivo, y la marca no se guarda para otro día.
2. Cada participante es un pollito con un número; los nombres se asignan al azar.
3. Haz click en un pollito: levanta el ala y su etiqueta muestra el nombre.
4. Pulsa **Siguiente** (o `→`) y el pollito se va. Luego elige al siguiente.

Cada pollito sale de una forma distinta (al azar, sin repetirse hasta usar
todas): en carro 🚗, en avión ✈️, aplastado por un yunque 💥, mirando el
reloj y subiendo al bus 🚌, con un jetpack 🚀, con globos 🎈, volando 🐥 o atrapado
por unos vaqueros a caballo 🤠.
Para probar una salida concreta (solo aplica al siguiente pollito; luego
vuelve a ser al azar): `index.html?salida=carro` (también `avion`,
`yunque`, `bus`, `cohete`, `globos`, `volando`, `vaqueros`, y en Navidad `oso`).

Hay 7 variantes de pollito: guante, casco, cabello, zapatos, tatuaje, gafas y moño.

## Uso

Abre `index.html` en el navegador. No necesita build ni servidor
(también se puede publicar tal cual en GitHub Pages).

## Tema navideño 🎄

Del 1 de diciembre al 6 de enero el escenario cambia solo al Polo Norte:
cielo nocturno con aurora boreal y estrellas, nieve cayendo, pinos, iglú,
el poste de "Polo Norte" y una bufanda para cada pollito. En lugar de los
vaqueros llega un grupo de pingüinos que se lleva al pollito cargado, y hay
una salida extra: un oso polar en el que el pollito se va montado. En cada
ronda tres pollitos van disfrazados: de Santa, de pingüino y de reno. El resto del año
vuelve el escenario normal. Todo el tema está en `xmas.js` y al final de
`styles.css`.
