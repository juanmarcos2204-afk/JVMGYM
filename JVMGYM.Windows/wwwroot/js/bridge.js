export function webViewDisponible() {
    return Boolean(window.chrome?.webview);
}

export function enviarACsharp(mensaje) {

    if (!webViewDisponible()) {
        console.warn(
            'La interfaz no está ejecutándose dentro de WebView2.'
        );

        return false;
    }

    window.chrome.webview.postMessage(mensaje);

    return true;
}

export function alRecibirDeCsharp(procesar) {

    if (!webViewDisponible()) {
        return () => { };
    }

    const manejador = evento => procesar(evento.data);

    window.chrome.webview.addEventListener(
        'message',
        manejador
    );

    return () => window.chrome.webview.removeEventListener(
        'message',
        manejador
    );
}