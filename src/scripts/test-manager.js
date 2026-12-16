// Test « Quel manager êtes-vous ? », commun à l'accueil et à /test-3d.
// 9 situations (profil) + 3 questions (une par D), puis départage en cas d'égalité entre profils. Aucun résultat à l'écran.
// Les réponses restent dans le navigateur ; /mon-analyse les relit quand on ouvre le lien du mail 1.
import { QUESTIONS, QUESTIONS_D, DEPARTAGE, PROFILS, SLUGS, CLE } from '../data/analyse.js';
const D = ['defendre', 'deleguer', 'deplaire'];
const el = (id) => document.getElementById(id);
const melange = (t) => { for (let k = t.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [t[k], t[j]] = [t[j], t[k]]; } return t; };
const N = QUESTIONS.length, T = N + QUESTIONS_D.length; // T : total posé à tout le monde, l'index T est le départage
let cur = 0;
const ans = [], ordre = [];
const enTete = () => { const n = [0, 1, 2].map((p) => ans.slice(0, N).filter((x) => x === p).length); const m = Math.max(...n); return [0, 1, 2].filter((p) => n[p] === m); };
const question = () => (cur < N ? QUESTIONS[cur] : cur < T ? QUESTIONS_D[cur - N] : DEPARTAGE);

function render() {
  const [q, opts] = question();
  if (!ordre[cur]) ordre[cur] = melange(cur === T ? enTete() : [0, 1, 2]);
  el('diag-num').textContent = cur === T ? 'Dernière étape' : `Question ${cur + 1} sur ${T}`;
  el('diag-bar').style.width = `${(Math.min(cur, T - 0.5) / T) * 100}%`;
  el('diag-question').textContent = q;
  el('diag-consigne').style.display = cur < T ? 'block' : 'none';
  el('diag-options').replaceChildren(...ordre[cur].map((p, pos) => {
    const b = document.createElement('button'), n = document.createElement('span'), t = document.createElement('span');
    b.type = 'button'; b.className = 'diag-opt'; b.dataset.k = String(p);
    n.className = 'opt-num'; n.textContent = String(pos + 1); t.className = 'opt-txt'; t.textContent = opts[p];
    b.append(n, t); b.onclick = () => { ans[cur] = p; marquer(); };
    return b;
  }));
  marquer();
  el('diag-back').style.display = cur > 0 ? 'inline-block' : 'none';
}
function marquer() {
  document.querySelectorAll('.diag-opt').forEach((b) => { const a = Number(b.dataset.k) === ans[cur]; b.classList.toggle('active', a); b.setAttribute('aria-pressed', String(a)); });
  el('diag-next').disabled = ans[cur] === undefined;
}
function fin(main) {
  try { localStorage.setItem(CLE, JSON.stringify({ r: ans.slice(0, N), d: ans.slice(N, T), main })); } catch { /* navigation privée : l'analyse générale du profil s'affichera */ }
  if (window.gtag) window.gtag('event', 'test_3d_resultat', { d_dominant: PROFILS[main], departage: cur === T ? 'oui' : 'non' });
  el('diag-link').href = `https://portail.m2p-coaching.fr/analyse-${D[main]}?utm_source=site&utm_medium=test-3d&utm_campaign=${SLUGS[main]}`;
  el('diag-bar').style.width = '100%';
  ['diag-options', 'diag-nav', 'diag-question', 'diag-consigne', 'diag-num'].forEach((id) => { el(id).style.display = 'none'; });
  el('diag-bar').parentElement.parentElement.style.display = 'none';
  el('diag-result').style.display = 'block';
  el('diag-rouvrir').onclick = () => el('diag-popup').showModal();
  el('diag-popup').showModal();
}
window.diagNext = () => {
  if (ans[cur] === undefined) return;
  const egaux = enTete();
  if (cur < T - 1 || (cur === T - 1 && egaux.length > 1)) { cur++; if (cur === T) { ans[cur] = undefined; ordre[cur] = null; } return render(); }
  fin(cur === T ? ans[cur] : egaux[0]);
};
window.diagBack = () => { if (cur > 0) { cur--; render(); } };
render();
