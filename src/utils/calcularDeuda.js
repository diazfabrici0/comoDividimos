export function calcularDeuda(participantes, expensas) {
  if (participantes.length === 0) {
    return {
      total: 0,
      porPersona: 0,
      resumenes: [],
    };
  }

  const total = expensas.reduce((sum, item) => sum + item.monto, 0);
  const porPersona = total / participantes.length;

  const paidMap = Object.fromEntries(participantes.map((p) => [p, 0]));
  expensas.forEach(({ pagadoPor, monto }) => {
    if (paidMap[pagadoPor] !== undefined) {
      paidMap[pagadoPor] += monto;
    }
  });

  const deudores = [];
  const acreedores = [];

  participantes.forEach((persona) => {
    const balance = paidMap[persona] - porPersona;
    if (balance < -0.01) deudores.push({ persona, monto: Math.abs(balance) });
    if (balance > 0.01) acreedores.push({ persona, monto: balance });
  });

  deudores.sort((a, b) => b.monto - a.monto);
  acreedores.sort((a, b) => b.monto - a.monto);

  const resumenes = [];
  let i = 0;
  let j = 0;

  while (i < deudores.length && j < acreedores.length) {
    const deudor = deudores[i];
    const acreedor = acreedores[j];
    const transferir = Math.min(deudor.monto, acreedor.monto);

    resumenes.push({
      from: deudor.persona,
      to: acreedor.persona,
      monto: Math.round(transferir),
    });

    deudor.monto -= transferir;
    acreedor.monto -= transferir;

    if (deudor.monto < 0.01) i++;
    if (acreedor.monto < 0.01) j++;
  }

  return { total, porPersona, resumenes };
}