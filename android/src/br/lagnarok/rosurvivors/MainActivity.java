package br.lagnarok.rosurvivors;

import android.app.Activity;
import android.content.Intent;
import android.content.res.AssetFileDescriptor;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.util.HashMap;
import java.util.Map;

/**
 * O jogo inteiro roda num WebView. Os arquivos ficam dentro do APK (assets/www) e sao entregues
 * como se viessem de https://appassets.androidplatform.net (endereco reservado para isso pelo Android),
 * entao nao precisa de servidor nem de internet. O save fica guardado no proprio app.
 *
 * Se o APK tiver o endereco do site (assets/www/site.txt), o app abre o jogo online: o codigo vem do servidor
 * (toda atualizacao do site chega sozinha) e as imagens e sons saem do proprio APK quando ele os tem. Sem internet,
 * ou com um WebView velho demais, ele abre o que tem dentro do APK: a copia offline (APK completo) ou so uma
 * pagina de aviso (APK leve, android/leve/).
 */
public class MainActivity extends Activity {
    static final String HOST = "appassets.androidplatform.net";
    static final int MAX_TRECHO = 8 * 1024 * 1024;
    static final int CHROME_MINIMO = 111; // abaixo disso (dvh, color-mix) o site nao roda bem; fica a copia offline com os ajustes
    static final String LOCAL = "https://" + HOST + "/index.html";
    WebView web;
    String siteHost = null;
    boolean caiuParaOffline = false;

    @Override
    protected void onCreate(Bundle estado) {
        super.onCreate(estado);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        s.setAllowFileAccess(false);
        web.setWebViewClient(new Cliente());
        setContentView(web);
        telaCheia();
        String site = lerSite();
        if (!site.isEmpty() && versaoChrome(s.getUserAgentString()) >= CHROME_MINIMO) siteHost = Uri.parse(site).getHost();
        if (estado == null || web.restoreState(estado) == null) web.loadUrl(siteHost != null ? site : LOCAL);
    }

    String lerSite() {
        try (BufferedReader r = new BufferedReader(new InputStreamReader(getAssets().open("www/site.txt"), "UTF-8"))) {
            String l = r.readLine();
            return l == null ? "" : l.trim();
        } catch (IOException e) {
            return "";
        }
    }

    static int versaoChrome(String ua) {
        int i = ua == null ? -1 : ua.indexOf("Chrome/");
        if (i < 0) return 0;
        int f = i + 7;
        while (f < ua.length() && Character.isDigit(ua.charAt(f))) f++;
        try { return Integer.parseInt(ua.substring(i + 7, f)); } catch (NumberFormatException e) { return 0; }
    }

    // sem internet ou servidor fora do ar: abre a pagina de dentro do APK (uma vez so, para nao ficar em loop;
    // o "Tentar de novo" de la volta para o site)
    void cairParaOffline() {
        if (caiuParaOffline) return;
        caiuParaOffline = true;
        web.loadUrl(LOCAL);
    }

    @Override
    protected void onSaveInstanceState(Bundle estado) {
        super.onSaveInstanceState(estado);
        web.saveState(estado);
    }

    @Override
    public void onWindowFocusChanged(boolean foco) {
        super.onWindowFocusChanged(foco);
        if (foco) telaCheia();
    }

    @Override
    public void onBackPressed() {
        moveTaskToBack(true); // o botao voltar so manda o jogo para segundo plano, sem perder a partida
    }

    @Override
    protected void onPause() {
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
    }

