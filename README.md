# Cala Lumbre · Las cinco señales

[Jugar en el navegador](https://rocket-party-gorilla.vercel.app/)

Elegí un compañero y encendé los cinco faros para que la flota vuelva al puerto. Después del final podés seguir explorando y completar las 21 entradas del atlas.

## Controles

Tocá un destino o caminá con WASD y las flechas. La bandera permite entrenar contra Elio. La casa cura al equipo y repone suministros básicos gratis. Desafiá a cada capitán en su torre y abrí Viaje para cambiar de zona.

Golpe recarga energía. Guardia reduce el daño y prepara la siguiente técnica. El rival anuncia sus ataques fuertes. Usá un lazo cuando le queden pocos PS a una criatura silvestre. Podés conservar un ejemplar por familia. Las primeras seis criaturas ganan experiencia y las formas básicas evolucionan al nivel 8. Solumbre es una especie única sin evolución.

## Partida

El progreso queda en el navegador al salir del combate. Recargar durante un duelo recupera el estado anterior. Para cambiar de dispositivo usá Viaje → Exportar y después Importar partida en la portada.

## Desarrollo

Todo el juego y el arte están en index.html. Abrilo directamente en el navegador. No requiere instalación ni servicios de datos. La versión inicial se publicó directamente en Vercel.

Ejecutá `node verify.cjs` desde la raíz para simular las tres campañas, comprobar las rutas y validar la recuperación tras una derrota. Las pruebas fuerzan el éxito de la captura para verificar que el atlas es completable. No evalúan el balance estadístico ni el diseño visual.
