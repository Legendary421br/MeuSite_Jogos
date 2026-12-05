document.documentElement.classList.add('js');

const telaEntrada = document.getElementById('entrada');
const botaoEntrar = document.getElementById('botao-entrar');
const personagensEntrada = document.querySelectorAll('.personagem-entrada');
const botaoSom = document.getElementById('botao-som');
const musica = document.getElementById('musica');
musica.volume = 0.4;

function atualizarBotaoSom(ligada) {
  botaoSom.textContent = `Som: ${ligada ? 'On' : 'Off'}`;
  botaoSom.setAttribute('aria-pressed', String(ligada));
}

async function alternarMusica() {
  if (musica.paused) {
    try {
      await musica.play();
      atualizarBotaoSom(true);
    } catch (_) {
      atualizarBotaoSom(false);
      botaoSom.title = 'msc.';
    }
  } else {
    musica.pause();
    atualizarBotaoSom(false);
  }
}

botaoEntrar.addEventListener('click', () => {
  telaEntrada.classList.add('saiu');
  personagensEntrada.forEach(personagem => personagem.classList.add('correndo'));
  window.setTimeout(() => {
    personagensEntrada.forEach(personagem => personagem.classList.remove('correndo'));
  }, 5600);
  alternarMusica();
});
botaoSom.addEventListener('click', alternarMusica);

const chaveCurtidas = 'jogos-curtidos';
let jogosCurtidos = [];

try {
  jogosCurtidos = JSON.parse(localStorage.getItem(chaveCurtidas) || '[]');
  if (!Array.isArray(jogosCurtidos)) jogosCurtidos = [];
} catch (_) {
  jogosCurtidos = [];
}

function mostrarCurtida(botao) {
  botao.querySelector('.contador').textContent = '1';
  botao.firstChild.textContent = 'Curtido (';
  botao.disabled = true;
  botao.setAttribute('aria-pressed', 'true');
}

document.querySelectorAll('.curtir').forEach(botao => {
  const idJogo = botao.dataset.jogo;

  if (jogosCurtidos.includes(idJogo)) mostrarCurtida(botao);

  botao.addEventListener('click', () => {
    if (jogosCurtidos.includes(idJogo)) return;

    const contador = botao.querySelector('.contador');
    jogosCurtidos.push(idJogo);
    try {
      localStorage.setItem(chaveCurtidas, JSON.stringify(jogosCurtidos));
    } catch (_) {
      // O botão continua bloqueado nesta visita se o armazenamento estiver indisponível.
    }
    mostrarCurtida(botao);
    botao.classList.remove('pulsar');
    void botao.offsetWidth;
    botao.classList.add('pulsar');
  });
});

const form = document.getElementById('form-voto');
const mensagem = document.getElementById('mensagem');
form.addEventListener('submit', evento => {
  evento.preventDefault();
  const nome = document.getElementById('nome').value.trim();
  const jogo = document.getElementById('jogo').value.trim();
  if (nome.length < 2 || !jogo) {
    mensagem.textContent = 'Preencha seu nome e o jogo favorito.';
    mensagem.className = 'erro';
    return;
  }
  mensagem.textContent = `Valeu, ${nome}! Anotei seu voto em ${jogo}.`;
  mensagem.className = 'sucesso';
  form.reset();
});

document.querySelectorAll('.card').forEach((card, indice) => card.style.setProperty('--atraso', `${indice * 120}ms`));
function marcarLinkAtivo(id) {
  document.querySelectorAll('.topo nav a').forEach(link => link.classList.toggle('ativo', link.getAttribute('href') === `#${id}`));
}
const observador = new IntersectionObserver(entradas => {
  entradas.forEach(entrada => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add('visivel');
      if (entrada.target.tagName === 'SECTION' && entrada.target.id) marcarLinkAtivo(entrada.target.id);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('main section, .card').forEach(elemento => observador.observe(elemento));
