// ===== Utils
const $ = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));
const byId = id => document.getElementById(id);

// Step sections
const steps = byId('steps');
const step1 = byId('step1');
const step2 = byId('step2');
const step3 = byId('step3');

// Buttons
const btnNew = byId('btnNew');
const btnHistory = byId('btnHistory');
const modalHist = byId('modalHist');
const closeHist = byId('closeHist');
const histList = byId('histList');
const toStep2Btn = byId('toStep2');
const backTo1Btn = byId('backTo1');
const backTo2Btn = byId('backTo2');
const btnAvaliar = byId('btnAvaliar');
const btnSalvar = byId('btnSalvar');

const buscaSintoma = byId('buscaSintoma');
const chipCategorias = byId('chipCategorias');
const listaSintomas = byId('listaSintomas');
const resultado = byId('resultado');

byId('ano').textContent = new Date().getFullYear();

// CPF mask
function maskCPF(v=''){
  const s = v.replace(/\D/g,'');
  const a = s.substring(0,3);
  const b = s.substring(3,6);
  const c = s.substring(6,9);
  const d = s.substring(9,11);
  let out = a;
  if(b) out += '.'+b;
  if(c) out += '.'+c;
  if(d) out += '-'+d;
  return out;
}
byId('tutorCPF').addEventListener('input', (e)=> e.target.value = maskCPF(e.target.value));

// Data
const CATEGORIAS = [
  { id:'GI', nome:'Gastrointestinal' },
  { id:'RESP', nome:'Respiratório' },
  { id:'TRAUMA', nome:'Trauma/Ortopedia' },
  { id:'URIN', nome:'Urinário' },
  { id:'DERM', nome:'Pele/Ouvido' },
  { id:'NEURO', nome:'Neurológico' },
  { id:'DENT', nome:'Dental' },
  { id:'PARA', nome:'Parasitas' },
  { id:'TOX', nome:'Intoxicação' },
];

