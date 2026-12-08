import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { students } from "./students";
import "./style.css";

const donation =
  "https://www.vakinha.com.br/vaquinha/alunos-de-alagoas-no-etapa-sigmacamp";
const img = (file) => `${import.meta.env.BASE_URL}photos/${file}`;

function Donate({ children = "Doar pela Vakinha", className = "" }) {
  return (
    <a
      className={"btn " + className}
      href={donation}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M4 12 12 4M5.5 4H12v6.5" />
      </svg>
    </a>
  );
}

function Header() {
  return (
    <header className="nav">
      <div className="wrap nav__in">
        <a className="skip" href="#topo">
          Pular para o conteúdo
        </a>
        <a className="brand" href="#topo" aria-label="Rumo ao SigmaCamp, início">
          <span className="brand__mark" aria-hidden="true">Σ</span>
          <span>Rumo ao SigmaCamp</span>
        </a>
        <nav aria-label="Seções" className="nav__links">
          <a href="#nes">O NES</a>
          <a href="#eventos">Eventos</a>
          <a href="#estudantes">Estudantes</a>
          <a href="#apoie">Apoie</a>
        </nav>
        <Donate className="btn--sm">Doar</Donate>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__text">
          <p className="pill">
            <span className="dot" aria-hidden="true" /> Novo Ensino Suplementar · UFAL
          </p>
          <h1 id="hero-title">
            15 estudantes do NES a caminho do ETAPA SigmaCamp 2027.
          </h1>
          <p className="lead">
            Fomos aprovados no SigmaChallenge. Agora falta pagar a viagem até
            Valinhos (SP), em janeiro. A meta é R$ 45 mil, e cada doação conta.
          </p>
          <div className="btn-row">
            <Donate className="btn--primary">Doar pela Vakinha</Donate>
            <a className="btn btn--ghost" href="#estudantes">
              Conhecer os estudantes
            </a>
          </div>
        </div>
        <figure className="hero__photo">
          <img
            src={img("nes_sigmacamp.jpeg")}
            alt="Grupo de estudantes do NES com camisetas roxas diante do painel do ETAPA SigmaCamp"
            fetchpriority="high"
          />
        </figure>
      </div>
      <dl className="wrap hero__facts">
        <div>
          <dt>Estudantes</dt>
          <dd>15</dd>
        </div>
        <div>
          <dt>Meta</dt>
          <dd>R$ 45 mil</dd>
        </div>
        <div>
          <dt>Quando</dt>
          <dd>Jan. 2027</dd>
        </div>
      </dl>
    </section>
  );
}

function Nes() {
  return (
    <section id="nes" className="nes" aria-labelledby="nes-title">
      <div className="wrap nes__grid">
          <div className="nes__copy">
            <p className="kicker">Quem somos</p>
            <h2 id="nes-title">
              Alunos do ensino médio estudando matemática de universidade.{" "}
              <span className="soft">Na UFAL, de graça.</span>
            </h2>
            <p>
              O Novo Ensino Suplementar (NES) é um programa gratuito do
              Instituto de Matemática da Universidade Federal de Alagoas,
              criado em 2022. Estudamos tópicos avançados do ensino superior,
              como cálculo, álgebra linear e aprendizado de máquina, ainda no
              ensino médio.
            </p>
            <p>
              Somos de vários estados do Brasil. Fora da sala, o programa nos
              levou a eventos como olimpíadas científicas e o ETAPA SigmaCamp.
            </p>
          </div>
          <div className="nes__photos">
            <img
              className="nes__big"
              loading="lazy"
              src={img("workshop_usp.jpeg")}
              alt="Estudantes e professores do NES reunidos em um campus arborizado"
            />
            <img
              className="nes__small"
              loading="lazy"
              src={img("evento_programacao.jpeg")}
              alt="Quatro estudantes, três de camiseta roxa do NES, mostrando medalhas em um evento de programação"
            />
          </div>
      </div>
    </section>
  );
}

const quotes = [
  {
    id: 8,
    text: "Acredito que o acesso a novas experiências e ambientes de aprendizagem pode transformar minha formação.",
  },
  {
    id: 13,
    text: "Espero vivenciar novas experiências, trocar ideias e ampliar minha visão sobre as possibilidades acadêmicas e científicas.",
  },
  {
    id: 14,
    text: "Vejo esse evento como uma oportunidade de aumentar meus conhecimentos e entrar em contato com professores das áreas em que desejo atuar.",
  },
];
const nameOf = (id) => students.find((s) => s.id === id).name;

