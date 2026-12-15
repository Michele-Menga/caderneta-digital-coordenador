import assert from 'node:assert/strict';
import test from 'node:test';
import { dataHoraLocal, ErroValidacao } from '../src/validar.js';

test('dataHoraLocal aceita datas existentes no formato datetime-local', () => {
  assert.equal(dataHoraLocal('2024-02-29T23:59'), '2024-02-29T23:59');
});

test('dataHoraLocal rejeita formatos, datas e horas inexistentes', () => {
  for (const valor of [
    '11111111',
    '2023-02-29T12:00',
    '2024-04-31T12:00',
    '2024-01-01T24:00',
    '2024-01-01T12:60',
  ]) {
    assert.throws(() => dataHoraLocal(valor), ErroValidacao, valor);
  }
});
