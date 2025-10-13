document.addEventListener('DOMContentLoaded', async () => {
  const seletorRaca = document.getElementById('seletorRaca');
  const botaoGerar = document.getElementById('botaoGerar');
  const imagemCachorro = document.getElementById('imagemCachorro');
  const botaoAbrirCamera = document.getElementById('botaoAbrirCamera');
  const cameraWrapper = document.getElementById('cameraWrapper');
  const videoPreview = document.getElementById('videoPreview');
  const canvasCapture = document.getElementById('canvasCapture');
  const botaoCapturar = document.getElementById('botaoCapturar');
  const botaoFecharCamera = document.getElementById('botaoFecharCamera');
  const cameraStatus = document.getElementById('cameraStatus');
  let mediaStream = null;

  // Carregar lista de raças
  const resposta = await fetch('https://dog.ceo/api/breeds/list/all');
  const dados = await resposta.json();
  const racas = Object.keys(dados.message);
  racas.forEach(raca => {
    const opcao = document.createElement('option');
    opcao.value = raca;
    opcao.textContent = raca.charAt(0).toUpperCase() + raca.slice(1);
    seletorRaca.appendChild(opcao);
  });

  // Gerar imagem de cachorro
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

  async function abrirCamera() {
    try {
      cameraStatus.style.display = 'none';
      botaoAbrirCamera.disabled = true;
      mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
      videoPreview.srcObject = mediaStream;
      cameraWrapper.style.display = 'block';
    } catch (err) {
      cameraStatus.textContent = `❌ Erro ao acessar a câmera: ${err.message}`;
      cameraStatus.style.display = 'block';
      botaoAbrirCamera.disabled = false;
    }
  }

  function fecharCamera() {
    if (mediaStream) {
      mediaStream.getTracks().forEach(t => t.stop());
      mediaStream = null;
    }
    videoPreview.srcObject = null;
    cameraWrapper.style.display = 'none';
    botaoAbrirCamera.disabled = false;
  }

  botaoAbrirCamera.addEventListener('click', () => {
    if (!('mediaDevices' in navigator) || !navigator.mediaDevices.getUserMedia) {
      cameraStatus.textContent = '❌ A câmera não é suportada neste dispositivo.';
      cameraStatus.style.display = 'block';
      return;
    }
    abrirCamera();
  });

  botaoFecharCamera.addEventListener('click', () => {
    fecharCamera();
  });

  botaoCapturar.addEventListener('click', () => {
    if (!mediaStream) return;
    const width = videoPreview.videoWidth || 640;
    const height = videoPreview.videoHeight || 480;
    canvasCapture.width = width;
    canvasCapture.height = height;
    const ctx = canvasCapture.getContext('2d');
    ctx.drawImage(videoPreview, 0, 0, width, height);
    const dataUrl = canvasCapture.toDataURL('image/png');
    imagemCachorro.src = dataUrl;
    imagemCachorro.style.display = 'block';
    fecharCamera();
  });

  // PWA - Prompt de Instalação
  let deferredPrompt;
  const installPrompt = document.getElementById('installPrompt');
  const installBtn = document.getElementById('installBtn');
  const dismissBtn = document.getElementById('dismissBtn');

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installPrompt.style.display = 'block';
  });

  installBtn.addEventListener('click', async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      console.log(`Resultado da instalação: ${outcome}`);
      deferredPrompt = null;
      installPrompt.style.display = 'none';
    }
  });

  dismissBtn.addEventListener('click', () => {
    installPrompt.style.display = 'none';
  });

  // Notificar quando o app for instalado
  window.addEventListener('appinstalled', () => {
    console.log('PWA instalado com sucesso!');
    installPrompt.style.display = 'none';
  });
});