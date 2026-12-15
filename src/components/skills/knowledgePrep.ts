import { knowledgeAreas, knowledgeCount, knowledgeDCs, knowledgeTasks, type KnowledgeTask } from '../../data/skillSeason.ts';

export interface KnowledgeTemplate {name:string; question:string; facts:string[]; task?:KnowledgeTask}
type Draft = {name:string; question:string; facts:string; skill:string; dc:number; task:KnowledgeTask};
const empty = ():Draft=>({name:'',question:'',facts:'',skill:'history',dc:15,task:'ordinary'});
const splitFacts = (text:string)=>text.split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
export function parseKnowledgeFile(text:string):Draft {
  const data=JSON.parse(text);
  if(data?.format!=='league-knowledge-1'||!knowledgeAreas.some(a=>a.id===data.skill)||
    !knowledgeTasks.some(a=>a.id===data.task)||
    !knowledgeDCs.some(a=>a.dc===data.dc)||typeof data.name!=='string'||!data.name.trim()||data.name.length>120||
    typeof data.question!=='string'||!data.question.trim()||data.question.length>300||
    /[\r\n]/.test(data.name+data.question)||typeof data.facts!=='string'||data.facts.length>8000||
    !splitFacts(data.facts).length) throw Error('Некорректная карточка');
  return {name:data.name,question:data.question,skill:data.skill,dc:data.dc,facts:data.facts,task:data.task};
}

