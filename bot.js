const {
  Client, Events, GatewayIntentBits, SlashCommandBuilder, MessageFlags,
  ActionRowBuilder, ButtonBuilder, ButtonStyle, escapeMarkdown
} = require('discord.js')
const { crearLista } = require('./lista')

const { DISCORD_TOKEN, GUILD_ID } = process.env
if (!DISCORD_TOKEN || !GUILD_ID) {
  console.error('Completa DISCORD_TOKEN y GUILD_ID en el archivo .env')
  process.exit(1)
}

const bot = new Client({ intents: [GatewayIntentBits.Guilds] })
const partidas = new Map()
const comando = new SlashCommandBuilder()
  .setName('partida').setDescription('Abre una lista para jugar')
  .addStringOption(o => o.setName('juego').setDescription('¿Qué se juega y a qué hora?')
    .setRequired(true).setMaxLength(70))
  .addIntegerOption(o => o.setName('cupo').setDescription('Incluyéndote a ti')
    .setRequired(true).setMinValue(2).setMaxValue(20))

bot.once(Events.ClientReady, async () => {
  try {
    await bot.application.commands.create(comando, GUILD_ID)
    console.log('Listo para /partida')
  } catch {
    console.error('No pude registrar /partida. Revisa el servidor y los permisos del bot.')
    await bot.destroy()
    process.exitCode = 1
  }
})

function botones(id) {
  return new ActionRowBuilder().addComponents(
    new ButtonBuilder().setCustomId('entrar:' + id).setLabel('Me apunto').setStyle(ButtonStyle.Success),
    new ButtonBuilder().setCustomId('salir:' + id).setLabel('Me bajo').setStyle(ButtonStyle.Secondary),
    new ButtonBuilder().setCustomId('cerrar:' + id).setLabel('Cerrar').setStyle(ButtonStyle.Danger)
  )
}

function mensaje(id, partida, cerrada = false) {
  const { juego, lista, vence } = partida
  const pie = cerrada ? '' : `\nVence <t:${vence}:R>`
  return {
    content: `**${juego}**\n${lista.resumen()}${pie}`,
    components: cerrada ? [] : [botones(id)],
    allowedMentions: { parse: [] }
  }
}

async function responder(i) {
  if (i.guildId !== GUILD_ID) return
  if (i.isChatInputCommand() && i.commandName === 'partida') {
    const horas = 4
    const partida = {
      juego: escapeMarkdown(i.options.getString('juego')),
      lista: crearLista(i.user.id, i.options.getInteger('cupo')),
      vence: Math.floor(Date.now() / 1000) + horas * 3600
    }
    partidas.set(i.id, partida)
    setTimeout(() => partidas.delete(i.id), horas * 3600_000).unref()
    return i.reply(mensaje(i.id, partida))
  }

  if (!i.isButton()) return
  const [accion, id] = i.customId.split(':')
  const partida = partidas.get(id)
  const aviso = partida
    ? partida.lista.pulsar(accion, i.user.id)
    : 'Esa lista ya venció. Puedes abrir otra con /partida.'
  if (aviso) return i.reply({ content: aviso, flags: MessageFlags.Ephemeral })

  const cerrada = accion === 'cerrar'
  if (cerrada) partidas.delete(id)
  return i.update(mensaje(id, partida, cerrada))
}

bot.on(Events.InteractionCreate, i => {
  responder(i).catch(error => console.error('Falló la interacción:', error.code))
})
bot.login(DISCORD_TOKEN).catch(() => {
  console.error('No pude entrar a Discord. Revisa el token y la conexión.')
  process.exitCode = 1
})
