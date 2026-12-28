import { useEffect, useState } from 'react'
import { Quartos, Comodidades, Galeria, Consulta } from './components/Sections.jsx'
import { wa } from './data/pousada.js'

export default function App(){
 const [scrolled,setScrolled]=useState(false)
 useEffect(()=>{const fn=()=>setScrolled(window.scrollY>40);fn();window.addEventListener('scroll',fn);return()=>window.removeEventListener('scroll',fn)},[])
 return <div>
  <header className={scrolled?'top scrolled':'top'}>
    <a href="#inicio" className="brand"><img src="/images/logo-cactus.webp" alt="Pousada Cactus"/></a>
    <nav><a href="#quartos">Quartos</a><a href="#comodidades">Comodidades</a><a href="#galeria">Galeria</a><a href="#localizacao">Localização</a></nav>
    <a className="btn small" href="#reserva">Reservar</a>
  </header>
  <main id="inicio">
   <section className="hero"><picture><source media="(max-width:820px)" srcSet="/images/hero-lencois-mobile.webp"/><img className="hero-bg" src="/images/hero-lencois.webp" alt="Lagoa entre dunas dos Lençóis Maranhenses ao pôr do sol" fetchPriority="high"/></picture>
    <div className="hero-card"><img src="/images/logo-cactus.webp" alt="" className="hero-logo"/>
     <p className="eyebrow">Barreirinhas · Maranhão</p>
     <h1>Hospede-se a poucos metros do centro</h1>
     <p>Quartos confortáveis, estacionamento gratuito e o melhor custo-benefício para conhecer os Lençóis Maranhenses.</p>
     <div className="cta"><a className="btn big" href="#reserva">Consultar datas</a><a className="btn ghost big" href="#quartos">Ver quartos</a></div>
    </div>
   </section>
   <div className="marquee" aria-hidden="true"><span>Centro de Barreirinhas ✦ Beira Rio ✦ Estacionamento gratuito ✦ Wi-fi ✦ Ar-condicionado ✦ Lençóis Maranhenses ✦&nbsp;</span><span>Centro de Barreirinhas ✦ Beira Rio ✦ Estacionamento gratuito ✦ Wi-fi ✦ Ar-condicionado ✦ Lençóis Maranhenses ✦&nbsp;</span></div>
   <section className="sec intro"><div><p className="eyebrow">A pousada</p><h2>Conforto e economia, sem rodeio</h2>
   <p className="lead">A Pousada Cactus fica em localização privilegiada de Barreirinhas, a poucos metros do centro, da Beira Rio e dos principais restaurantes, padarias e agências de turismo. Ambiente acolhedor, serviço atencioso e fácil acesso às excursões dos Lençóis.</p>
   <p>Não incluímos café da manhã — é essa escolha que garante uma das melhores relações custo-benefício da região, ideal para quem busca praticidade.</p></div>
   <img src="/images/fachada.webp" alt="Fachada da Pousada Cactus com placa verde" loading="lazy"/></section>
   <Quartos/><Comodidades/><Galeria/>
   <section id="localizacao" className="sec intro rev"><img src="/images/cama-casal.webp" alt="Cama de casal arrumada com toalhas" loading="lazy"/>
    <div><p className="eyebrow">Localização</p><h2>Rua Joaquim Diniz, nº 100</h2>
    <p className="lead">Casa de dois pisos no centro de Barreirinhas/MA — acesso fácil de carro comum, com estacionamento no local. A cerca de 450 m do centro.</p>
    <div className="cta"><a className="btn" href="https://www.google.com/maps/search/?api=1&query=Pousada+Cactus+Rua+Joaquim+Diniz+100+Barreirinhas+MA" target="_blank" rel="noreferrer">Como chegar</a>
    <a className="btn ghost dark-ghost" href="https://www.instagram.com/pousadacactus" target="_blank" rel="noreferrer">@pousadacactus</a></div></div></section>
   <Consulta/>
  </main>
  <footer><img src="/images/logo-cactus.webp" alt="Pousada Cactus"/><p>Rua Joaquim Diniz, nº 100 · Barreirinhas/MA<br/>WhatsApp (98) 98740-6114 · Instagram @pousadacactus</p><p className="fine">Prévia de site criada para apresentação à pousada.</p></footer>
  <a className="whats" href={wa('Olá! Quero consultar hospedagem na Pousada Cactus.')} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp">
   <svg viewBox="0 0 32 32" width="30" height="30" fill="#fff"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.4 7L4.6 29l7.3-1.9c1.2.7 2.7 1 4.1 1 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm5.9 16.9c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.2-3.9-.8-3.3-1.3-5.4-4.7-5.6-4.9-.2-.2-1.3-1.8-1.3-3.4s.8-2.4 1.1-2.7c.3-.3.6-.4.9-.4h.6c.2 0 .5-.1.7.6l1 2.4c.1.2.1.4 0 .6l-.4.6-.5.6c-.1.2-.3.4-.1.7.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.3 1.1c.3.2.6.3.6.4.1.2.1.8-.2 1.5z"/></svg></a>
 </div>
}