export function initKnowledgePrep(root:HTMLElement) {
  const get=<T extends HTMLElement>(id:string)=>root.querySelector<T>('#prep-'+id)!;
  const form=get<HTMLFormElement>('form');
  const picker=get<HTMLSelectElement>('template');
  const name=get<HTMLInputElement>('name');
  const skill=get<HTMLSelectElement>('skill');
  const dc=get<HTMLSelectElement>('dc');
  const task=get<HTMLSelectElement>('task');
  const trained=get<HTMLInputElement>('trained');
  const question=get<HTMLInputElement>('question');
  const facts=get<HTMLTextAreaElement>('facts');
  const total=get<HTMLInputElement>('total');
  const file=get<HTMLInputElement>('file');
  const answer=get<HTMLTextAreaElement>('answer');
  const rows=get<HTMLTableSectionElement>('rows');
  const state=get('state');
  const feedback=get('feedback');
  const drafts:Draft[]=[];
  let version=0;
  function refresh(){
    version++;
    feedback.textContent='';
    get('copy').textContent='Скопировать ответ';
    const gate=task.value!=='ordinary';
    get('gate').hidden=!gate;
    get('access').textContent=knowledgeTasks.find(a=>a.id===task.value)!.help;
    const lines=splitFacts(facts.value);
    const target=Number(dc.value);
    for(const field of [name,question,facts]){
      field.setCustomValidity(field.value.trim()?'':'Заполните поле для сохранения карточки.');
    }
    const fragment=document.createDocumentFragment();
    for(const [index,text] of lines.entries()){
      const tr=document.createElement('tr');
      const th=document.createElement('th');
      th.scope='row';
      th.textContent=String(target+index*5);
      const td=document.createElement('td');
      td.textContent=text;
      tr.append(th,td);
      fragment.append(tr);
    }
    rows.replaceChildren(fragment);
    get('scale').hidden=!lines.length;
    const result=total.valueAsNumber;
    answer.value='';
    if(gate&&!trained.checked){
      state.textContent='Для этой заявки нужно владение навыком «'+skill.selectedOptions[0].text+'».';
    } else if(total.validity.badInput||total.value && !Number.isSafeInteger(result)){
      state.textContent='Укажите целое число с учётом всех поправок.';
    } else if (!total.value){
      state.textContent='Введите итог, чтобы получить ответ для игрока.';
    } else if(result<target){
      state.textContent='Новых фактов нет. Для повтора нужна новая улика или другой источник.';
    } else if(!lines.length){
      state.textContent='Подготовьте хотя бы один доступный факт.';
    } else {
      const count=knowledgeCount(result,target);
      const shown=lines.slice(0,count);
      answer.value=shown.join('\n');
      state.textContent='Открыто фактов — '+shown.length+' из '+lines.length+'.'+
        (count>lines.length?' Источник исчерпан.':'');
    }
    get('result').hidden=!answer.value;
  }
  function select(index:number){
    picker.selectedIndex=index;
    const draft=drafts[index];
    name.value=draft.name;
    skill.value=draft.skill;
    task.value=draft.task;
    trained.checked=false;
    dc.value=String(draft.dc);
    question.value=draft.question;
    facts.value=draft.facts;
    total.value='';
    refresh();
  }
  function add(draft:Draft){
    drafts.push(draft);
    picker.add(new Option(draft.name||'Своя карточка '+drafts.length,String(drafts.length-1)));
  }
  function reset(){
    version++;
    drafts.length=0;
    form.reset();
    picker.replaceChildren();
    rows.replaceChildren();
    get('result').hidden=get('scale').hidden=true;
    get('availability').textContent=state.textContent=feedback.textContent=answer.value='';
    root.querySelector<HTMLElement>('#prep-link')!.hidden=true;
  }
  function load(scenes:{id:string; knowledge?:KnowledgeTemplate; practice?:KnowledgeTemplate}[]){
    reset();
    for(const kind of ['knowledge','practice'] as const) for(const scene of scenes){
      const model=scene[kind];
      if(!model||!knowledgeAreas.some(a=>a.id===scene.id))continue;
      const {name,question,facts,task='ordinary'}=model;
      add(parseKnowledgeFile(JSON.stringify({format:'league-knowledge-1',skill:scene.id,name,question,dc:kind==='practice'?20:15,task,facts:facts.join('\n')})));
    }
    get('availability').textContent=drafts.length
      ? 'Доступно примеров — '+drafts.length+'. В бестиарии выбрана СЛ 15. Ситуации с пометкой «Проба» вымышлены и требуют владения.'
      : 'В этом наборе нет готовых примеров существ. Составьте свою карточку или откройте сохранённую.';
    add(empty());
    select(0);
    root.querySelector<HTMLElement>('#prep-link')!.hidden=false;
  }
  picker.addEventListener('change',()=>select(picker.selectedIndex));
  for(const el of [name,skill,dc,question,facts,total,task,trained]){
    el.addEventListener('input',()=>{
      const index=picker.selectedIndex;
      if(index<0)return;
      if(el===task||el===skill){trained.checked=false;total.value='';}
      drafts[index]={name:name.value,skill:skill.value,dc:Number(dc.value),question:question.value,facts:facts.value,task:task.value as KnowledgeTask};
      picker.options[index].textContent=name.value.trim()||'Своя карточка '+(index+1);
      refresh();
    });
  }
  get('new').addEventListener('click',()=>{
    add(empty());
    select(drafts.length-1);
    name.focus();
  });
  get('copy').addEventListener('click',async()=>{
    if(!answer.value)return;
    const current=version;
    try{
      await navigator.clipboard.writeText(answer.value);
      if(current===version){
        get('copy').textContent='Скопировано';
        feedback.textContent='Открытые сведения скопированы.';
      }
    } catch {
      if(current!==version)return;
      answer.focus();
      answer.select();
      feedback.textContent='Браузер не разрешил копирование. Скопируйте выделенный ответ вручную.';
    }
  });
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const draft=drafts[picker.selectedIndex];
    if(!draft)return;
    const blob=new Blob([JSON.stringify({format:'league-knowledge-1',...draft},null,2)],{type:'application/json'});
    const link=document.createElement('a');
    link.download='Изучение — '+draft.name.replace(/[\\/:*?"<>|]/g,'-').slice(0,70)+'.json';
    link.href=URL.createObjectURL(blob);
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),30000);
    feedback.textContent='Карточка со всеми фактами передана браузеру для сохранения.';
  });
  get('open').addEventListener('click',()=>file.click());
  file.addEventListener('change',async()=>{
    const selected=file.files?.[0];
    file.value='';
    if(!selected)return;
    const current=++version;
    try{
      if(selected.size>65536)throw Error();
      const draft=parseKnowledgeFile(await selected.text());
      if(current!==version)return;
      add(draft);
      select(drafts.length-1);
      feedback.textContent='Карточка добавлена. Предыдущая осталась в списке.';
      picker.focus();
    } catch {
      if(current===version)feedback.textContent='Не удалось открыть файл. Выберите JSON этой формы до 64 КБ. Текущая карточка сохранена в списке.';
    }
  });
  return {load,reset};
}
