import { useState } from 'react'
import { quartos, comodidades, galeria, wa } from '../data/pousada.js'

export function Quartos(){return <section id="quartos" className="sec"><p className="eyebrow">Hospedagem</p><h2>Quartos simples, descanso de verdade</h2><p className="lead">Quatro quartos, atendimento atencioso e valor sob consulta — fale no WhatsApp e monte sua estadia.</p>
<div className="rooms">{quartos.map(q=><article key={q.n} className="room"><div className="room-img"><img src={q.img} alt={q.nome} loading="lazy"/><span>{q.n}</span></div><h3>{q.nome}</h3><p>{q.texto}</p><ul>{q.itens.map(i=><li key={i}>{i}</li>)}</ul><a className="btn" href={wa(`Olá! Quero consultar disponibilidade do ${q.nome.toLowerCase()} na Pousada Cactus.`)} target="_blank" rel="noreferrer">Consultar valor</a></article>)}</div>
<p className="note">* Configuração de banheiro conforme o quarto — confirme na consulta.</p></section>}

export function Comodidades(){return <section id="comodidades" className="sec dark"><p className="eyebrow light">Por que a Cactus</p><h2>Praticidade a poucos metros do centro</h2>
<div className="grid">{comodidades.map(([t,d])=><div key={t} className="cell"><h3>{t}</h3><p>{d}</p></div>)}</div></section>}

export function Galeria(){const [sel,setSel]=useState(null);return <section id="galeria" className="sec"><p className="eyebrow">Galeria</p><h2>A casa, sem filtro</h2>
<div className="gal">{galeria.map(([src,alt],i)=><button key={src} onClick={()=>setSel(i)} aria-label={`Ampliar: ${alt}`}><img src={src} alt={alt} loading="lazy"/></button>)}</div>
{sel!==null&&<div className="lightbox" onClick={()=>setSel(null)} role="dialog" aria-label="Foto ampliada"><img src={galeria[sel][0]} alt={galeria[sel][1]}/><span>{galeria[sel][1]} — toque para fechar</span></div>}</section>}

export function Consulta(){const [f,setF]=useState({nome:'',entrada:'',saida:'',pessoas:'2'})
const enviar=e=>{e.preventDefault();window.open(wa(`Olá! Sou ${f.nome||'...'}. Quero consultar hospedagem na Pousada Cactus de ${f.entrada||'?'} a ${f.saida||'?'} para ${f.pessoas} pessoa(s).`),'_blank')}
return <section id="reserva" className="sec reserva"><div><p className="eyebrow light">Reserva direta</p><h2>Consulte suas datas</h2><p>Check-in das 13h às 23h · check-out até 11h. Resposta pelo WhatsApp (98) 98740-6114.</p></div>
<form onSubmit={enviar}><label>Nome<input required value={f.nome} onChange={e=>setF({...f,nome:e.target.value})} placeholder="Seu nome"/></label>
<label>Entrada<input type="date" value={f.entrada} onChange={e=>setF({...f,entrada:e.target.value})}/></label>
<label>Saída<input type="date" value={f.saida} onChange={e=>setF({...f,saida:e.target.value})}/></label>
<label>Pessoas<select value={f.pessoas} onChange={e=>setF({...f,pessoas:e.target.value})}>{[1,2,3,4,5,6].map(n=><option key={n}>{n}</option>)}</select></label>
<button className="btn big" type="submit">Enviar pelo WhatsApp</button></form></section>}
