document.querySelectorAll('[data-dialog]').forEach(button => button.addEventListener('click', () => document.getElementById(button.dataset.dialog).showModal()));
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if(event.target === dialog) { const r = dialog.getBoundingClientRect(); if(event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
});
const checks = [...document.querySelectorAll('#demo-list input')];
function updateDemo(){ const selected = checks.filter(input => input.checked); document.getElementById('demo-total').textContent = selected.reduce((sum,input) => sum + Number(input.dataset.price), 0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}); document.getElementById('demo-count').textContent = `${selected.length} de ${checks.length} itens no carrinho`; document.getElementById('demo-progress').style.width = `${selected.length / checks.length * 100}%`; }
checks.forEach(input => input.addEventListener('change',updateDemo));updateDemo();

const projectForm = document.getElementById('project-form');
projectForm.addEventListener('submit', event => {
  const name = projectForm.elements.name.value.trim();
  const idea = projectForm.elements.idea.value.trim();
  if (!name || idea.length < 20) {
    event.preventDefault();
    const input = !name ? projectForm.elements.name : projectForm.elements.idea;
    input.setCustomValidity(!name ? 'Informe seu nome.' : 'Descreva sua ideia em pelo menos 20 caracteres.');
    input.reportValidity();
    return;
  }
  document.getElementById('request-status').textContent = 'Confirme a verificação antispam na próxima tela. Após o envio, você voltará automaticamente para cá.';
});
projectForm.addEventListener('input', event => {
  if (event.target.setCustomValidity) event.target.setCustomValidity('');
});

let ideiaPronta = '';
document.querySelectorAll('[data-ideia]').forEach(link => link.addEventListener('click', () => {
  const campo = projectForm.elements.idea;
  if (campo.value.trim() && campo.value !== ideiaPronta) return;
  campo.value = ideiaPronta = link.dataset.ideia;
  campo.setCustomValidity('');
}));
