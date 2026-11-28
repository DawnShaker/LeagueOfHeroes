import {overviewPath} from '../../utils/cabinetOverview';import type {CabinetOverview,OverviewCard,OverviewTarget,OverviewSection} from '../../utils/cabinetOverview';
import {overviewRequest} from '../../utils/cabinetOverviewApi';import type {OverviewTransport} from '../../utils/cabinetOverviewApi';
import {isLocalAuthBypassEnabled,testAccountSupabase} from '../../utils/testAccount';import {reportDate} from '../../utils/gameReports';
const e=(v:string)=>v.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]!);
export async function initializeCabinetOverview(transport?:OverviewTransport,actorOverride?:string){
 const root=document.querySelector<HTMLElement>('#cabinet-overview');if(!root||root.dataset.initialized)return;root.dataset.initialized='true';
 const status=root.querySelector<HTMLElement>('#overview-status')!,content=root.querySelector<HTMLElement>('#overview-content')!,refresh=root.querySelector<HTMLButtonElement>('#overview-refresh')!,compact=root.dataset.compact==='true',actor=actorOverride??new URLSearchParams(location.search).get('as')??'player',local=Boolean(transport)||isLocalAuthBypassEnabled;
 let data:CabinetOverview|null=null,busy=false,sequence=0;
 const path=(target:OverviewTarget)=>overviewPath(target,local,actor),announce=(message:string,error=false)=>{status.textContent=message;status.dataset.kind=error?'error':'success';};
 function card(c:OverviewCard,featured=false){return `<article class="game-card ${featured?'overview-next':''}" data-overview-card="${e(c.id)}"><h4>${e(c.title)}</h4>${c.starts_at?`<p class="game-muted"><time datetime="${e(c.starts_at)}">${e(reportDate(c.starts_at))}</time></p>`:''}<p>${e(c.text)}</p><a class="ghost-button" href="${e(path(c.target))}">${e(c.label)}</a></article>`;}
 function section(key:string,title:string,value:OverviewSection,empty:string,target:OverviewTarget){const cap=compact?(key==='upcoming'?1:2):(key==='characters'?10:6),shown=value.items.slice(0,cap);return `<section class="overview-section" data-overview-section="${key}"><h3>${title} · ${value.total}</h3><div class="games-list">${shown.map(c=>card(c)).join('')||'<p class="empty-value">'+empty+'</p>'}</div>${value.total>shown.length?`<p class="game-muted">Показано ${shown.length} из ${value.total}.</p>`:''}<p><a href="${e(path(target))}">${key==='characters'?'Развитие и импорт':key==='queue'?'Открыть заверение':'Открыть игры'}</a></p></section>`;}
 function render(){if(!data){content.hidden=true;content.replaceChildren();return;}content.hidden=false;const d=data;
  const full=local?'/test/preview/overview/?as='+encodeURIComponent(actor):'/test/cabinet/overview/';
  content.innerHTML=`<div class="overview-summary"><div><strong data-overview-total="games">${d.totals.games}</strong><span>Ближайших игр</span></div><div><strong data-overview-total="attention">${d.totals.attention}</strong><span>Требуют внимания</span></div><div><strong data-overview-total="characters">${d.totals.characters}</strong><span>Ваших персонажей</span></div><div><strong data-overview-total="unread">${d.totals.unread}</strong><span>Непрочитанных уведомлений</span></div></div>
  <p><a href="${e(path({tool:'notifications'}))}">Открыть уведомления</a>${compact?' · <a href="'+e(full)+'">Полный обзор</a>':''}</p>
  <section data-overview-next><h3>Следующее действие</h3>${d.next?card(d.next,true):'<p>Задач, требующих действия, сейчас нет. Можно проверить ближайшие игры и свой лист.</p>'}</section>
  <div class="overview-sections">${section('upcoming','Ближайшие игры',d.upcoming,'Вы пока не записаны на ближайшие игры и не проводите их.',{tool:'games'})}
  ${d.applications.total?section('applications','Заявки на ваши игры',d.applications,'Новых заявок нет.',{tool:'games',scope:'hosting'}):''}
  ${d.reports.total?section('reports','Отчёты мастера',d.reports,'Незавершённых отчётов нет.',{tool:'games',scope:'hosting'}):''}
  ${d.queue.total?section('queue','Очередь заверения',d.queue,'Открытых заявок нет.',{tool:'reviews'}):''}
  ${section('characters','Персонажи и следующие шаги',d.characters,'Создайте персонажа в существующем конструкторе.',{tool:'development'})}</div><p class="game-muted">Обновлено: ${e(reportDate(d.as_of))}.</p>`;
 }
 async function load(){if(busy)return;busy=true;refresh.disabled=true;root!.setAttribute('aria-busy','true');const ticket=++sequence;announce('Обновляем личный обзор…');try{const result=await overviewRequest(transport,actor);if(ticket!==sequence)return;if(result.schema!=='cabinet-overview-v1')throw new Error('Обновите страницу для новой версии обзора.');data=result;render();announce('Личный обзор обновлён.');}catch(error){if(ticket!==sequence)return;const message=(error as Error).message;if(/Войдите/.test(message)){data=null;render();}announce(data?'Не удалось обновить обзор. Показаны ранее полученные данные.':message,true);}finally{if(ticket===sequence){busy=false;refresh.disabled=false;root!.setAttribute('aria-busy','false');}}}
 refresh.addEventListener('click',()=>void load());
 testAccountSupabase?.auth.onAuthStateChange(event=>{if(event==='SIGNED_OUT'){sequence++;busy=false;data=null;render();root.hidden=true;}});
 await load();
}
