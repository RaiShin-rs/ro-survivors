// Adaptador do banco D1 do Cloudflare para a interface que o nucleo e o mundo usam (get/all/run/batch).
export function bancoD1(d1) {
  const preparar = (sql, p) => d1.prepare(sql).bind(...p);
  return {
    get: (sql, ...p) => preparar(sql, p).first(),
    all: async (sql, ...p) => (await preparar(sql, p).all()).results,
    run: async (sql, ...p) => { const r = await preparar(sql, p).run(); return { changes: r.meta.changes, lastId: r.meta.last_row_id }; },
    batch: (lista) => d1.batch(lista.map(([sql, p = []]) => preparar(sql, p))), // o D1 roda o lote inteiro ou nada
  };
}
