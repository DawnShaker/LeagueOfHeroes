// Shared by the league rules, the planner and the server. A purpose includes its signals.
export const tricks = {
  come:['Ко мне','Подойти к знакомому хозяину.'],
  heel:['Рядом','Следовать за хозяином в его темпе.'],
  stay:['Место','Ждать у указанной точки до знакомого сигнала.'],
  stop:['Стой','Прекратить занятие и остановиться.'],
  fetch:['Принеси','Подобрать доступный знакомый предмет и отдать хозяину.'],
  seek:['Ищи','Искать по знакомому признаку и обозначить находку.'],
  trail:['След','Двигаться по указанному следу, пока питомец способен его различить.'],
  alert:['Голос','Подать условный сигнал при оговорённом событии.'],
  work:['Тяни','Перемещать посильный груз в подходящей упряжи.'],
  perform:['Покажи','Выполнить один согласованный сценический номер.']
} as const;

export const purposes = {
  mount:{name:'Ездовое',signals:['come','heel','stop'],effect:'Принимает всадника. Требования к верховой езде сохраняются.'},
  pack:{name:'Вьючное',signals:['heel','stay','work'],effect:'Привыкает к поклаже и упряжи в пределах своей грузоподъёмности.'},
  guard:{name:'Страж',signals:['stay','alert','come'],effect:'Следит за местом и предупреждает о замеченном. Нападать по команде не учится.'},
  scout:{name:'Разведчик',signals:['seek','trail','come'],effect:'Ищет по знакомому признаку и возвращается. Пользуется собственными чувствами.'},
  show:{name:'Артист',signals:['perform','fetch','stay'],effect:'Выполняет отрепетированную последовательность. Реакцию публики определяет сцена.'},
  rescuer:{name:'Спаситель',signals:['seek','alert','fetch'],effect:'Ищет знакомого пострадавшего, зовёт союзников и доставляет заранее подготовленное зелье. Если позволяет анатомия, по команде хозяина может дать его существу в пределах 5 футов.'},
  battle:{name:'Боевой питомец',signals:['come','heel','stop'],effect:'Выполняет боевые команды в рамках своего статблока.'}
} as const satisfies Record<string,{name:string;signals:readonly (keyof typeof tricks)[];effect:string}>;

export const petDays={tame:10,trick:5,purpose:20,rescuer:30,battle:50,retry:10};
export const signalsFor=(id:keyof typeof purposes)=>purposes[id].signals.map(key=>tricks[key][0]).join(', ');
// Prices are in copper. The command parser only accepts these CR values.
export const petRates:Readonly<Record<string,number>>={
  '0':5,'1/8':10,'1/4':20,'1/2':50,'1':100,'2':200,'3':300,'4':400,'5':500,'6':600,
};
export const petCRs=['0','1/8','1/4','1/2','1','2','3','4','5','6'] as const;
export type PetCounts=Record<string,number>;
export type PetRank=0|1|2;
export function petLimit(level:number,rank:PetRank){
  const pb=2+Math.floor((level-1)/4);
  return rank===2?pb:rank===1?Math.floor(pb/2):0;
}
export const petDC=(cr:string,purpose?:string)=>purpose==='rescuer'?15:10+(cr.includes('/')?1:Number(cr));
export function petDailyCost(counts:PetCounts){
  return Object.entries(counts).reduce((total,[cr,count])=>{
    if(!Object.hasOwn(petRates,cr)||!Number.isSafeInteger(count)||count<0)throw new Error('Проверьте ПО и количество питомцев.');
    return total+petRates[cr]*count;
  },0);
}
type Purpose=keyof typeof purposes;
export type PetRecord={id:string; key:string; cr:string; success:boolean; prior?:Purpose[]};
export type PetCourse={key:string;cr:string;label:string;previous:string|null;retry:boolean;prior?:Purpose[]};
type Params=Record<string,string|number|boolean>;