const SINTOMAS = [
  {id:'vomito', nome:'Vômito', cat:'GI', desc:'Regurgitação/expulsão de conteúdo gástrico', pesos:{GI:2, TOX:1, PARA:1}, urg:1},
  {id:'diarreia', nome:'Diarreia', cat:'GI', desc:'Fezes amolecidas/líquidas', pesos:{GI:2, PARA:1, TOX:1}, urg:1},
  {id:'sangue_fezes', nome:'Sangue nas fezes', cat:'GI', desc:'Fezes com sangue vivo ou escuro', pesos:{GI:3}, urg:2},
  {id:'nao_come', nome:'Não quer comer', cat:'GI', desc:'Anorexia/inapetência', pesos:{GI:2, TOX:1, DENT:1}, urg:1},
  {id:'dor_abdominal', nome:'Dor abdominal', cat:'GI', desc:'Abdômen rígido/dolorido', pesos:{GI:3, TOX:1}, urg:2},
  {id:'abdomen_distendido', nome:'Abdômen distendido', cat:'GI', desc:'Barriga inchada/“cheia”', pesos:{GI:3}, urg:3},
  {id:'tosse', nome:'Tosse', cat:'RESP', desc:'Tosse seca ou produtiva', pesos:{RESP:3}, urg:1},
  {id:'falta_ar', nome:'Falta de ar', cat:'RESP', desc:'Esforço para respirar', pesos:{RESP:3}, urg:3},
  {id:'resp_rapida', nome:'Respiração rápida', cat:'RESP', desc:'Taquipneia', pesos:{RESP:2}, urg:2},
  {id:'nariz_corrimento', nome:'Nariz escorrendo', cat:'RESP', desc:'Secreção nasal', pesos:{RESP:2}, urg:1},
  {id:'claudicacao', nome:'Manqueira (claudicação)', cat:'TRAUMA', desc:'Coxeando/evita apoiar', pesos:{TRAUMA:3}, urg:1},
  {id:'pata_inchada', nome:'Pata inchada', cat:'TRAUMA', desc:'Edema em membro', pesos:{TRAUMA:3}, urg:2},
  {id:'ferida_aberta', nome:'Ferida aberta', cat:'TRAUMA', desc:'Corte/laceração', pesos:{TRAUMA:3}, urg:2},
  {id:'queda_atrop', nome:'Queda/Atropelamento', cat:'TRAUMA', desc:'Trauma significativo', pesos:{TRAUMA:3}, urg:3},
  {id:'nao_urina', nome:'Não consegue urinar', cat:'URIN', desc:'Esforço doloroso sem urina', pesos:{URIN:3}, urg:3},
  {id:'urina_sangue', nome:'Sangue na urina', cat:'URIN', desc:'Hematúria', pesos:{URIN:3}, urg:2},
  {id:'urina_freq', nome:'Urina em pequenas quantidades', cat:'URIN', desc:'Polaciúria/estrangúria', pesos:{URIN:3}, urg:2},
  {id:'coceira', nome:'Coceira intensa', cat:'DERM', desc:'Prurido, lambe/arranha muito', pesos:{DERM:3, PARA:1}, urg:1},
  {id:'feridas_pele', nome:'Feridas na pele', cat:'DERM', desc:'Lesões, crostas, secreção', pesos:{DERM:3}, urg:1},
  {id:'queda_pelos', nome:'Queda de pelos', cat:'DERM', desc:'Alopecia localizada/difusa', pesos:{DERM:3, PARA:1}, urg:1},
  {id:'otite', nome:'Orelha inflamada (otite)', cat:'DERM', desc:'Cheiro/ secreção/ coça orelha', pesos:{DERM:3}, urg:1},
  {id:'convulsao', nome:'Convulsão', cat:'NEURO', desc:'Contrações involuntárias/episódios', pesos:{NEURO:3}, urg:3},
  {id:'desorientado', nome:'Desorientação/Andar em círculos', cat:'NEURO', desc:'Ataxia, cabeça inclinada', pesos:{NEURO:3}, urg:2},
  {id:'dor_boca', nome:'Dor na boca/Mau hálito', cat:'DENT', desc:'Sialorreia, não mastiga', pesos:{DENT:3, GI:1}, urg:1},
  {id:'dente_quebrado', nome:'Dente quebrado', cat:'DENT', desc:'Fratura dentária', pesos:{DENT:3}, urg:1},
  {id:'pulgas', nome:'Pulgas visíveis', cat:'PARA', desc:'Parasitas externos', pesos:{PARA:3, DERM:1}, urg:1},
  {id:'carrapatos', nome:'Carrapatos', cat:'PARA', desc:'Parasitas aderidos', pesos:{PARA:3, DERM:1}, urg:1},
  {id:'verm_escaras', nome:'Vermes nas fezes', cat:'PARA', desc:'Vermes visíveis/segmentos', pesos:{PARA:3, GI:1}, urg:1},
  {id:'poss_toxico', nome:'Possível veneno/intoxicação', cat:'TOX', desc:'Ingestão de substância tóxica', pesos:{TOX:3, GI:2, NEURO:1}, urg:3},
  {id:'letargia', nome:'Prostração/letargia', cat:'GI', desc:'Muito cansado/sem energia', pesos:{GI:1, RESP:1, TOX:1, URIN:1}, urg:2},
  {id:'febre', nome:'Febre (corpo quente)', cat:'GI', desc:'Temperatura elevada/orelhas quentes', pesos:{GI:1, RESP:1, URIN:1, DERM:1}, urg:1},
  {id:'sangramento', nome:'Sangramento ativo', cat:'TRAUMA', desc:'Hemorragia visível', pesos:{TRAUMA:3, TOX:1}, urg:3},
  {id:'gengiva_palida', nome:'Gengivas pálidas/azuladas', cat:'RESP', desc:'Hipóxia/anemia', pesos:{RESP:3, TRAUMA:2, TOX:2}, urg:3},
];

