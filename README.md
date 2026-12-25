# Cala Lumbre · Las cinco señales

[Jugar en el navegador](https://rocket-party-gorilla.vercel.app/)

Elegí un compañero y encendé los cinco faros para que la flota vuelva al puerto. Después del final podés seguir explorando y completar las 48 entradas del atlas.

## El sexto barco

Abrí **Bitácora** y elegí **Una campana de más** para investigar la desaparición de Inés. El primer capítulo está disponible al llegar a Puerto Miel. Los demás se habilitan junto con sus islas. Si ya terminaste la campaña original, podés investigar directamente las cinco costas.

Cada capítulo suma dos mapas. El pergamino inicia la investigación. La decisión del capítulo se guarda, cambia los suministros y modifica el equipo del guardián. Buscá la bandera roja en la segunda zona para recuperar la señal. El barco te devuelve al mapa anterior. Las decisiones y el desenlace se conservan al exportar la partida.

Cuando hayas encendido los cinco faros y recuperado las cinco señales del Alba, abrí **Bitácora** para resolver la historia. Hay dos desenlaces con variaciones según las decisiones acumuladas. Ambos permiten completar el atlas.

## Controles

Tocá un destino o caminá con WASD y las flechas. La bandera permite entrenar contra Elio. La casa cura al equipo y repone suministros básicos gratis. Desafiá a cada capitán en su torre y abrí Viaje para cambiar de zona.

Golpe recarga energía. Guardia reduce el daño y prepara la siguiente técnica. El rival anuncia sus ataques fuertes. Usá un lazo cuando le queden pocos PS a una criatura silvestre. Podés conservar un ejemplar por familia. Las primeras seis criaturas ganan experiencia y las formas básicas originales evolucionan al alcanzar el nivel 8. Las nuevas evolucionan al 12. Si las capturás por encima del umbral, subí un nivel más. Solumbre y Lunaria no evolucionan.

## Partida

El progreso queda en el navegador al salir del combate. Recargar durante un duelo recupera el estado anterior. Para cambiar de dispositivo usá Viaje → Exportar y después Importar partida en la portada.

## Desarrollo

Abrí index.html en el navegador con sheet0.js, sheet1.js, sheet2.js y ocean.js en el mismo directorio. Las ilustraciones originales se empaquetan como imágenes WebP dentro de esos cuatro archivos. No requiere instalación ni servicios de datos. La versión inicial se publicó directamente en Vercel.

Ejecutá `node verify.cjs` desde la raíz. Las pruebas recorren 30 campañas con semilla reproducible y las probabilidades reales de captura, con curaciones y reintentos. También verifican la migración de partidas, los cinco tableros, las técnicas y la Copa. Tres recorridos adicionales fuerzan las capturas para aislar la cobertura del atlas y la recuperación tras una derrota.

## Cristales y reliquias

Cada isla tiene un cristal celeste. Tocá las casillas para encender las nueve luces. Cada toque invierte también las vecinas en cruz. La recompensa se equipa al resolver el tablero. Desde Viaje podés cambiar de reliquia.

| Isla | Reliquia | Efecto |
| --- | --- | --- |
| Puerto Miel | Brújula de cobre | Empezás con cuatro de energía |
| Bosque de Sal | Semilla de sal | Guardia recupera seis PS |
| Caldera Roja | Diente de lava | Golpe suma 25 % de daño |
| Altos del Trueno | Pluma de nube | Cambio sin contraataque |
| Faro del Fin | Lente del faro | Captura con 20 puntos porcentuales extra |

## Combate y colección

El pronóstico muestra el daño del próximo ataque sin protección. Cada criatura tiene una técnica familiar de un uso por combate. El efecto sonoro del ataque se activa en la cabecera. Las marcas doradas señalan especies pendientes. Tocá una ficha del Atlas y elegí una isla desbloqueada para buscar su forma inicial.

La Copa de las mareas se habilita en Viaje cuando se encienden los cinco faros. El equipo se cura al entrar. Ganá las tres rondas sin té ni pausas, reuní las cinco reliquias y registrá las 48 especies para alcanzar la maestría total.

Las partidas anteriores conservan equipo, inventario y progreso. Si la posición guardada queda en el agua, el personaje reaparece en el punto de desembarco.


## Cobertura de la expansión

El comando de pruebas recorre las 32 combinaciones de decisiones y comprueba ambos desenlaces con un equipo de nivel alto para aislar la lógica de la historia. También verifica las rutas a cada punto de interés y los desafíos de cada capítulo, incluidos los intentos incorrectos. Tres recorridos con distintos iniciales completan las 48 entradas y comprueban el guardado de las 25 familias. Son pruebas del motor con el navegador simulado. La presentación y los controles se comprueban por separado.
