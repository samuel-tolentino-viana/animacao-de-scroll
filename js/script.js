const cards = document.querySelectorAll(".card");
const vistos = document.querySelector("#vistos");

let totalVistos = 0;

cards.forEach((card, index) => {
  card.classList.add("escondido");
  card.style.transitionDelay = `${index * 50}ms`;
});

const observador = new IntersectionObserver(
  (infoEntradas) => {
    infoEntradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visivel");
        observador.unobserve(entrada.target);
        totalVistos++;
        vistos.textContent = totalVistos;
      }
    });
  },
  { threshold: 0.2 },
);

cards.forEach((card) => {
  observador.observe(card);
});

const topo = document.querySelector("#topo");
const hero = document.querySelector("#hero");

const observerHero = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      topo.classList.toggle("compacto", !entrada.isIntersecting);
    });
  },
  { threshold: 0.2 },
);

observerHero.observe(hero);

const zonas = document.querySelectorAll(".zona");

const observadorZonas = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      const link = document.querySelector(
        `.topo a[href="#${entrada.target.id}"]`,
      );
      link.classList.toggle("ativo", entrada.isIntersecting);
    });
  },
  { rootMargin: "-50% 0px -50% 0px" },
);

zonas.forEach((zona) => observadorZonas.observe(zona));

function contar(element) {
  const alvo = Number(element.dataset.alvo);
  const passo = alvo / 50;
  let atual = 0;

  const intervalo = setInterval(() => {
    atual += passo;

    if (atual >= alvo) {
      atual = alvo;
      clearInterval(intervalo);
    }

    element.textContent = Math.floor(atual).toLocaleString("pt-BR");
  }, 30);
}

const observadorNumeros = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.querySelectorAll(".numero").forEach(contar);
        observadorNumeros.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.5 },
);

observadorNumeros.observe(document.querySelector("#numeros"));

const sentinela = document.querySelector(".sentinela");

const observadorSentinela = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      sentinela.textContent = "Missão cumprida: você explorou o oceano! 🏆";
      observadorSentinela.unobserve(sentinela);
    }
  });
}, {threshold: 0.9});

observadorSentinela.observe(sentinela);
