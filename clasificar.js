export function puntuar(valores, modelo) {
  if (valores.length !== 8) throw Error("Se requieren ocho entradas.");
  let suma = modelo.intercepto;
  valores.forEach((dato, i) => {
    let valor = dato;
    if (valor === null && i >= 1 && i <= 5) valor = modelo.medianas[i];
    if (!Number.isFinite(valor) || valor < 0 || (i >= 1 && valor === 0))
      throw Error("Revisa las mediciones. Usa campos vacíos para mediciones desconocidas.");
    suma += modelo.pesos[i] * (valor - modelo.medias[i]) / modelo.escalas[i];
  });
  return 1 / (1 + Math.exp(-suma));
}