const CONDICOES = {
  GI: { nome:'Trato gastrointestinal', exemplos:['gastroenterite','obstrução','úlcera','corpo estranho'], dicas:'Ofereça água em pequenas quantidades. Não administre remédios humanos.' },
  RESP: { nome:'Sistema respiratório', exemplos:['traqueobronquite','asma felina','pneumonia'], dicas:'Ambiente calmo e arejado. Evite esforço.' },
  TRAUMA: { nome:'Trauma/Ortopedia', exemplos:['contusão','fratura','ferida'], dicas:'Imobilize o membro se possível. Evite movimentar muito.' },
  URIN: { nome:'Sistema urinário', exemplos:['cistite','obstrução uretral','cálculos'], dicas:'Obstrução urinária é emergência — procure atendimento.' },
  DERM: { nome:'Pele e ouvidos', exemplos:['dermatite','piodermite','otite'], dicas:'Use colar elizabetano se estiver se ferindo. Mantenha seco/limpo.' },
  NEURO: { nome:'Neurológico', exemplos:['convulsão','vestibulopatia'], dicas:'Durante crise, evite objetos ao redor e conte a duração.' },
  DENT: { nome:'Dental/Oral', exemplos:['dor dental','abscesso','fratura de dente'], dicas:'Ofereça alimento macio e água fresca.' },
  PARA: { nome:'Parasitas', exemplos:['pulgas','carrapatos','vermes'], dicas:'Banho terapêutico e antiparasitários orientados por veterinário.' },
  TOX: { nome:'Possível intoxicação', exemplos:['venenos','medicamentos','plantas tóxicas'], dicas:'Leve a embalagem/ nome da substância ao veterinário.' },
};

// Stepper visuals
function setStep(n){
  [step1, step2, step3].forEach((s, i)=> s.classList.toggle('hidden', i !== n-1));
  $$('#steps .step-pill').forEach((li, i)=> {
    li.classList.toggle('active', i === n-1);
  });
}
byId('backTo1')?.addEventListener('click', ()=> setStep(1));
byId('backTo2')?.addEventListener('click', ()=> setStep(2));
byId('btnNew').addEventListener('click', ()=>{
  $('#formTutorPet').reset();
  $('#textoLivre').value='';
  $$('#listaSintomas input[type="checkbox"]').forEach(c=> c.checked=false);
  setStep(1);
});
byId('btnHistory').addEventListener('click', openHistory);
byId('closeHist').addEventListener('click', ()=> modalHist.classList.add('hidden'));
modalHist.addEventListener('click', (e)=> { if(e.target===modalHist) modalHist.classList.add('hidden'); });

toStep2Btn.addEventListener('click', ()=>{
  if(!$('#formTutorPet').reportValidity()) return;
  setStep(2);
});

// chips
function renderChips(){
  chipCategorias.innerHTML = '';
  const allBtn = document.createElement('button');
  allBtn.textContent = 'Todos';
  allBtn.className = 'btn-chip active';
  allBtn.dataset.cat = 'ALL';
  chipCategorias.appendChild(allBtn);
  CATEGORIAS.forEach(c => {
    const b = document.createElement('button');
    b.textContent = c.nome;
    b.dataset.cat = c.id;
    b.className = 'btn-chip';
    chipCategorias.appendChild(b);
  });
}
renderChips();

