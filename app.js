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
["Čo zahŕňa analýza pohybu pracovníkov?","Nástupy, odchody, presuny, povýšenia a návraty","Iba vek a pohlavie","Iba mzdy","Iba vzdelanie"],
["Ktorá personálna činnosť je zdrojom informácií o okolí organizácie?","Prieskum trhu práce","Analýza pracovných miest","Odmeňovanie","Hodnotenie pracovníkov"],
["Kto je autorom teórie administratívneho riadenia a piatich základných funkcií riadenia?","Fayol","Mayo","Gilbreth","Ford"],
["Čo kladie do popredia etapa medziľudských vzťahov?","Sociálne a psychologické faktory ovplyvňujúce výkon","Kultúra, kompetencie, učenie a pripravenosť na zmenu","Materiál prichádza za pracovníkmi, nie naopak","Presný výkon a štandardizácia práce"],
["Ktorý krok cyklu personálneho plánovania je medzi rozvojom stratégie a monitoringom?","Implementácia stratégie","Porovnanie s aktuálnym stavom","Analýza rozdielu","Analýza potreby personálu"],
["Ktorý krok cyklu nasleduje bezprostredne po analýze potreby personálu?","Porovnanie s aktuálnym stavom","Analýza rozdielu","Rozvoj stratégie","Monitoring a vyhodnotenie"],
["Ktorý údaj patrí k prognóze ZDROJOV pracovných síl?","Populačný vývoj v krajine","Zameranie činnosti organizácie","Vývoj techniky a technológií","Odchody pracovníkov"],
["Ktorý údaj je podkladom prognózy POTREBY pracovných síl?","Vývoj techniky a technológií","Súčasná profesijná a kvalifikačná štruktúra pracovníkov","Kvalifikačná orientácia ľudí a trendy vo vzdelávaní","Populačný vývoj v krajine"],
["Ktorá štruktúra pracovníkov zahŕňa kvalifikáciu a dobu zamestnania?","Ekonomická štruktúra","Sociálna štruktúra","Demografická štruktúra","Priestorová štruktúra"],
["Ktorá možnosť pokrytia práce zodpovedá časovo ohraničenému pracovnému vzťahu?","Dočasný pracovný pomer","Zrušenie miesta","Externý dodávateľ","Skrátený úväzok"],
["Čo sa rieši pri tvorbe pracovného inzerátu?","Obsah, formulácia, vzhľad a miesto uverejnenia","Iba mzda","Iba logo firmy","Iba termín nástupu"],
["Ktorá analýza pracuje s evidenčným počtom (fyzické osoby) a prepočítaným počtom?","Analýza stavu pracovníkov","Analýza pohybu pracovníkov","Analýza pracovného miesta","Analýza priestorovej štruktúry"],
["Ako sa nazýva možnosť pokrytia práce, pri ktorej sa úlohy rozložia medzi iných zamestnancov?","Rozdelenie práce","Dočasný pracovný pomer","Externý dodávateľ","Zrušenie miesta"],
["Ktorá metóda získavania pracovníkov využíva školy, fakulty a odborné programy?","Spolupráca so školami","Vývesky","Komerční sprostredkovatelia","Odporúčanie zamestnanca"],
["Ktorá metóda výberu poskytuje informácie o vzdelaní a pracovných skúsenostiach?","Skúmanie CV","Testy inteligencie, schopností a osobnosti","Assessment centrum","Vývesky"],
["Ktorý typ otázky preveruje reakciu na možnú budúcu (modelovú) situáciu?","Hypotetická","Behaviorálna","Priama","Nepriama"],
["Ktorý prístup prepája personálne riadenie so stratégiou a výsledkami organizácie?","Riadenie ľudských zdrojov","Fyziologická teória","Medziľudské vzťahy","Starostlivosť o zamestnancov"],
["Čo kladie do popredia rozvoj ľudských zdrojov?","Kultúra, kompetencie, učenie a pripravenosť na zmenu","Presný výkon a maximálna produktivita","Sociálne a psychologické faktory výkonu","Hromadná výroba"],
["Firma má 4 plné a 2 polovičné úväzky. Aký je prepočítaný počet pracovníkov?","5","6","4","8"],
["Čo musí HR posúdiť ešte pred výberom uchádzačov?","Či je nutné prácu pokryť novým zamestnancom","Aký temperament má uchádzač","Aké oblečenie uchádzač nosí","Aké má uchádzač rodinné pomery"],
["Ktorá informácia v inzeráte hovorí, ako má záujemca reagovať?","Požadované dokumenty a pokyny na prihlásenie","Mzda","Miesto výkonu","Možnosti vzdelávania"],
["Čo sa má pri výbere klásť na prvé miesto namiesto prvého dojmu?","Dôkazy súvisiace s požiadavkami pracovného miesta","Vzhľad uchádzača","Temperament bez súvisu s prácou","Rodinný stav"],
["Ktoré je riziko použitia AI pri výbere zamestnancov?","Automatické vyradenie podľa nevhodného kľúčového slova","Kontrola človekom","Transparentnosť","Férové hodnotenie"],
["Ktorá charakteristika patrí k Fordovým výrobným princípom?","Materiál prichádza za pracovníkmi, nie naopak","Podiely na zisku","Príprava vlastných pracovníkov na vedúce miesta","Snímka dňa"],
["Čo je podkladom na vytvorenie personálnej stratégie?","Rozdiel medzi potrebou a zdrojmi pracovných síl","Iba počet uchádzačov","Hawthornský experiment","Iba mzdový rozpočet"]
];
const open = [
["Vymenujte aspoň 4 možnosti pokrytia práce bez prijatia nového zamestnanca.","Zrušenie miesta, rozdelenie práce, nadčasy, skrátený úväzok, dočasný pracovný pomer, dohoda o vykonaní práce alebo pracovnej činnosti, externý dodávateľ."],
["Vymenujte 5 typov otázok na pracovnom pohovore a jednu vysvetlite.","Priama (konkrétna informácia), nepriama (otvorený priestor na odpoveď), hypotetická (možná budúca situácia), behaviorálna (skutočná minulá skúsenosť), stresová (nečakaná otázka)."],
["Uveďte riziká používania AI pri výbere zamestnancov.","Vyradenie podľa kľúčového slova, nevysvetliteľné skóre, predsudky v dátach, analýza emócií z tváre či hlasu. Dôležité sú pravidlá, kontrola človekom, transparentnosť a férové hodnotenie."],
["Popíšte cyklus personálneho plánovania (6 krokov).","1. Analýza potreby personálu, 2. porovnanie s aktuálnym stavom, 3. analýza rozdielu, 4. rozvoj stratégie, 5. implementácia stratégie, 6. monitoring a vyhodnotenie."],
["Čo má obsahovať pracovný inzerát? Uveďte aspoň 5 položiek.","Názov a opis práce, miesto výkonu, mzda, požadované vzdelanie, kvalifikácia, prax a schopnosti, pracovné podmienky a režim, možnosti vzdelávania, požadované dokumenty, pokyny na prihlásenie."],
["Vymenujte aspoň 5 metód získavania pracovníkov.","Priamy kontakt alebo ústna ponuka, odporúčanie zamestnanca, vývesky, spolupráca so školami, úrady práce, komerční sprostredkovatelia, inzercia, internet, kariérne stránky a profesijné siete."],
["Vymenujte metódy výberu zamestnancov a stručne ich charakterizujte.","Dotazník (základné údaje), skúmanie CV (vzdelanie, prax), testy (inteligencia, schopnosti, osobnosť), assessment centrum (simulácia činností), pohovor."],
["Vysvetlite rozdiel medzi prognózou potreby a prognózou zdrojov pracovných síl. Pri každej uveďte jeden konkrétny faktor, z ktorého organizácia pri jej tvorbe vychádza.","Prognóza potreby odhaduje, akých ľudí a koľko organizácia bude potrebovať (faktor napr. zameranie činnosti, vývoj technológií, odchody pracovníkov). Prognóza zdrojov odhaduje dostupnosť pracovníkov vo firme a na trhu práce (faktor napr. populačný vývoj, situácia na trhu práce, vývoj vzdelávania). Rozdiel je podkladom pre personálnu stratégiu."],
["Aký je rozdiel medzi štruktúrovaným a neštruktúrovaným pohovorom?","Neštruktúrovaný: nižšia výpovedná hodnota, subjektívnosť, vyššie riziko nevhodných otázok. Štruktúrovaný: spravidla spoľahlivejší a efektívnejší, objektívnejšie porovnanie a dokumentovanie hodnotenia."],
["Popíšte analýzu štruktúry pracovníkov (3 druhy).","Demografická (vek, pohlavie), ekonomická (povolanie, kvalifikácia, doba zamestnania, pracovný vzťah), sociálna (napr. vzdelanie a rodinný stav)."],
["Personálne plánovanie nezameriava iba na počet zamestnancov. Uveďte štyri ďalšie požiadavky, ktoré by malo plánovanie zohľadňovať.","Potrebné vedomosti a skúsenosti, vhodné osobnostné charakteristiky, motivácia, flexibilita, správne rozmiestnenie, primerané náklady."],
["Pri analýze stavu a pohybu pracovníkov uveďte štyri sledované oblasti.","Stav: evidenčný počet (fyzické osoby), prepočítaný počet (veľkosť úväzkov), štruktúra pracovníkov. Pohyb: nástupy, odchody, presuny, povýšenia a návraty."],
["Vymenujte štyri personálne činnosti a stručne ich charakterizujte.","Napr. analýza pracovných miest, personálne plánovanie, získavanie a výber pracovníkov, hodnotenie, rozmiestňovanie a ukončovanie pracovného pomeru, odmeňovanie, vzdelávanie, pracovné vzťahy, starostlivosť o pracovníkov, personálny informačný systém, prieskum trhu práce."],
["Uveďte štyri vstupy (faktory), z ktorých vychádza prognóza ZDROJOV pracovných síl.","Využívanie a možné úspory pracovnej sily, profesijná a kvalifikačná štruktúra, populačný vývoj, situácia na trhu práce, vývoj vzdelávania."],
["Uveďte štyri faktory, z ktorých vychádza prognóza POTREBY pracovných síl.","Zameranie činnosti organizácie, situácia a zmeny na trhu, vývoj technológií, demografická štruktúra a mobilita pracovníkov (najmä odchody)."],
["Vymenujte druhy analýz v personalistike.","Analýza priestorovej štruktúry pracovných miest, analýza stavu pracovníkov, analýza pohybu pracovníkov, analýza štruktúry pracovníkov, analýza pracovného miesta."],
["Vysvetlite rozdiel medzi hypotetickou a behaviorálnou otázkou na pohovore. Pri každej uveďte príklad.","Hypotetická sa pýta na možnú budúcu situáciu (napr. Čo by ste urobili, keby sa zákazník sťažoval?). Behaviorálna sa pýta na skutočnú minulú skúsenosť (napr. Opíšte situáciu, keď ste riešili konflikt v tíme)."]
];
const shuffle = a => [...a].sort(() => Math.random() - 0.5);
const pick = (a, n) => shuffle(a).slice(0, n);
const form = document.getElementById("quiz");
const btn = document.getElementById("submit");
const res = document.getElementById("result");
let cur = {mc: [], open: []};
function build() {
  form.innerHTML = ""; res.hidden = true; res.innerHTML = ""; btn.textContent = "Vyhodnotiť"; btn.dataset.done = "";
  cur.mc = pick(mc, 10).map(x => ({q: x[0], o: shuffle(x.slice(1)).map(t => ({t, ok: t === x[1]}))}));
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
