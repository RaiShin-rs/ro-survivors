#!/usr/bin/env python3
"""Ajustes para celulares antigos (WebView do Chrome 95 a 106: Android 5 e 6), aplicados so na copia que vai no APK.

- CSS: antes de cada declaracao com dvh ou color-mix(), uma versao que o navegador antigo entende (vh no lugar de dvh,
  a primeira cor no lugar da mistura). Navegador novo continua usando a declaracao original, que vem depois.
- index.html: structuredClone para o Chrome 95 e um aviso claro (pt/en) quando o WebView do celular nao roda o jogo.
uso: python3 compat.py <pasta www>   |   python3 compat.py --teste
"""
import pathlib
import re
import sys

DECL = re.compile(r'([{;])\s*([a-z-]+)\s*:([^;{}]*(?:dvh|color-mix\()[^;{}]*)')
MIX = re.compile(r'color-mix\(in srgb,\s*([^,()]+(?:\([^()]*\))?)\s*\d*%?\s*,[^()]*(?:\([^()]*\))?[^()]*\)')
AVISO = """<script>/* compat do APK: celular antigo */
if (!window.structuredClone) window.structuredClone = function (v) { return v === undefined ? v : JSON.parse(JSON.stringify(v)); };
(function () {
  var ok = 'noModule' in document.createElement('script');
  try { ok = ok && !!document.createElement('canvas').getContext('webgl2'); } catch (e) { ok = false; }
  if (ok) return;
  document.addEventListener('DOMContentLoaded', function () {
    document.body.innerHTML = '<div style="font:16px sans-serif;padding:24px;color:#fff;background:#223;min-height:100vh;box-sizing:border-box">' +
      '<h2>Rune Survivors</h2><p>O navegador interno deste celular (Android System WebView) &eacute; antigo demais para o jogo. ' +
      'Atualize o <b>Android System WebView</b> e o <b>Google Chrome</b> na Play Store e abra o jogo de novo. ' +
      'Se j&aacute; estiverem atualizados, este celular n&atilde;o consegue rodar o jogo.</p><hr>' +
      '<p>This phone&#39;s built-in browser (Android System WebView) is too old for the game. Update <b>Android System WebView</b> ' +
      'and <b>Google Chrome</b> on the Play Store and open the game again. If they are already up to date, this phone cannot run the game.</p></div>';
  });
})();
</script>"""


def css(s):
    def troca(m):
        v = m.group(3)
        f = MIX.sub(r'\1', v.replace('dvh', 'vh'))
        return m.group(0) if f == v or 'color-mix(' in f else f'{m.group(1)}{m.group(2)}:{f};{m.group(2)}:{v}'
    return DECL.sub(troca, s)


def html(s):
    if 'compat do APK' in s:
        return s
    m = re.search(r'<meta charset[^>]*>', s, re.I) or re.search(r'<head[^>]*>', s, re.I)
    return s[:m.end()] + AVISO + s[m.end():]


if sys.argv[1] == '--teste':
    t = css('.a{height:calc(100dvh - 16px)}.b{border:2px solid color-mix(in srgb,var(--qc) 50%,#ffffff);color:red}'
            '.c{background:linear-gradient(90deg,color-mix(in srgb,var(--q) 22%,rgba(14,22,52,.6)),#000 70%)}'
            '@supports not (background:color-mix(in srgb,red,red)){.d{color:blue}}')
    esperado = ('.a{height:calc(100vh - 16px);height:calc(100dvh - 16px)}'
                '.b{border:2px solid var(--qc);border:2px solid color-mix(in srgb,var(--qc) 50%,#ffffff);color:red}'
                '.c{background:linear-gradient(90deg,var(--q),#000 70%);background:linear-gradient(90deg,color-mix(in srgb,var(--q) 22%,rgba(14,22,52,.6)),#000 70%)}'
                '@supports not (background:color-mix(in srgb,red,red)){.d{color:blue}}')
    assert t == esperado, t
    h = html('<html><head><meta charset="utf-8"><title>x</title></head></html>')
    assert h.count('compat do APK') == 1 and html(h) == h
    print('auto-teste ok')
else:
    www = pathlib.Path(sys.argv[1])
    for f in www.rglob('*.css'):
        try:
            s = f.read_text(encoding='utf-8')
        except UnicodeDecodeError:
            print('ignorado (nao e texto):', f.relative_to(www))
            continue
        n = css(s)
        if n != s:
            f.write_text(n, encoding='utf-8')
            print('css ajustado:', f.relative_to(www), n.count(';') - s.count(';'), 'declaracoes de reserva')
    idx = www / 'index.html'
    idx.write_text(html(idx.read_text(encoding='utf-8')), encoding='utf-8')