function Events() {
  const [playing, setPlaying] = useState(false);
  return (
    <section id="eventos" className="events" aria-labelledby="events-title">
      <div className="wrap">
        <div className="events__grid">
          <div>
            <p className="kicker kicker--dark">Os eventos Sigma</p>
            <h2 id="events-title">
              Do SigmaChallenge ao ETAPA SigmaCamp.{" "}
              <span className="soft-dark">A prova abre a porta. O camp é a viagem.</span>
            </h2>
            <ol className="steps">
              <li>
                <h3>SigmaChallenge</h3>
                <p>
                  Competição online para estudantes de 12 a 17 anos, com
                  problemas criados por cientistas do Brasil e dos EUA em
                  matemática, física, química, biologia, computação e
                  linguística. É a única forma de acesso ao ETAPA SigmaCamp no
                  Brasil. O NES está entre os organizadores.
                </p>
              </li>
              <li>
                <h3>SigmaFestival</h3>
                <p>
                  Estações, palestras e desafios de ciência em Maceió, com
                  cientistas de universidades do Brasil e do exterior, para
                  estudantes de 12 a 18 anos.
                </p>
              </li>
              <li>
                <h3>ETAPA SigmaCamp</h3>
                <p>
                  Imersão científica no Colégio ETAPA de Valinhos (SP), em
                  janeiro de 2027, para estudantes de 14 a 17 anos. Segue o
                  modelo do SigmaCamp, criado nos EUA por cientistas.
                </p>
              </li>
            </ol>
          </div>
          <img
            className="events__photo"
            loading="lazy"
            src={img("nes_sigmafestival.jpeg")}
            alt="Estudantes do NES de camisetas roxas e laranjas diante do painel do SigmaFestival"
          />
        </div>
        <div className="video">
          {playing ? (
            <iframe
              title="Vídeo: conheça o SigmaCamp"
              src="https://www.youtube-nocookie.com/embed/F65HMsFeOaM?autoplay=1"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <button
              className="video__cover"
              onClick={() => setPlaying(true)}
              aria-label="Assistir ao vídeo sobre o SigmaCamp"
            >
              <img
                loading="lazy"
                src="https://i.ytimg.com/vi/F65HMsFeOaM/maxresdefault.jpg"
                onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "https://i.ytimg.com/vi/F65HMsFeOaM/hqdefault.jpg"; }}
                alt=""
              />
              <span className="video__play" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
              </span>
              <span className="video__label">Assista: como é o SigmaCamp</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

function Meaning() {
  return (
    <section id="significado" className="meaning" aria-labelledby="meaning-title">
      <div className="wrap">
        <h2 id="meaning-title" className="kicker kicker--dark">
          O que o SigmaCamp significa para nós
        </h2>
        <figure className="big-quote">
          <blockquote>
            <p>
              “A dificuldade diante de algo não significa incapacidade de
              compreendê-lo, mas apenas que ainda há um caminho a ser
              percorrido.”
            </p>
          </blockquote>
          <figcaption>{nameOf(7)}</figcaption>
        </figure>
        <div className="quotes">
          {quotes.map((q) => (
            <figure key={q.id}>
              <blockquote>
                <p>“{q.text}”</p>
              </blockquote>
              <figcaption>{nameOf(q.id)}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const initials = (name) =>
  name
    .split(" ")
    .filter((w) => w.length > 2)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

function Students() {
  return (
    <section id="estudantes" className="students" aria-labelledby="students-title">
      <div className="wrap">
        <p className="kicker kicker--dark">Quem vai</p>
        <h2 id="students-title">
          Por trás de cada nome, uma história.{" "}
          <span className="soft-dark">Contada por quem viveu.</span>
        </h2>
        <ol className="people">
          {students.map((s, i) => (
            <li key={s.id} className={"person" + (i % 2 ? " person--flip" : "")}>
              <div className="person__pic">
                {s.photo ? (
                  <img loading="lazy" src={img(s.photo)} alt={`Foto de ${s.name}`} />
                ) : (
                  <div className={`person__mono tone-${i % 3}`} aria-hidden="true">
                    {initials(s.name)}
                  </div>
                )}
              </div>
              <div className="person__text">
                <p className="person__where">{s.location || "Estudante do NES"}</p>
                <h3>{s.name}</h3>
                {s.bio.split("\n\n").map((para, k) => (
                  <p key={k}>{para}</p>
                ))}
              </div>
            </li>
          ))}
        </ol>
        <p className="people__more">
          Mais {15 - students.length === 1 ? "um perfil chega" : "perfis chegam"} em breve.
        </p>
      </div>
    </section>
  );
}

function Support() {
  const [notice, setNotice] = useState("");
  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({ title: "Rumo ao SigmaCamp", url: location.href });
      } else {
        await navigator.clipboard.writeText(location.href);
        setNotice("Link copiado. Agora é só colar onde quiser.");
      }
    } catch (e) {
      if (e.name !== "AbortError")
        setNotice("Não deu para copiar. Copie o endereço na barra do navegador.");
    }
  }
  return (
    <section id="apoie" className="support" aria-labelledby="support-title">
      <div className="wrap support__grid">
        <div>
          <p className="kicker">Apoie</p>
          <h2 id="support-title">
            Ajude 15 estudantes a chegar em Valinhos.
          </h2>
          <p className="support__lead">
            A vaga no ETAPA SigmaCamp a gente já conquistou. O que pesa agora é
            o custo de deslocamento e de participação. Qualquer valor ajuda, e
            compartilhar também.
          </p>
        </div>
        <div className="goal">
          <p className="goal__label">Meta da campanha</p>
          <p className="goal__value">R$ 45.000</p>
          <p className="goal__note">
            O valor já arrecadado e as formas de pagamento estão na página da
            Vakinha.
          </p>
          <div className="goal__actions">
            <Donate className="btn--primary">Doar pela Vakinha</Donate>
            <button className="btn btn--line" onClick={share}>
              Compartilhar a campanha
            </button>
          </div>
          <p className="goal__status" role="status">{notice}</p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__in">
        <a className="brand" href="#topo">
          <span className="brand__mark" aria-hidden="true">Σ</span>
          <span>Rumo ao SigmaCamp</span>
        </a>
        <p>
          Iniciativa independente organizada por estudantes. Não representa
          oficialmente o NES, a UFAL ou o SigmaCamp.
        </p>
        <a className="footer__link" href={donation} target="_blank" rel="noopener noreferrer">
          Página oficial na Vakinha
        </a>
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />
      <main id="topo">
        <Hero />
        <Nes />
        <Events />
        <Meaning />
        <Students />
        <Support />
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
