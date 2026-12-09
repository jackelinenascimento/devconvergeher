// Execute node render.mjs após editar event.mjs. A Netlify publica a raiz diretamente.
import { writeFileSync } from 'node:fs';
import { event, rooms, speakers, mentors, organizers, organizations, communities, supporters, activities, talks } from './event.mjs';

function render(){

  const people = {...speakers,...mentors};
  const first = activities[0], last = activities.at(-1);
  const featuredSupporters = ['anhembi','humasynk','ibm','hostgator','oracle'];
  const lastSupporters = ['comtech'];
  const featuredCommunities = ['codigo','leitura','mulheres','wohackers','connect','tlc'];
  const orderedCommunities = [
    ...featuredCommunities,
    ...communities.filter(id => !featuredCommunities.includes(id))
      .sort((a,b) => organizations[a].name.localeCompare(organizations[b].name, 'pt-BR'))
  ];
  const orderedSupporters = [
    ...featuredSupporters,
    ...supporters.filter(id => !featuredSupporters.includes(id) && !lastSupporters.includes(id))
      .sort((a,b) => organizations[a].name.localeCompare(organizations[b].name, 'pt-BR')),
    ...lastSupporters
  ];
  const formatTime = time => time.replace(/^0/, '').replace(/:00$/, 'h').replace(/:(\d{2})$/, 'h$1');
  const localDate = new Date(event.date + 'T12:00:00-03:00');
  const date = localDate.toLocaleDateString('pt-BR',{timeZone:event.zone,day:'numeric',month:'long',year:'numeric'});
  const address = `${event.street} · ${event.district}, ${event.city}`;
  const map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(event.venue + ', ' + address);
  const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  function sessionTitle(a) {
    return a.title || talks[a.personId]?.title || a.types[0];
  }

  function participantDetails(id, sessions = activities.filter(a => a.personId === id)) {
    const p = people[id];
    return `<div class="detail-body">
      ${p.bio ? `<p class="bio">${escape(p.bio)}</p>` : ''}
      <a href="${p.url}">LinkedIn de ${escape(p.name)}</a>
      <h3>Atividades no evento</h3>
      ${sessions.map(a => {
        const summary = sessionTitle(a) === talks[id]?.title && talks[id]?.summary;
        return `<p><a href="#${a.id}">${escape(sessionTitle(a))}</a><br>${a.start} – ${a.end} · ${rooms[a.room]}</p>${summary ? `<p>${escape(summary)}</p>` : ''}`;
      }).join('')}
    </div>`;
  }

  function card(a) {
    const p = people[a.personId], org = organizations[a.organization];
    return `<article class="activity" id="${a.id}" data-room="${a.room || ''}" data-room-name="${escape(a.room ? rooms[a.room] : 'Intervalos gerais')}" data-types="${a.types.join('/')}" data-start="${a.start}" data-end="${a.end || ''}" tabindex="-1">
        <div class="meta"><span>${a.start}${a.end ? ' – '+a.end : ' · manhã'}</span>${a.room ? `<span>${rooms[a.room]}</span>` : ''}</div>
        <span class="kind">${a.types.join(' · ')}</span>
        <h4>${escape(sessionTitle(a))}</h4>
        ${p ? `<details class="session-details"><summary data-person="${a.personId}"><img src="${p.photo}" width="40" height="40" loading="lazy" alt="">${escape(p.name)}</summary>${participantDetails(a.personId, [a])}</details>` : ''}
        ${a.note ? `<p>${escape(a.note)}</p>` : ''}
        ${org ? `<details class="session-details"><summary data-workshop aria-label="Abrir detalhes do workshop da ${escape(org.name)}"><img src="assets/logos/${org.logo}" width="40" height="40" loading="lazy" alt="">${escape(org.name)}</summary><div class="detail-body"><p>${formatTime(a.start)} às ${formatTime(a.end)} · ${escape(rooms[a.room])}</p>${(a.description || []).map(paragraph => `<p>${escape(paragraph)}</p>`).join('')}<p>${a.capacity} participantes.</p><a href="${org.url}">Site da ${escape(org.name)}</a></div></details>` : ''}
      </article>`;
  }

  function schedule() {
    const starts = [...new Set(activities.map(a => a.start))];
    return starts.map(start => {
      const sessions = activities.filter(a => a.start === start).map(card);
      const continuing = activities.filter(a => a.start < start && start < a.end);
      const notes = continuing.map(a => `<p class="continuation">${escape(rooms[a.room] || 'Evento')} · <a href="#${a.id}">${escape(sessionTitle(a))}</a> segue até as ${formatTime(a.end)}.</p>`);
      return `<section class="slot"><h3>${start}</h3><div>${notes.join('')}<div class="sessions">${sessions.join('\n')}</div></div></section>`;
    }).join('\n');
  }

  function profile(id, p, details) {
    return `
      <details class="profile" id="perfil-${id}"><summary data-person="${id}" aria-label="Abrir detalhes de ${escape(p.name)}">
        <img width="320" height="320" loading="lazy" src="${p.photo}" alt="${escape(p.name)}">
      </summary>${details}</details>`;
  }
  function directory() {
    const ordered = Object.entries(people).sort(([,a],[,b]) => a.name.localeCompare(b.name, 'pt-BR'));
    return `<div class="profiles">${ordered.map(([id,p]) => profile(id, p, participantDetails(id))).join('')}</div>`;
  }
  function organizerDirectory() {
    return organizers.map(p => {
      const id = 'organizadora-' + p.name.toLowerCase().replaceAll(' ', '-');
      const details = `<div class="detail-body"><p class="bio">${escape(p.bio)}</p><a href="${p.url}">LinkedIn de ${escape(p.name)}</a></div>`;
      return profile(id, p, details);
    }).join('\n');
  }
  function partners(ids) {
    return `<ul class="partners">${ids.map(id=>{
      const o=organizations[id];
      const label = `${o.logo ? `<img ${o.dark?'class="dark" ':''}src="assets/logos/${o.logo}" alt="" width="128" height="60" loading="lazy">` : ''}<span>${escape(o.name)}</span>`;
      return `<li>${o.url ? `<a href="${escape(o.url)}">${label}</a>` : label}</li>`;
    }).join('\n')}</ul>`;
  }
  const schema = {'@context':'https://schema.org','@type':'Event',name:event.name,description:event.description,startDate:`${event.date}T${first.start}:00-03:00`,endDate:`${event.date}T${last.end}:00-03:00`,isAccessibleForFree:true,image:event.shareImage,location:{'@type':'Place',name:event.venue,address:{'@type':'PostalAddress',streetAddress:event.street,addressLocality:event.city,addressRegion:'SP',addressCountry:'BR'}},url:event.registration};
  const title=event.name+' · Programação de 12 de dezembro';
  const description=`Consulte horários, ambientes, palestras e mentorias do ${event.name}, em ${event.city}, e inscreva-se gratuitamente pelo Luma.`;
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title><meta name="description" content="${description}">
  <meta property="og:type" content="website"><meta property="og:locale" content="pt_BR">
  <meta property="og:title" content="${title}"><meta property="og:description" content="${description}">
  <meta property="og:image" content="${event.shareImage}"><meta property="og:image:alt" content="Banner oficial do ${event.name}">
  <meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${event.shareImage}">
  <script type="application/ld+json">${JSON.stringify(schema)}</script>
  <link rel="stylesheet" href="style.css"><script src="agenda.js" defer></script>
</head>
<body>
<a class="skip" href="#programacao">Ir para a programação</a>
<header><div class="wrap bar"><a class="brand" href="#inicio">DevConverge <b>LATAM HER</b></a>
<button class="menu-toggle" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="primary-navigation"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 6h16M4 12h16M4 18h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
<nav id="primary-navigation" aria-label="Principal"><a href="#programacao">Programação</a><a href="#pessoas">Palestrantes e mentores</a><a href="#organizadoras">Organizadoras</a><a href="#comunidades">Comunidades</a><a href="#apoiadores">Apoiadores</a><a href="#informacoes">Informações gerais</a><a href="${event.registration}">Inscrições</a></nav></div></header>
<main id="inicio">
<section class="hero"><div class="wrap intro"><div class="hero-copy"><p class="eyebrow">${date} · ${formatTime(first.start)}–${formatTime(last.end)} · ${event.city}</p>
<h1>DevConverge <span>LATAM HER</span></h1><p class="lead">${event.description}</p>
<p>${event.venue}<br>${address}</p>
<div class="actions"><a class="primary" href="#programacao">Ver programação</a><a href="${event.registration}">Inscreva-se no Luma</a></div>
<small>Evento gratuito · Inscrições sujeitas à aprovação</small></div></div></section>
<section id="programacao" class="section wrap" data-date="${event.date}" data-zone="${event.zone}">
<p class="eyebrow">Sábado · ${date}</p><h2>Programação</h2>
<form id="controls" hidden><fieldset class="view-switch" aria-label="Visualização">
<label><input type="radio" name="view" value="time" checked><span>Por horário</span></label><label><input type="radio" name="view" value="room"><span>Por ambiente</span></label>
</fieldset></form>
<div id="slots">${schedule()}</div></section>
<section id="pessoas" class="tint"><div class="wrap section"><h2>Palestrantes e mentores</h2>
${directory()}</div></section>
<section id="organizadoras" class="wrap section"><h2>Organizadoras</h2><div class="profiles">${organizerDirectory()}</div></section>
<dialog id="person-dialog" aria-labelledby="person-title"><form method="dialog"><button autofocus>Fechar</button></form><h2 id="person-title"></h2><div id="person-content"></div></dialog>
<section id="comunidades" class="wrap section"><h2>Comunidades parceiras</h2>${partners(orderedCommunities)}</section>
<section id="apoiadores" class="wrap section compact"><h2>Apoiadores</h2>${partners(orderedSupporters)}</section>
<section id="informacoes" class="tint"><div class="section wrap"><h2>Informações gerais</h2><dl>
<dt>Data e credenciamento</dt><dd>${date}. O credenciamento começa às ${formatTime(first.start)}.</dd>
<dt>Como chegar</dt><dd>${event.venue}<br>${address} · <a href="${escape(map)}">Abrir no mapa</a></dd>
<dt>Alimentação</dt><dd>O evento oferece o café de boas-vindas e o café da tarde. O almoço é por conta de cada participante.</dd>
<dt>Inscrições</dt><dd>Evento gratuito, com vagas limitadas e inscrição sujeita à aprovação. <a href="${event.registration}">Solicitar inscrição no Luma</a></dd></dl></div></section></main>
<footer><div class="wrap bar"><strong>${event.name}</strong><div class="actions"><a href="${event.registration}">Inscrições no Luma</a><a href="${event.linkedin}">LinkedIn do DevConverge</a><a href="https://www.devconvergelatam.com/home">Site oficial do DevConverge LATAM</a></div></div></footer>
</body></html>\n`;
}

writeFileSync(new URL('./index.html', import.meta.url), render().replace(/^[ \t]+\n/gm, ''));