export function petPlan(p:Params,history:PetRecord[],level:number,rank:PetRank){
  const cr=String(p.cr);
  const key=p.goal==='trick'?'trick:'+p.trick:p.goal==='purpose'?'purpose:'+p.purpose:String(p.goal);
  const approved=history.filter(entry=>entry.success);
  const learned=approved.flatMap(entry=>[entry.key,...(entry.prior??[]).map(id=>'purpose:'+id)]);
  const roles=(Object.keys(purposes) as Purpose[]).filter(id=>learned.includes('purpose:'+id));
  const signals=(Object.keys(tricks) as (keyof typeof tricks)[]).filter(id=>
    learned.includes('trick:'+id)||roles.some(role=>purposes[role].signals.some(signal=>signal===id)));
  const prior=(Object.keys(purposes) as Purpose[]).filter(id=>p['prior_'+id]===true);
  const released=history.some(entry=>entry.key==='release');
  const hasPet=!released&&learned.length>0;
  const retry=history.find(entry=>entry.key===key)?.success===false;
  const blockers:string[]=[];
  const requirements:string[]=[];
  let label='Приручение';
  let duration:number=petDays.tame;
  if(hasPet){
    requirements.push('Приручение подтверждено. Назначения — '+(roles.map(id=>purposes[id].name).join(', ')||'нет в записи')+
      '. Известные сигналы — '+(signals.map(id=>tricks[id][0]).join(', ')||'нет в записи')+'.');
  }
  if(history.some(entry=>entry.cr!==cr))blockers.push('У этого питомца в истории другой ПО. Сверьте имя и показатель опасности.');
  if(released)blockers.push('Этот питомец больше не живёт у героя. Другому питомцу дайте отличимую кличку.');
  const transport=p.goal==='recognize'&&cr==='4'&&prior.length>0&&prior.every(id=>id==='mount'||id==='pack');
  const cap=petLimit(level,rank);
  const difficulty=cr.includes('/')?1/Number(cr.slice(2)):Number(cr);
  if(p.goal==='release'){
    label='Расстаться с питомцем';
    duration=0;
    if(!hasPet)blockers.push('У героя нет такого питомца. Сверьте кличку и вид.');
    requirements.push('Причина — '+p.proof+'. После одобрения питомец перестанет учитываться в следующих простоях. Передать его другому герою нельзя.');
  }else if(p.goal==='recognize'){
    label='Подтверждение прежнего приручения';
    duration=0;
    if(transport){
      label='Подтверждение транспортного слона';
      requirements.push('Проверьте покупку или выдачу слона из каталога. Без обычного допуска по ПО он может только перевозить всадника и груз.');
    }else if((difficulty>cap||!rank)&&(difficulty>0.5||prior.includes('battle'))){
      blockers.push((rank?'Предел героя — ПО '+cap+'.':'Нужно владение Уходом за животными.')+
        (cr==='4'?' Слону из магазина без допуска можно подтвердить только ездовое или вьючное назначение.':''));
    }
    requirements.push('Основание для нотариуса — '+p.proof+'. Проверьте документ и принадлежность питомца. Назначения к подтверждению — '+
      (prior.map(id=>purposes[id].name).join(', ')||'только приручение')+'. Новое обучение не выдаётся.');
  }else{
    if(!rank)blockers.push('В листе героя не подтверждено владение навыком «Уход за животными».');
    else {
      requirements.push('Уход за животными — '+(rank===2?'компетентность':'владение')+'. Можно обучать питомцев до ПО '+cap+' включительно.');
      if(difficulty>cap)blockers.push('Предел героя — ПО '+cap+'. Выберите существо с меньшим ПО.');
    }
    if(!p.safe)blockers.push('Сначала обеспечьте подходящие условия содержания и согласуйте существо с мастером.');
    if(p.goal==='tame'){
      if(!p.contact)blockers.push('Сначала установите первый контакт в сцене.');
      requirements.push('При успехе животное принимает заботу хозяина. Трюки и назначения осваиваются отдельно.');
    }else{
      if(!hasPet)blockers.push('Сначала нужно успешное приручение, одобренное нотариусом, или подтверждение прежнего приручения этого питомца.');
      if(p.goal==='trick'){
        const id=p.trick as keyof typeof tricks;
        label='Трюк «'+tricks[id][0]+'»';
        duration=petDays.trick;
        requirements.push(tricks[id][1]+' Отдельный трюк не даёт назначения.');
        if(!learned.includes(key)&&signals.includes(id)){
          blockers.push('Этот сигнал уже входит в освоенное назначение.');
        }
      }else{
        const id=p.purpose as keyof typeof purposes;
        label='Назначение «'+purposes[id].name+'»';
        duration=id==='battle'||id==='rescuer'?petDays[id]:petDays.purpose;
        requirements.push(purposes[id].effect+' Сигналы курса — '+signalsFor(id)+'.');
      }
      if(learned.includes(key))blockers.push('Эта программа уже освоена.');
    }
    if(retry)duration=Math.min(duration,petDays.retry);
    requirements.push('В конце одна проверка Мудрости (Уход за животными), СЛ '+petDC(cr,p.goal==='purpose'?String(p.purpose):undefined)+'. При неудаче после одобрения выберите тот же курс ещё раз. Срок повтора — '+Math.min(duration,petDays.retry)+' ДП.');
  }
  const legacy=learned.includes('legacy')&&!learned.includes('recognize');
  if((p.goal==='tame'||(p.goal==='recognize'&&!legacy))&&hasPet)blockers.push('Приручение уже подтверждено. Выберите трюк или назначение.');
  if(p.goal==='recognize'&&history.some(h=>h.key==='tame'))blockers.push('Для начатого приручения продолжите занятия после неудачи.');
  const course:PetCourse={key,cr,label,previous:history[0]?.id??null,retry};
  if(p.goal==='recognize')course.prior=prior;
  requirements.unshift(label+' · ПО '+cr+(retry?' · продолжение после неудачи':'')+'.');
  return {course,days:duration,requirements,blockers};
}
