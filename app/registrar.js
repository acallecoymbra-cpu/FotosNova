if ('serviceWorker' in navigator) {
  const base = document.currentScript.dataset.base;
  navigator.serviceWorker.register(`${base}/sw.js`, { scope: `${base}/` }).catch(() => undefined);
}
