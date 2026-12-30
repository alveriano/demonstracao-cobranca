// Se algo impedir a abertura, mostra um aviso em vez de ficar carregando para sempre.
for (const e of ['error', 'unhandledrejection']) addEventListener(e, () => { const c = document.getElementById('carga'); if (c) c.textContent = 'Não deu para abrir a demonstração. Recarregue a página ou use uma versão atual do Chrome ou do Safari.'; }, true);