// sintomas
function renderSintomas(filtroTexto='', cat='ALL'){
  const f = filtroTexto.trim().toLowerCase();
  listaSintomas.innerHTML = '';
  SINTOMAS.filter(s => {
    const matchTxt = !f || s.nome.toLowerCase().includes(f) || (s.desc||'').toLowerCase().includes(f);
    const matchCat = cat==='ALL' || s.cat===cat;
    return matchTxt && matchCat;
  }).forEach(s => {
    const id = 'sx_' + s.id;
    const wrap = document.createElement('label');
    wrap.className = 'card-symptom animate-fade-up';
    wrap.innerHTML = `
      <input type="checkbox" id="${id}" data-sid="${s.id}" class="mt-1.5 accent-emerald-500">
      <div>
        <h4 class="font-semibold leading-tight">${s.nome}</h4>
        <p class="text-emerald-200/75 text-sm">${s.desc}</p>
        <small class="text-emerald-200/60">Grupo: ${(CONDICOES[s.cat]?.nome) || s.cat}</small>
      </div>
    `;
    listaSintomas.appendChild(wrap);
  });
}
renderSintomas();

chipCategorias.addEventListener('click', (ev)=>{
  const b = ev.target.closest('button'); if(!b) return;
  $$('#chipCategorias button').forEach(x=> x.classList.remove('active'));
  b.classList.add('active');
  renderSintomas(buscaSintoma.value, b.dataset.cat || 'ALL');
});
buscaSintoma.addEventListener('input', ()=> {
  const activeCat = $('#chipCategorias .active')?.dataset?.cat || 'ALL';
  renderSintomas(buscaSintoma.value, activeCat);
});

// Triagem
function triagem({selecionados=[], textoLivre=''}){
  const scores = {GI:0, RESP:0, TRAUMA:0, URIN:0, DERM:0, NEURO:0, DENT:0, PARA:0, TOX:0};
  let urg = 0;
  const chosen = new Set(selecionados);
  SINTOMAS.forEach(s => {
    if(chosen.has(s.id)){
      for(const k in s.pesos){ scores[k] += s.pesos[k]; }
      urg += s.urg || 0;
    }
  });

  const tx = (textoLivre||'').toLowerCase();
  const KW = [
    {re:/desmaio|desmaiou|apagar|colaps/i, add:{TRAUMA:2, TOX:1}, urg:3},
    {re:/envenen|raticida|veneno|tox/i, add:{TOX:3, GI:1}, urg:3},
    {re:/respir(a|ação)|sufoc|chiad|falta de ar|taquipn/i, add:{RESP:2}, urg:2},
    {re:/sangue/i, add:{TRAUMA:1, GI:1, URIN:1}, urg:1},
    {re:/diar(r|re)/i, add:{GI:2}, urg:1},
    {re:/vomit|enjoo|náusea|nausea/i, add:{GI:2}, urg:1},
    {re:/manq|pata|claud/i, add:{TRAUMA:2}, urg:1},
    {re:/pulga|carrap/i, add:{PARA:2, DERM:1}, urg:0},
    {re:/convuls|ataque/i, add:{NEURO:3}, urg:3},
    {re:/febre|quente/i, add:{GI:1, RESP:1}, urg:1},
    {re:/urina(r|ção) difícil|força pra urinar|sem urina/i, add:{URIN:3}, urg:3},
  ];
  KW.forEach(k => {
    if(k.re.test(tx)){
      for(const c in k.add) scores[c]+=k.add[c];
      urg += k.urg||0;
    }
  });

  const entries = Object.entries(scores);
  const total = entries.reduce((a,[,v])=>a+Math.max(v,0),0) || 1;
  const ordered = entries.sort((a,b)=> b[1]-a[1]).slice(0,3).map(([k,v])=>({id:k, score:v, pct: Math.round((Math.max(v,0)/total)*100)}));

  let nivel='monitor', label='Monitorar em casa', badge='badge badge-monitor';
  if(urg >= 6){ nivel='emerg'; label='EMERGÊNCIA'; badge='badge badge-emerg'; }
  else if(urg >= 4){ nivel='urg'; label='Urgente (24-48h)'; badge='badge badge-urg'; }
  else if(urg >= 2){ nivel='agendar'; label='Agendar consulta'; badge='badge badge-agendar'; }

  return {nivel, label, badge, ordered, scores, urg};
}

