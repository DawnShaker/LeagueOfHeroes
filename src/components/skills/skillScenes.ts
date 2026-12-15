import { isLocalAuthBypassEnabled, testAccountSupabase as client, accountModeStorageKey } from '../../utils/testAccount';
import { initKnowledgePrep, type KnowledgeTemplate } from './knowledgePrep';

interface Scene {
  id: string;
  title: string;
  decision: string;
  consequence: string;
  notes?: Record<string, string>;
  knowledge?: KnowledgeTemplate;
  practice?: KnowledgeTemplate;
}

export function initSkillScenes() {
  const root = document.querySelector<HTMLElement>('#skill-guide')!;
  const workspace = root.querySelector<HTMLElement>('#skill-workspace')!;
  const message = root.querySelector<HTMLElement>('#scene-message')!;
  const retry = root.querySelector<HTMLButtonElement>('#scene-retry')!;
  const login = root.querySelector<HTMLAnchorElement>('#scene-login')!;
  const prep = initKnowledgePrep(root);
  const training = new URL(location.href).searchParams.get('from') === 'test';
  if (training) login.href = '/test/cabinet/test-master/';
  let version = 0;

  function clear() {
    version++;
    workspace.hidden = true;
    prep.reset();
    root.querySelectorAll<HTMLElement>('.scene, [data-use-note]').forEach(el => {
      el.hidden = true;
      el.replaceChildren();
    });
    message.textContent = 'Проверяем доступ к разборам…';
    retry.hidden = login.hidden = true;
  }

  async function load() {
    clear();
    const request = version;
    try {
      let scenes: Scene[];
      if (isLocalAuthBypassEnabled && import.meta.env.DEV) {
        const { scenesFor } = await import('../../../supabase/functions/skill-scenes/scenes.ts');
        scenes = scenesFor('admin', training);
      } else {
        if (!client) {
          message.textContent = 'Для доступа к разборам необходимо подключение к Supabase.';
          return;
        }
        const { data: auth, error: authError } = await client.auth.getSession();
        if (request !== version) return;
        if (authError) throw authError;
        if (!auth.session) {
          message.textContent = 'Для просмотра разборов войдите через Discord.';
          login.hidden = false;
          return;
        }
        const { data, error } = await client.functions.invoke('skill-scenes', { body: { training } });
        if (request !== version) return;
        if (error?.context?.status === 403 || error?.context?.status === 401) {
          message.textContent = 'Разборы доступны мастерам. Проверьте аккаунт или откройте версию игрока.';
          login.hidden = false;
          return;
        }
        if (error || !Array.isArray(data?.scenes) || !data.scenes.length) throw new Error();
        scenes = data.scenes;
      }
      if (request !== version) return;
      for (const scene of scenes) {
        const panel = document.getElementById(scene.id)?.querySelector<HTMLElement>('.scene');
        if (!panel || ![scene.title, scene.decision, scene.consequence].every(t => typeof t === 'string')) throw new Error();
        const title = document.createElement('h2');
        title.textContent = 'Разбор · ' + scene.title;
        panel.append(title);
        for (const text of [scene.decision, scene.consequence]) {
          const p = document.createElement('p');
          p.textContent = text;
          panel.append(p);
        }
        for (const note of panel.closest('[data-card]')!.querySelectorAll<HTMLElement>('[data-use-note]')) {
          const text = scene.notes?.[note.dataset.useNote!];
          if (typeof text !== 'string' || !text) continue;
          note.textContent = 'Мастеру. ' + text;
          note.hidden = false;
        }
        panel.hidden = false;
      }
      message.textContent = (isLocalAuthBypassEnabled ? 'Локальный просмотр. ' : '') + 'Доступно разборов — ' + scenes.length;
      if (scenes.some(scene => !scene.notes)) {
        message.textContent += '. Подсказки к отдельным примерам пока недоступны.';
      }
      prep.load(scenes);
      workspace.hidden = false;
      root.dispatchEvent(new Event('skills-ready'));
    } catch {
      if (request !== version) return;
      clear();
      message.textContent = 'Не удалось загрузить разборы. Проверьте соединение и повторите попытку.';
      retry.hidden = false;
    }
  }
  retry.addEventListener('click', load);
  client?.auth.onAuthStateChange(event => {
    if (event === 'SIGNED_OUT' || event === 'SIGNED_IN' || event === 'USER_UPDATED') {
      clear();
      setTimeout(load, 0);
    }
  });
  window.addEventListener('pagehide', clear);
  window.addEventListener('pageshow', e => { if (e.persisted) void load(); });
  window.addEventListener('storage', e => {
    if (e.key === accountModeStorageKey && e.newValue === 'player') {
      clear();
      location.replace('/skills/');
    }
  });
  void load();
}
