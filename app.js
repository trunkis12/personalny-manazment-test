const mc = [
["Čo je cieľom personálneho manažmentu?","Dosahovať ciele organizácie prostredníctvom ľudí","Maximalizovať počet zamestnancov","Znižovať mzdy za každú cenu","Nahradiť ľudí technológiami"],
["Kto presadzoval hromadnú výrobu a 8-hodinový pracovný deň?","Ford","Taylor","Gilbreth","Fayol"],
["Čo bolo typické pre Baťu?","Podiely na zisku, bývanie, stravovanie a vzdelávanie","Veľké centralizované jednotky","Iba meranie pohybov","Zrušenie vzdelávania"],
["Aké je poradie Maslowovej pyramídy od najnižšej úrovne?","Fyziologické → istota → sociálne → uznanie → sebarealizácia","Uznanie → istota → sebarealizácia → sociálne → fyziologické","Istota → fyziologické → uznanie → sociálne → sebarealizácia","Sebarealizácia → uznanie → sociálne → istota → fyziologické"],
["Ktorý krok personálneho plánovania nasleduje po porovnaní s aktuálnym stavom?","Analýza rozdielu","Implementácia stratégie","Monitoring","Analýza potreby personálu"],
["Čo vyjadruje prepočítaný počet pracovníkov?","Veľkosť úväzkov","Fyzické osoby","Iba nových zamestnancov","Počet odchodov"],
["Ktorá metóda výberu simuluje pracovné alebo manažérske činnosti?","Assessment centrum","Dotazník","Skúmanie CV","Vývesky"],
["Ktorá otázka v pohovore sa pýta na skutočnú minulú skúsenosť?","Behaviorálna","Hypotetická","Stresová","Priama"],
["Aká je vývojová postupnosť personálneho riadenia?","Výkon → starostlivosť → vzťahy → stratégia → rozvoj","Výkon → stratégia → vzťahy → starostlivosť → rozvoj","Vzťahy → výkon → starostlivosť → rozvoj → stratégia","Rozvoj → stratégia → vzťahy → starostlivosť → výkon"],
["Aký je odporúčaný rozsah CV v podkladoch?","1 – 2 strany","3 – 5 strán","Aspoň 6 strán","Jeden odsek"],
["Čo skúmal Gilbreth?","Pohyby a úkony, načasovanie postupu, snímku dňa","Hromadnú výrobu","Hawthornský experiment","Administratívne riadenie"],
["Kto je spojený s Hawthornským experimentom?","Mayo","Ford","Taylor","Baťa"],
["Čo je výstupom analýzy pracovného miesta?","Opis práce a špecifikácia požiadaviek na pracovníka","Evidenčný počet","Inzerát","Personálna stratégia"],
["Čo vyjadruje evidenčný počet pracovníkov?","Fyzické osoby","Veľkosť úväzkov","Iba odchody","Iba nových zamestnancov"],
["Čo je stresová otázka v pohovore?","Nečakaná otázka","Otázka na minulú skúsenosť","Otázka na konkrétnu informáciu","Otázka na možnú budúcu situáciu"],
["Aký je štruktúrovaný pohovor oproti neštruktúrovanému?","Spravidla spoľahlivejší a efektívnejší","Subjektívnejší","S nižšou výpovednou hodnotou","Bez hodnotiacich kritérií"],
["Ktoré oblasti sú citlivé podľa podkladov k § 41?","Tehotenstvo, rodinné pomery, politická, odborová a náboženská príslušnosť","Vzdelanie a prax","Komunikačné schopnosti","Plnenie požiadaviek miesta"],
["Čo má zabezpečiť personálne plánovanie?","Správny počet ľudí so správnymi schopnosťami, na správnom mieste a v správnom čase","Iba nábor nových ľudí","Najnižšie mzdy","Zrušenie vzdelávania"],
["Čo je typické pre Taylora?","Presné pracovné postupy, meranie a štandardizácia práce","Podiely na zisku","Maslowova pyramída","Učiace sa organizácie"],
["Čo zahŕňa analýza pohybu pracovníkov?","Nástupy, odchody, presuny, povýšenia a návraty","Iba vek a pohlavie","Iba mzdy","Iba vzdelanie"]
];
const open = [
["Vymenujte aspoň 4 možnosti pokrytia práce bez prijatia nového zamestnanca.","Zrušenie miesta, rozdelenie práce, nadčasy, skrátený úväzok, dočasný pracovný pomer, dohoda o vykonaní práce alebo pracovnej činnosti, externý dodávateľ."],
["Vymenujte 5 typov otázok na pracovnom pohovore a jednu vysvetlite.","Priama (konkrétna informácia), nepriama (otvorený priestor na odpoveď), hypotetická (možná budúca situácia), behaviorálna (skutočná minulá skúsenosť), stresová (nečakaná otázka)."],
["Uveďte riziká používania AI pri výbere zamestnancov.","Vyradenie podľa kľúčového slova, nevysvetliteľné skóre, predsudky v dátach, analýza emócií z tváre či hlasu. Dôležité sú pravidlá, kontrola človekom, transparentnosť a férové hodnotenie."],
["Popíšte cyklus personálneho plánovania (6 krokov).","1. Analýza potreby personálu, 2. porovnanie s aktuálnym stavom, 3. analýza rozdielu, 4. rozvoj stratégie, 5. implementácia stratégie, 6. monitoring a vyhodnotenie."],
["Čo má obsahovať pracovný inzerát? Uveďte aspoň 5 položiek.","Názov a opis práce, miesto výkonu, mzda, požadované vzdelanie, kvalifikácia, prax a schopnosti, pracovné podmienky a režim, možnosti vzdelávania, požadované dokumenty, pokyny na prihlásenie."],
["Vymenujte aspoň 5 metód získavania pracovníkov.","Priamy kontakt alebo ústna ponuka, odporúčanie zamestnanca, vývesky, spolupráca so školami, úrady práce, komerční sprostredkovatelia, inzercia, internet, kariérne stránky a profesijné siete."],
["Vymenujte metódy výberu zamestnancov a stručne ich charakterizujte.","Dotazník (základné údaje), skúmanie CV (vzdelanie, prax), testy (inteligencia, schopnosti, osobnosť), assessment centrum (simulácia činností), pohovor."],
["Aký je rozdiel medzi prognózou potreby a prognózou zdrojov pracovných síl?","Prognóza potreby odhaduje, akých ľudí a koľko organizácia bude potrebovať. Prognóza zdrojov odhaduje dostupnosť pracovníkov vo firme a na trhu práce. Rozdiel je podkladom pre personálnu stratégiu."],
["Aký je rozdiel medzi štruktúrovaným a neštruktúrovaným pohovorom?","Neštruktúrovaný: nižšia výpovedná hodnota, subjektívnosť, vyššie riziko nevhodných otázok. Štruktúrovaný: spravidla spoľahlivejší a efektívnejší, objektívnejšie porovnanie a dokumentovanie hodnotenia."],
["Popíšte analýzu štruktúry pracovníkov (3 druhy).","Demografická (vek, pohlavie), ekonomická (povolanie, kvalifikácia, doba zamestnania, pracovný vzťah), sociálna (napr. vzdelanie a rodinný stav)."]
];
const pick = (a, n) => [...a].sort(() => Math.random() - 0.5).slice(0, n);
const form = document.getElementById("quiz");
const btn = document.getElementById("submit");
const res = document.getElementById("result");
let cur = {mc: [], open: []};
function build() {
  form.innerHTML = ""; res.hidden = true; res.innerHTML = ""; btn.textContent = "Vyhodnotiť"; btn.dataset.done = "";
  cur.mc = pick(mc, 10).map(x => ({q: x[0], o: pick(x.slice(1), 4).map(t => ({t, ok: t === x[1]}))}));
  cur.open = pick(open, 5).map(x => ({q: x[0], m: x[1]}));
  cur.mc.forEach((x, i) => {
    const d = document.createElement("div"); d.className = "q"; d.id = "mc" + i;
    d.innerHTML = `<h3>${i + 1}. ${x.q} <small>(1 b)</small></h3>` + x.o.map((t, j) => `<label><input type="radio" name="mc${i}" value="${j}"> ${t.t}</label>`).join("");
    form.appendChild(d);
  });
  cur.open.forEach((x, i) => {
    const d = document.createElement("div"); d.className = "q"; d.id = "op" + i;
    d.innerHTML = `<h3>${11 + i}. ${x.q} <small>(4 b)</small></h3><textarea id="ta${i}" placeholder="Tvoja odpoveď..."></textarea><div class="fb"></div>`;
    form.appendChild(d);
  });
  window.scrollTo(0, 0);
}
btn.onclick = () => {
  if (btn.dataset.done) { build(); return; }
  let score = 0;
  cur.mc.forEach((x, i) => {
    const d = document.getElementById("mc" + i);
    const c = form.querySelector(`input[name=mc${i}]:checked`);
    const good = c && x.o[+c.value].ok;
    if (good) score++;
    d.classList.add(good ? "ok" : "bad");
    if (!good) d.insertAdjacentHTML("beforeend", `<div class="model">Správne: ${x.o.find(t => t.ok).t}</div>`);
    d.querySelectorAll("input").forEach(e => e.disabled = true);
  });
  cur.open.forEach((x, i) => {
    document.querySelector(`#op${i} .fb`).innerHTML = `<div class="model"><b>Vzorová odpoveď:</b> ${x.m}<br>Tvoje body (0–4): <select class="pts"><option>0</option><option>1</option><option>2</option><option>3</option><option>4</option></select></div>`;
    document.getElementById("ta" + i).disabled = true;
  });
  res.hidden = false;
  const calc = () => {
    const op = [...document.querySelectorAll(".pts")].reduce((s, e) => s + +e.value, 0);
    const t = score + op;
    res.innerHTML = `<p class="score">Výsledok: ${t} / 30 (${Math.round(t / 30 * 100)} %)</p><p>Výber: ${score} / 10 · Otvorené: ${op} / 20 (body si prideľ sám podľa vzorovej odpovede)</p>`;
  };
  document.querySelectorAll(".pts").forEach(e => e.onchange = calc);
  calc();
  btn.textContent = "Nový pokus"; btn.dataset.done = "1";
  res.scrollIntoView();
};
build();
