# falta-uno

Para cuando falta uno para jugar y de repente contestan cuatro.

```text
/partida juego:Rankeds a las 9 cupo:3

Rankeds a las 9
Juegan (3/3)  @Diego, @Pau, @Chuy
En espera  @Fer

[ Me apunto ]  [ Me bajo ]  [ Cerrar ]
```

Quien abre la partida ocupa el primer lugar y es quien puede cerrarla. Si Chuy se baja, Fer entra automáticamente. Se edita el mismo mensaje sin avisarle a todo el canal en cada cambio.

## Para correrlo

1. Usa Node 22.13 o superior. Crea un bot en el [portal de Discord](https://discord.com/developers/applications) e invítalo a tu servidor con `bot` y `applications.commands`. Dale acceso al canal y permiso para enviar mensajes.
2. Copia `.env.example` a `.env`. Pon el token del bot en `DISCORD_TOKEN` y el ID del servidor en `GUILD_ID`. El archivo `.env` queda fuera de Git.
3. Ejecuta `npm ci` y luego `npm start`. Al arrancar registra `/partida` en ese servidor.

Las listas viven en memoria durante cuatro horas. Si reinicias el proceso, toca abrir otra. Hay espacio para 2 a 20 jugadores y 10 en espera.

Para probar la fila sin conectar el bot a Discord, corre `npm test`.
