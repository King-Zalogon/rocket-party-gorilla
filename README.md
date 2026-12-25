# Cala Lumbre · Las cinco señales

[Jugar en el navegador](https://rocket-party-gorilla.vercel.app/)

Elegí un compañero y encendé los cinco faros para que la flota vuelva al puerto. Después del final podés seguir explorando y completar las 48 entradas del atlas.

## Explorar las islas

Las cinco islas y las diez zonas del Alba tienen mapas de 57 × 36 casillas. Hay 20.839 casillas transitables en total. La posición de las partidas anteriores se adapta al nuevo terreno al cargar. Si queda sobre agua, retomás en el punto de llegada de esa zona.

Tocá el minimapa, abrí **Plano** o presioná **M**. La flecha roja indica dónde estás. Tocá tierra para caminar o elegí uno de los 15 destinos numerados. La lista muestra la distancia en casillas. El recorrido automático corta en diagonal cuando el terreno lo permite. Para detenerte, tocá Frenar o presioná Escape.

- **10 y 11**. Los campamentos norte y sur recuperan al equipo. Después de visitarlos podés viajar al instante desde el plano de esa zona.
- **12**. Cada mirador guarda una historia y entrega 80 monedas y dos lazos en la primera visita.
- **13 y 14**. Buscá criaturas en la pradera o probá la guarida con rivales tres niveles más fuertes.
- **15**. El muelle conecta las zonas de la isla. Para entrar al segundo mapa del Alba primero tenés que tomar la decisión del capítulo.

## El sexto barco

Abrí **Bitácora** y elegí **Una campana de más** para investigar la desaparición de Inés. El primer capítulo está disponible al llegar a Puerto Miel. Los demás se habilitan junto con sus islas. Si ya terminaste la campaña original, podés investigar directamente las cinco costas.

Cada capítulo suma dos mapas. El pergamino inicia la investigación. La decisión del capítulo se guarda, cambia los suministros y modifica el equipo del guardián. Buscá la bandera roja en la segunda zona para recuperar la señal. El barco te devuelve al mapa anterior. Las decisiones y el desenlace se conservan al exportar la partida.

Cuando hayas encendido los cinco faros y recuperado las cinco señales del Alba, abrí **Bitácora** para resolver la historia. Hay dos desenlaces con variaciones según las decisiones acumuladas. Ambos permiten completar el atlas.

## Controles

Arrastrá sobre el mapa para moverte en cualquier dirección. En el celular también podés usar la palanca inferior. Movela un poco para avanzar despacio y hasta el borde para alcanzar la velocidad máxima. Al soltarla frenás en el lugar, incluso entre casillas. Con teclado usá las flechas o WASD y combiná dos direcciones para avanzar en diagonal.

- **Correr** alterna la velocidad y recuerda tu preferencia. También podés mantener Shift o X para correr temporalmente.
- **Acción** cambia a **Interactuar** al acercarte a un destino. También sirven Z o espacio. La hierba alta sigue teniendo encuentros aleatorios.
- Tocá un destino en el mapa o el plano para caminar e interactuar al llegar. Podés redirigirte en marcha, tomar el control manual o usar **Frenar**.

La bandera permite entrenar contra Elio. La casa cura al equipo y repone suministros básicos gratis. Desafiá a cada capitán en su torre y abrí Viaje para cambiar de zona.

Golpe recarga energía. Guardia reduce el daño y prepara la siguiente técnica. El rival anuncia sus ataques fuertes. Usá un lazo cuando le queden pocos PS a una criatura silvestre. Podés conservar un ejemplar por familia. Las primeras seis criaturas ganan experiencia y las formas básicas originales evolucionan al alcanzar el nivel 8. Las nuevas evolucionan al 12. Si las capturás por encima del umbral, subí un nivel más. Solumbre y Lunaria no evolucionan.

## Cámara, música y formación

La cámara sigue al personaje en las dos escalas. Elegí **Acercar** para ver más detalle. El menú ⚙ permite reducir el movimiento o controlar el volumen. Tocá ♪ en cada sesión para activar el sonido. Los dos temas instrumentales originales duran 30 segundos cada uno y se reproducen en bucle.

En Equipo → Ordenar equipo, seleccioná dos criaturas para intercambiar posiciones. Las seis primeras forman el grupo activo. Podés llevar una criatura de la reserva a cualquier puesto sin cambiar al líder.

## Encargos y Salón de la Flota

Consultá Encargos para cobrar diez recompensas únicas. Cada una incluye 50 monedas, tres lazos y un té. El Salón muestra tu formación y el número de victorias desde la actualización. Cuando ganes la Copa se habilitan cinco revanchas con equipos de seis criaturas entre los niveles 22 y 30. Entrás con la salud completa y sin acceso al té. La primera victoria contra cada capitán en este modo otorga una estrella y 200 monedas adicionales.

Para alcanzar el título de Leyenda, conquistá las cinco estrellas, cobrá los diez encargos, completá el atlas y resolvé el destino del Alba.

## Partida

La portada ofrece tres partidas independientes. La primera conserva la partida de las versiones anteriores. El navegador guarda cada turno, incluidos los PS, la energía, los estados y las técnicas usadas. Para cambiar de dispositivo abrí ⚙ → Exportar partida. En el otro equipo elegí un espacio y usá Importar partida en la portada. Si borrás el almacenamiento del navegador, necesitás esa copia para recuperar el progreso.

## Desarrollo

Descargá el repositorio completo, extraelo y abrí index.html en el navegador. Mantené los siete archivos JS junto al HTML. Las ilustraciones están en sheet0.js, sheet1.js, sheet2.js, ocean.js y folk.js. Los temas instrumentales de exploración y duelo están en music0.js y music1.js. No requiere instalación ni servicios de datos. La versión inicial se publicó directamente en Vercel.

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

Las pruebas también verifican el aislamiento de las tres partidas, la reanudación de combates, los intercambios con la reserva, el cobro único de encargos y las cinco revanchas con un equipo de nivel máximo.

## Animaciones de criaturas

Entrá en **Atlas** y elegí una especie registrada. Su ficha permite ensayar el golpe, la guardia, la reacción al daño, el talento y la técnica elemental. Las demostraciones no consumen energía ni modifican la partida.

Las 48 especies usan ritmos, gestos y articulaciones propios sobre los sprites originales. Las evoluciones cambian la forma de moverse y comparten el efecto de talento de su familia. Los detalles pequeños, como chispas o burbujas, aparecen en las vistas grandes. Activá **Movimiento reducido** en Opciones para mantener las criaturas quietas y omitir los efectos.
