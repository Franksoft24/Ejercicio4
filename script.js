import http from 'k6/http';
import { check, sleep } from 'k6';
import { SharedArray } from 'k6/data';

// Cargar datos desde data.csv
const data = new SharedArray('datos', function () {
  return open('data.csv')
    .split('\n')
    .filter(line => line.trim() !== '')
    .map(line => line.trim());
});

export const options = {
  stages: [
    { duration: '100s', target: 100 }, // Incrementa de 1 a 100 usuarios en 100 segundos
    { duration: '25m', target: 100 },  // Mantiene 100 usuarios durante 25 minutos
    { duration: '100s', target: 0 },   // Decrece de 100 a 0 usuarios en 100 segundos
  ],
};

export default function () {
  // Retardo aleatorio entre 4 y 8 segundos
  sleep(Math.random() * 4 + 4);
  // Seleccionar un dato dinámico para este usuario/iteración
  const calcularValorDinamico = __VU % data.length;
  const valorDinamico = data[calcularValorDinamico];
  const url = `https://fakestoreapi.com/products/${valorDinamico}`;
  const res = http.get(url);
  check(res, { 'status is 200': (r) => r.status === 200 });
}