    void telaCheia() {
        web.setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN);
    }

    static String tipo(String caminho) {
        String p = caminho.toLowerCase();
        int i = p.lastIndexOf('.');
        String ext = i < 0 ? "" : p.substring(i + 1);
        switch (ext) {
            case "html": return "text/html";
            case "js": case "mjs": return "text/javascript";
            case "css": return "text/css";
            case "json": return "application/json";
            case "txt": return "text/plain";
            case "svg": return "image/svg+xml";
            case "png": return "image/png";
            case "jpg": case "jpeg": return "image/jpeg";
            case "webp": return "image/webp";
            case "gif": return "image/gif";
            case "ico": return "image/x-icon";
            case "mp3": return "audio/mpeg";
            case "ogg": return "audio/ogg";
            case "wav": return "audio/wav";
            case "m4a": return "audio/mp4";
            case "woff2": return "font/woff2";
            case "woff": return "font/woff";
            case "ttf": return "font/ttf";
            case "wasm": return "application/wasm";
            default: return "application/octet-stream";
        }
    }

    class Cliente extends WebViewClient {
        @Override
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest pedido) {
            return abrirFora(pedido.getUrl());
        }

        @Override
        @SuppressWarnings("deprecation")
        public boolean shouldOverrideUrlLoading(WebView v, String url) { // Android 5 e 6 so chamam esta versao
            return abrirFora(Uri.parse(url));
        }

        @Override
        public void onReceivedError(WebView v, WebResourceRequest pedido, WebResourceError erro) {
            if (pedido.isForMainFrame() && siteHost != null && siteHost.equals(pedido.getUrl().getHost())) cairParaOffline();
        }

        @Override
        @SuppressWarnings("deprecation")
        public void onReceivedError(WebView v, int codigo, String descricao, String url) { // Android 5
            if (siteHost != null && url != null && siteHost.equals(Uri.parse(url).getHost())) cairParaOffline();
        }

        boolean abrirFora(Uri url) {
            if (siteHost != null && siteHost.equals(url.getHost())) {
                caiuParaOffline = false; // tentando o site de novo
                return false;
            }
            if (HOST.equals(url.getHost())) return false;
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, url)); // Discord, wiki etc. abrem no navegador
            } catch (Exception e) {
                // sem navegador: ignora o link
            }
            return true;
        }

        @Override
        public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest pedido) {
            Uri url = pedido.getUrl();
            String p = url.getPath();
            // jogo online: imagens e sons saem do APK quando existem nele (rapido e sem gastar internet)
            if (siteHost != null && siteHost.equals(url.getHost())) {
                if (p == null || !p.startsWith("/assets/") || !existe("www" + p)) return null;
                return servir("www" + p, p, pedido);
            }
            if (!HOST.equals(url.getHost())) return null;
            if (p == null || p.isEmpty() || p.endsWith("/")) p = (p == null ? "" : p) + "index.html";
            return servir("www" + p, p, pedido);
        }

        boolean existe(String arquivo) {
            try {
                getAssets().open(arquivo).close();
                return true;
            } catch (IOException e) {
                return false;
            }
        }

        WebResourceResponse servir(String arquivo, String p, WebResourceRequest pedido) {
            String mime = tipo(p);
            String cod = mime.startsWith("text/") || mime.endsWith("json") || mime.endsWith("+xml") ? "utf-8" : null;
            Map<String, String> cab = new HashMap<>();
            cab.put("Access-Control-Allow-Origin", "*");
            cab.put("Cache-Control", "no-cache");
            String range = null;
            for (Map.Entry<String, String> h : pedido.getRequestHeaders().entrySet())
                if ("range".equalsIgnoreCase(h.getKey())) range = h.getValue();
            if (range != null && range.startsWith("bytes=")) {
                WebResourceResponse r = trecho(arquivo, range.substring(6), mime, cab);
                if (r != null) return r;
            }
            try {
                return new WebResourceResponse(mime, cod, 200, "OK", cab, getAssets().open(arquivo));
            } catch (IOException e) {
                return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", cab, new ByteArrayInputStream(new byte[0]));
            }
        }

        // Pedido de trecho (o navegador usa para musica). So funciona com arquivo guardado sem compressao no APK;
        // se nao der, devolve null e o arquivo vai inteiro.
        WebResourceResponse trecho(String arquivo, String faixa, String mime, Map<String, String> cab) {
            try {
                AssetFileDescriptor fd = getAssets().openFd(arquivo);
                long total = fd.getLength();
                String[] ab = faixa.split("-", -1);
                long ini, fim;
                if (ab[0].isEmpty()) { ini = Math.max(0, total - Long.parseLong(ab[1].trim())); fim = total - 1; }
                else { ini = Long.parseLong(ab[0].trim()); fim = ab.length > 1 && !ab[1].trim().isEmpty() ? Math.min(Long.parseLong(ab[1].trim()), total - 1) : total - 1; }
                if (ini > fim) { fd.close(); return null; }
                fim = Math.min(fim, ini + MAX_TRECHO - 1);
                byte[] dados = new byte[(int) (fim - ini + 1)];
                InputStream in = fd.createInputStream();
                long pular = ini;
                while (pular > 0) { long n = in.skip(pular); if (n <= 0) break; pular -= n; }
                int lido = 0;
                while (lido < dados.length) { int n = in.read(dados, lido, dados.length - lido); if (n < 0) break; lido += n; }
                in.close();
                fd.close();
                cab.put("Content-Range", "bytes " + ini + "-" + (ini + lido - 1) + "/" + total);
                cab.put("Accept-Ranges", "bytes");
                return new WebResourceResponse(mime, null, 206, "Partial Content", cab, new ByteArrayInputStream(dados, 0, lido));
            } catch (IOException | RuntimeException e) {
                return null;
            }
        }
    }
}