btnAvaliar.addEventListener('click', ()=>{
  const selecionados = $$('#listaSintomas input:checked').map(c=> c.dataset.sid);
  const textoLivre = byId('textoLivre').value || '';
  const t = triagem({selecionados, textoLivre});
  renderResultado(t);
  setStep(3);
});

function renderResultado(t){
  const blocoConds = t.ordered.map(o=>{
    const ci = CONDICOES[o.id];
    const nome = ci?.nome || o.id;
    const exemplos = (ci?.exemplos||[]).slice(0,3).join(', ');
    const dicas = ci?.dicas || '';
    return `<div class="rounded-xl border border-emerald-900/60 bg-emerald-950/40 p-3 animate-fade-up">
      <h4 class="font-semibold">${nome} — <span class="text-emerald-200/80">${o.pct}%</span></h4>
      <p class="text-emerald-200/75 text-sm mt-1"><span class="opacity-70">Possibilidades comuns:</span> ${exemplos||'—'}</p>
      <p class="text-emerald-200/80 mt-2">${dicas}</p>
    </div>`;
  }).join('');

  resultado.innerHTML = `
    <div class="${t.badge}">${t.label}</div>
    ${blocoConds}
  `;
}

// Histórico local
function getHist(){ try{ return JSON.parse(localStorage.getItem('vt_hist')||'[]'); }catch{ return []; } }
function setHist(v){ localStorage.setItem('vt_hist', JSON.stringify(v)); }

btnSalvar.addEventListener('click', ()=>{
  const item = {
    id: 'case_'+Date.now(),
    quando: new Date().toISOString(),
    tutor: $('#tutorNome').value.trim(),
    cpf_mask: $('#tutorCPF').value.trim(),
    email: $('#tutorEmail').value.trim(),
    pet: {
      nome: $('#petNome').value.trim(),
      especie: $('#petEspecie').value,
      idade: $('#petIdade').value,
      peso: $('#petPeso').value,
    },
    obs: $('#observacoes').value.trim(),
    textoLivre: $('#textoLivre').value.trim(),
    sintomas: $$('#listaSintomas input:checked').map(c=> c.dataset.sid),
    resultado: resultado.innerHTML
  };
  const hist = getHist();
  hist.unshift(item);
  setHist(hist);
  alert('Caso salvo localmente! Abra o Histórico para ver.');
});

function openHistory(){
  const hist = getHist();
  histList.innerHTML = '';
  if(hist.length===0){
    histList.innerHTML = '<p class="text-emerald-200/70">Nenhum caso salvo ainda.</p>';
  }else{
    hist.forEach(h => {
      const d = new Date(h.quando);
      const el = document.createElement('div');
      el.className = 'rounded-xl border border-emerald-900/60 bg-emerald-950/40 p-3';
      el.innerHTML = `
        <div class="flex items-center justify-between gap-2">
          <strong>${h.pet.nome} (${h.pet.especie})</strong>
          <span class="text-emerald-200/70 text-sm">${d.toLocaleString()}</span>
        </div>
        <div class="text-emerald-200/70 text-sm mt-1">Tutor: ${h.tutor} • CPF: ${h.cpf_mask||'—'} • E-mail: ${h.email}</div>
        <details class="mt-2">
          <summary class="cursor-pointer">Ver sintomas selecionados</summary>
          <ul class="list-disc list-inside text-emerald-200/80">
            ${h.sintomas.map(sid => {
              const s = SINTOMAS.find(x=>x.id===sid);
              return `<li>${(s?.nome||sid)}</li>`;
            }).join('')}
          </ul>
          <p class="italic text-emerald-200/70">${h.textoLivre||''}</p>
        </details>
        <div class="mt-2">${h.resultado}</div>
      `;
      histList.appendChild(el);
    });
  }
  modalHist.classList.remove('hidden');
}
