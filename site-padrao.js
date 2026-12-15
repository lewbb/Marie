/* Conteúdo padrão do site + fotos de teste. A lojista edita tudo na aba "Site" do painel. */
const SITE_PH=(a,b,t)=>"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}'/></linearGradient></defs><rect width='400' height='500' fill='url(#g)'/><circle cx='200' cy='190' r='62' fill='#fff' opacity='.45'/><path d='M80 500c0-120 50-190 120-190s120 70 120 190z' fill='#fff' opacity='.45'/><text x='200' y='470' font-family='sans-serif' font-size='17' fill='#123d5f' text-anchor='middle' opacity='.7'>${t}</text></svg>`);
const SITE_PHW=(a,b,t)=>"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 700'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}'/></linearGradient></defs><rect width='1600' height='700' fill='url(#g)'/><circle cx='1160' cy='250' r='110' fill='#fff' opacity='.45'/><path d='M930 700c0-190 100-300 230-300s230 110 230 300z' fill='#fff' opacity='.45'/><text x='1160' y='660' font-family='sans-serif' font-size='26' fill='#123d5f' text-anchor='middle' opacity='.7'>${t}</text></svg>`);
const SITE_COR=[["#a6d7ee","#e6f3fa"],["#e6def5","#f7e0e9"],["#ddefe5","#cfe6f5"],["#f7e0e9","#d6ecf8"]];
const sitePHW=(i,t)=>SITE_PHW(...SITE_COR[i%4],"foto de teste · "+t);
const sitePH=(i,t)=>SITE_PH(...SITE_COR[i%4],"foto de teste · "+t);
const ICO_P={
 Conjuntos:'<path d="M22 6l-8 5 3 7 5-2v11h14V16l5 2 3-7-8-5c-1 3-4 5-6 5s-5-2-6-5z"/><path d="M18 38h28l3 18H35l-3-9-3 9H15z"/>',
 Leggings:'<path d="M20 6h24l3 14-6 38h-7l-2-26-2 26h-7l-6-38z"/><path d="M20 12h24"/>',
 "Calções":'<path d="M16 12h32l5 34H36l-4-14-4 14H11z"/><path d="M16 19h32"/>',
 Jaquetas:'<path d="M24 8l-13 6-4 32 8 2 3-20v26h28V28l3 20 8-2-4-32-13-6c-1 4-4 6-8 6s-7-2-8-6z"/><path d="M32 14v44"/>',
 Camisetas:'<path d="M22 8L8 16l6 12 8-4v30h20V24l8 4 6-12-14-8c-1 4-5 6-10 6s-9-2-10-6z"/>',
 "Promoções":'<path d="M8 34L34 8h22v22L30 56 8 34z"/><circle cx="44" cy="20" r="3.5"/>',
 Novidades:'<path d="M32 6l6 17 17 6-17 6-6 17-6-17-17-6 17-6z"/>',
 Favoritos:'<path d="M32 54S8 40 8 24a12 12 0 0124-4 12 12 0 0124 4c0 16-24 30-24 30z"/>'};
