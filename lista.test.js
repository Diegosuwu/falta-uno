const { test } = require('node:test')
const assert = require('node:assert/strict')
const { crearLista } = require('./lista')

test('si alguien sale, sube el primero en espera', () => {
  const lista = crearLista('1', 2)
  for (const id of ['2', '3', '4']) lista.pulsar('entrar', id)
  lista.pulsar('salir', '2')
  assert.match(lista.resumen(), /2\/2.*<@1>, <@3>\n.*espera.*<@4>/)
})

test('pulsar dos veces no ocupa dos lugares', () => {
  const lista = crearLista('1', 3)
  assert.ok(lista.pulsar('entrar', '1'))
  assert.ok(lista.pulsar('salir', '7'))
  assert.match(lista.resumen(), /1\/3/)
})

test('el anfitrión puede cerrar aunque ya no juegue', () => {
  const lista = crearLista('1', 2)
  lista.pulsar('salir', '1')
  assert.ok(lista.pulsar('cerrar', '2'))
  assert.equal(lista.pulsar('cerrar', '1'), undefined)
  assert.ok(lista.pulsar('entrar', '3'))
  assert.match(lista.resumen(), /Lista cerrada/)
})
