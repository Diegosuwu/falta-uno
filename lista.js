function crearLista(anfitrion, cupo) {
  // Los primeros "cupo" juegan. El resto queda en orden de llegada.
  const fila = [anfitrion]
  let cerrada = false

  function pulsar(accion, id) {
    if (cerrada) return 'Ya cerraron la lista.'
    const lugar = fila.indexOf(id)
    if (accion === 'entrar') {
      if (lugar !== -1) return 'Ya estás en la lista.'
      if (fila.length >= cupo + 10) return 'También se llenó la espera.'
      fila.push(id)
    } else if (accion === 'salir') {
      if (lugar === -1) return 'Todavía no te has apuntado.'
      fila.splice(lugar, 1)
    } else if (accion === 'cerrar') {
      if (id !== anfitrion) return 'Solo quien armó la partida puede cerrarla.'
      cerrada = true
    }
  }

  function resumen() {
    const juegan = fila.slice(0, cupo)
    const esperan = fila.slice(cupo)
    const mencionar = ids => ids.map(id => `<@${id}>`).join(', ')
    const lineas = [`**Juegan (${juegan.length}/${cupo})**  ${mencionar(juegan) || 'Nadie todavía'}`]
    if (esperan.length) lineas.push(`**En espera**  ${mencionar(esperan)}`)
    if (cerrada) lineas.push('Lista cerrada.')
    return lineas.join('\n')
  }

  return { pulsar, resumen }
}

module.exports = { crearLista }