const ICO=n=>ICO_P[n]?`<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO_P[n]}</svg>`:"";
const SITE_DEF={
 avisos:["Envio em até 24h úteis","Pix e cartão","Retire na loja em Carambeí"],
 slides:[{img:"",titulo:"Maquiagem de *qualidade*.\nPreço que cabe no *bolso*.",texto:"Escolha seus favoritos e finalize pelo WhatsApp. Enviamos para todo o Brasil.",botao:"Ver produtos",link:"#loja",overlay:"45",cor:"Texto escuro",pos:"Esquerda",fonte:"Elegante",tam:"Médio",alt:"Normal"},{img:"",titulo:"Novidades da *semana*",texto:"Lançamentos fresquinhos na Marie Makeup.",botao:"Ver lançamentos",link:"#novidades"},{img:"",titulo:"Aproveite a *Liquida Marie*",texto:"Preços especiais por tempo limitado.",botao:"Ver promoções",link:"#promocoes"}],
 perks:[{t:"Envio rápido",s:"em até 24h úteis"},{t:"Pix e cartão",s:"pague com segurança"},{t:"Retire na loja",s:"Rua do Bronze, Carambeí"},{t:"Troca sem custo",s:"se houver erro no envio"}],
 sobre:"A Marie Makeup nasceu há 8 meses em Carambeí, com **produtos de qualidade e preço acessível**. Atendimento próximo, comunicação clara e transparência em cada pedido.",
 tilesTitulo:"Compre por categoria",tiles:["","","","","",""],
 colecoes:[{img:"",etiqueta:"Novidade",titulo:"Lip oils e glosses",botao:"Ver agora",link:"Gloss"},{img:"",etiqueta:"Por tempo limitado",titulo:"Liquida Marie",botao:"Aproveitar",link:"Liquida Marie"}],
 railNov:"Novidades",railPro:"Liquida Marie",
 depoTitulo:"Quem usa, ama",
 depo:[0,1,2,3].map(()=>({img:"",nome:"",nota:"5",variacao:"",data:"",texto:""})),
 vip:{titulo:"Novidades em primeira mão",texto:"Chame a gente no WhatsApp para saber dos lançamentos e promoções antes de todo mundo.",botao:"Quero receber novidades"},
 pol:[{t:"Trocas",x:"Se vier tonalidade ou produto diferente do escolhido, fale com a gente com o número do pedido e fotos. Sem custo quando houver erro no envio."},{t:"Entrega",x:"Correios para todo o Brasil, motoboy local e retirada na loja. Envio em até 24h úteis após a confirmação do pagamento."},{t:"Pagamento",x:"Pix e cartão. Dinheiro apenas na retirada ou no atendimento presencial."},{t:"Privacidade",x:"Usamos seu nome e telefone só para atender o pedido."}],
 rodape:"Maquiagens e cosméticos em Carambeí, com envio para todo o Brasil."
};
function siteMerge(d,o){if(Array.isArray(d))return d.map((x,i)=>siteMerge(x,o&&o[i]));if(d&&typeof d==="object"){const r={};for(const k in d)r[k]=siteMerge(d[k],o&&o[k]);return r}return o!=null&&o!==""?o:d}
const siteEsc=x=>String(x??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const siteFmt=x=>siteEsc(x).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\*(.+?)\*/g,"<b>$1</b>").replace(/\n/g,"<br>");
/* Aplica foto, véu, fonte, tamanho e posição ao banner principal (usado pelo site e pela prévia do painel). vw = largura da tela. */
function siteHeroApply(el,h,vw){
 const L=h.cor!=="Texto claro",ov=Math.max(0,Math.min(90,+h.overlay||0))/100,b=L?"255,255,255":"0,0,0";
 el.style.backgroundImage=h.img?`linear-gradient(rgba(${b},${ov}),rgba(${b},${ov})),url('${String(h.img).replace(/['"()\s]/g,encodeURIComponent)}')`:"";
 el.style.backgroundSize="cover";el.style.backgroundPosition="center";
 const w=el.querySelector(".wrap"),t=w.firstElementChild,h1=el.querySelector("h1"),p=el.querySelector("p"),hl=el.querySelector(".hl");
 const al={"Esquerda":"left","Centro":"center","Direita":"right"}[h.pos]||"left";
 const ff={"Elegante":"var(--serif)","Moderna":"var(--sans)","Clássica":'Georgia,"Times New Roman",serif'}[h.fonte]||"var(--serif)";
 const k={"Pequeno":.8,"Médio":1,"Grande":1.25}[h.tam]||1;
 const mh={"Normal":0,"Alto":420,"Muito alto":560}[h.alt]||0;
 el.style.minHeight=mh?mh+"px":"";el.style.display=mh?"flex":"";el.style.alignItems=mh?"center":"";
 w.style.width=mh?"100%":"";
 w.style.gridTemplateColumns=(al==="left"&&vw>900)?"":"1fr";
 if(hl)hl.style.display=(al==="left"&&!h.img&&vw>900)?"":"none";
 t.style.textAlign=al;t.style.color=L?"":"#fff";t.style.textShadow=L?"":"0 1px 12px rgba(0,0,0,.35)";
 t.style.maxWidth=al==="left"?"":"720px";t.style.margin=al==="center"?"0 auto":al==="right"?"0 0 0 auto":"";
 p.style.marginLeft=al==="left"?"":"auto";p.style.marginRight=al==="center"?"auto":"";
 h1.style.fontFamily=ff;h1.style.lineHeight="1.05";
 h1.style.fontSize=Math.round(Math.max(36,Math.min(62,vw*.06))*k)+"px";
}