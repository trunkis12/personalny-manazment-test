const mc = [
{q:"Čo je cieľom personálneho manažmentu?",o:["Maximalizovať počet zamestnancov","Dosahovať ciele organizácie prostredníctvom ľudí","Znižovať mzdy za každú cenu","Nahradiť ľudí technológiami"],a:1},
{q:"Kto presadzoval hromadnú výrobu a 8-hodinový pracovný deň?",o:["Taylor","Gilbreth","Ford","Fayol"],a:2},
{q:"Čo bolo typické pre Baťu?",o:["Veľké centralizované jednotky","Podiely na zisku, bývanie, stravovanie a vzdelávanie","Iba meranie pohybov","Zrušenie vzdelávania"],a:1},
{q:"Aké je poradie Maslowovej pyramídy od najnižšej úrovne?",o:["Uznanie → istota → sebarealizácia → sociálne → fyziologické","Fyziologické → istota → sociálne → uznanie → sebarealizácia","Istota → fyziologické → uznanie → sociálne → sebarealizácia","Sebarealizácia → uznanie → sociálne → istota → fyziologické"],a:1},
{q:"Ktorý krok personálneho plánovania nasleduje po porovnaní s aktuálnym stavom?",o:["Implementácia stratégie","Monitoring","Analýza rozdielu","Analýza potreby personálu"],a:2},
{q:"Čo vyjadruje prepočítaný počet pracovníkov?",o:["Fyzické osoby","Veľkosť úväzkov","Iba nových zamestnancov","Počet odchodov"],a:1},
{q:"Ktorá metóda výberu simuluje pracovné alebo manažérske činnosti?",o:["Dotazník","Skúmanie CV","Assessment centrum","Vývesky"],a:2},
{q:"Ktorá otázka v pohovore sa pýta na skutočnú minulú skúsenosť?",o:["Hypotetická","Behaviorálna","Stresová","Priama"],a:1},
{q:"Aká je vývojová postupnosť personálneho riadenia?",o:["Výkon → starostlivosť → vzťahy → stratégia → rozvoj","Výkon → stratégia → vzťahy → starostlivosť → rozvoj","Vzťahy → výkon → starostlivosť → rozvoj → stratégia","Rozvoj → stratégia → vzťahy → starostlivosť → výkon"],a:0},
{q:"Aký je odporúčaný rozsah CV v podkladoch?",o:["1 – 2 strany","3 – 5 strán","Aspoň 6 strán","Jeden odsek"],a:0}
];
const open = [
{q:"Vymenujte aspoň 4 možnosti pokrytia práce bez prijatia nového zamestnanca.",m:"Zrušenie miesta, rozdelenie práce, nadčasy, skrátený úväzok, dočasný pracovný pomer, dohoda o vykonaní práce alebo pracovnej činnosti, externý dodávateľ."},
{q:"Vymenujte 5 typov otázok na pracovnom pohovore a jednu vysvetlite.",m:"Priama (konkrétna informácia), nepriama (otvorený priestor na odpoveď), hypotetická (možná budúca situácia), behaviorálna (skutočná minulá skúsenosť), stresová (nečakaná otázka)."},
{q:"Uveďte riziká používania AI pri výbere zamestnancov.",m:"Vyradenie podľa kľúčového slova, nevysvetliteľné skóre, predsudky v dátach, analýza emócií z tváre či hlasu. Dôležité sú pravidlá, kontrola človekom, transparentnosť a férové hodnotenie."},
{q:"Popíšte cyklus personálneho plánovania (6 krokov).",m:"1. Analýza potreby personálu, 2. porovnanie s aktuálnym stavom, 3. analýza rozdielu, 4. rozvoj stratégie, 5. implementácia stratégie, 6. monitoring a vyhodnotenie."},
{q:"Čo má obsahovať pracovný inzerát? Uveďte aspoň 5 položiek.",m:"Názov a opis práce, miesto výkonu, mzda, požadované vzdelanie, kvalifikácia, prax a schopnosti, pracovné podmienky a režim, možnosti vzdelávania, požadované dokumenty, pokyny na prihlásenie."}
];
const form = document.getElementById("quiz");
mc.forEach((x,i)=>{
  const d = document.createElement("div"); d.className="q"; d.id="mc"+i;
  d.innerHTML = `<h3>${i+1}. ${x.q} <small>(1 b)</small></h3>` + x.o.map((t,j)=>`<label><input type="radio" name="mc${i}" value="${j}"> ${t}</label>`).join("");
  form.appendChild(d);
});
open.forEach((x,i)=>{
  const d = document.createElement("div"); d.className="q"; d.id="op"+i;
  d.innerHTML = `<h3>${mc.length+i+1}. ${x.q} <small>(4 b)</small></h3><textarea id="ta${i}" placeholder="Tvoja odpoveď..."></textarea><div class="fb"></div>`;
  form.appendChild(d);
});
document.getElementById("submit").onclick = () => {
  let score = 0;
  mc.forEach((x,i)=>{
    const d = document.getElementById("mc"+i);
    const c = form.querySelector(`input[name=mc${i}]:checked`);
    const good = c && +c.value === x.a;
    if (good) score++;
    d.classList.add(good ? "ok" : "bad");
    if (!good) d.insertAdjacentHTML("beforeend", `<div class="model">Správne: ${x.o[x.a]}</div>`);
    d.querySelectorAll("input").forEach(e=>e.disabled=true);
  });
  open.forEach((x,i)=>{
    const fb = document.querySelector(`#op${i} .fb`);
    fb.innerHTML = `<div class="model"><b>Vzorová odpoveď:</b> ${x.m}<br>Tvoje body (0–4): <select class="pts"><option>0</option><option>1</option><option>2</option><option>3</option><option>4</option></select></div>`;
    document.getElementById("ta"+i).disabled = true;
  });
  const r = document.getElementById("result"); r.hidden = false;
  const calc = () => {
    const op = [...document.querySelectorAll(".pts")].reduce((s,e)=>s+ +e.value,0);
    const t = score + op;
    r.innerHTML = `<p class="score">Výsledok: ${t} / 30 (${Math.round(t/30*100)} %)</p><p>Výber: ${score} / 10 · Otvorené: ${op} / 20 (body si prideľ sám podľa vzorovej odpovede)</p>`;
  };
  document.querySelectorAll(".pts").forEach(e=>e.onchange=calc);
  calc();
  document.getElementById("submit").hidden = true;
  r.scrollIntoView();
};
