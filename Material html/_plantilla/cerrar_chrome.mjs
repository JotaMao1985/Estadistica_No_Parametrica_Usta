// Garantiza que el Chrome sin ventana de un script no sobreviva al script.
//   const p = spawn(CHROME, ['--user-data-dir=' + perfil, …]);  asegurarCierre(p, perfil);
// Un Chrome huérfano queda registrado en macOS como «Chrome ya abierto», y el
// ícono del Dock deja de abrir el Chrome normal.
import { spawn } from 'node:child_process';
import { existsSync, rmSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

// Las pruebas usan Chrome for Testing, que macOS trata como otra aplicación: así
// no se confunde con el Chrome del usuario. Orden: la variable CHROME_PRUEBAS,
// Chrome for Testing y, si no está, el Chrome normal, con aviso.
//   Descarga: https://googlechromelabs.github.io/chrome-for-testing/
//   Se descomprime en ~/.local/share/chrome-for-testing/
const DE_PRUEBAS = join(homedir(), '.local/share/chrome-for-testing/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing');
const NORMAL = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
export const CHROME = process.env.CHROME_PRUEBAS || (existsSync(DE_PRUEBAS) ? DE_PRUEBAS : NORMAL);
if (CHROME === NORMAL) console.error('aviso: no está Chrome for Testing; se usa el Chrome normal, y su ícono del Dock puede no abrir mientras corre la prueba');

export function asegurarCierre(chrome, perfil) {
    // Fin normal, error sin capturar, `await` sin resolver o process.exit().
    process.on('exit', () => {
        try { chrome.kill('SIGKILL'); } catch { }
        try { rmSync(perfil, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }); } catch { }
    });
    // Con un manejador, la señal pasa por 'exit'; sin él, node muere sin avisar.
    for (const [s, n] of [['SIGINT', 130], ['SIGTERM', 143], ['SIGHUP', 129]])
        if (!process.listenerCount(s)) process.on(s, () => process.exit(n));
    // SIGKILL no se puede atrapar: un vigilante aparte espera a que este proceso
    // desaparezca. Busca por la carpeta del perfil, que es única, y no por el
    // PID de Chrome, que el sistema puede reutilizar.
    spawn('/bin/sh', ['-c',
        'while kill -0 "$1" 2>/dev/null; do sleep 2; done; pkill -9 -f -- "--user-data-dir=$2"; sleep 1; rm -rf -- "$2"',
        'vigilante-chrome', String(process.pid), perfil], { detached: true, stdio: 'ignore' }).unref();
}
