document.addEventListener('DOMContentLoaded', async () => {
  const seletorRaca = document.getElementById('seletorRaca');
  const botaoGerar = document.getElementById('botaoGerar');
  const imagemCachorro = document.getElementById('imagemCachorro');

  const resposta = await fetch('https://dog.ceo/api/breeds/list/all');
  const dados = await resposta.json();
  const racas = Object.keys(dados.message);
  racas.forEach(raca => {
    const opcao = document.createElement('option');
    opcao.value = raca;
    opcao.textContent = raca.charAt(0).toUpperCase() + raca.slice(1);
    seletorRaca.appendChild(opcao);
  });

  botaoGerar.addEventListener('click', async () => {
    let url;
    const selecionada = seletorRaca.value;
    if (selecionada === 'random') {
      url = 'https://dog.ceo/api/breeds/image/random';
    } else {
      url = `https://dog.ceo/api/breed/${selecionada}/images/random`;
    }
    const resposta = await fetch(url);
    const dados = await resposta.json();
    imagemCachorro.src = dados.message;
    imagemCachorro.style.display = 'block';
  });
});