// Test « Quel manager êtes-vous ? », commun à l'accueil et à /test-3d.
// 12 situations + question 13 (hors score), puis départage en cas d'égalité. Aucun résultat à l'écran.
// Les réponses restent dans le navigateur ; /mon-analyse les relit quand on ouvre le lien du mail 1.
import { QUESTIONS, QUESTION_13, DEPARTAGE, PROFILS, SLUGS, CLE } from '../data/analyse.js';
const D = ['defendre', 'deleguer', 'deplaire'];
const el = (id) => document.getElementById(id);
const melange = (t) => { for (let k = t.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [t[k], t[j]] = [t[j], t[k]]; } return t; };
const N = QUESTIONS.length;
let cur = 0;
const ans = [], ordre = [];
const enTete = () => { const n = [0, 1, 2].map((p) => ans.slice(0, N).filter((x) => x === p).length); const m = Math.max(...n); return [0, 1, 2].filter((p) => n[p] === m); };
const question = () => (cur < N ? QUESTIONS[cur] : cur === N ? QUESTION_13 : DEPARTAGE);

function render() {
  const [q, opts] = question();
  if (!ordre[cur]) ordre[cur] = melange(cur > N ? enTete() : [0, 1, 2]);
  el('diag-num').textContent = cur > N ? 'Dernière étape' : `Question ${cur + 1} sur ${N + 1}`;
  el('diag-bar').style.width = `${(Math.min(cur, N + 0.5) / (N + 1)) * 100}%`;
  el('diag-question').textContent = q;
  el('diag-consigne').style.display = cur < N ? 'block' : 'none';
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
  try { localStorage.setItem(CLE, JSON.stringify({ r: ans.slice(0, N), d: ans[N], main })); } catch { /* navigation privée : l'analyse générale du profil s'affichera */ }
  // Déjà inscrit, venu du mail sur un autre appareil : pas de second formulaire.
  let retour = null;
  try { retour = sessionStorage.getItem('m2p-retour'); if (localStorage.getItem(CLE)) sessionStorage.removeItem('m2p-retour'); else retour = null; } catch { retour = null; }
  if (retour) { location.href = `/mon-analyse#profil=${SLUGS[main]}${retour === '1' ? '' : `&prenom=${encodeURIComponent(retour)}`}`; return; }
  if (window.gtag) window.gtag('event', 'test_3d_resultat', { d_dominant: PROFILS[main], departage: cur > N ? 'oui' : 'non' });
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
  if (cur < N || (cur === N && egaux.length > 1)) { cur++; if (cur > N) { ans[cur] = undefined; ordre[cur] = null; } return render(); }
  fin(cur > N ? ans[cur] : egaux[0]);
};
window.diagBack = () => { if (cur > 0) { cur--; render(); } };
render();
