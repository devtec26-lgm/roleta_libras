// Registra o Service Worker para permitir funcionamento offline e instalação
if ('serviceWorker' in navigator) {
window.addEventListener('load', () => {
navigator.serviceWorker.register('sw.js')
.then(reg => console.log('Service Worker registrado com sucesso!', reg))
.catch(err => console.log('Erro ao registrar Service Worker:', err));
});
}
