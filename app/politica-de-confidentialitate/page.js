import Link from "next/link";

export const metadata = {
  description: "Află ce date sunt prelucrate când contactezi Summit și ce drepturi ai.",
};

const sections = [
  {
    title: "Cine sunt",
    content: (
      <>
        <p>Acest website, Summit, este administrat de Daniel Cheta, persoană fizică, care acționează ca operator pentru datele trimise prin formularul de contact.</p>
        <p className="mt-5">Pentru întrebări sau solicitări privind datele tale, mă poți contacta:</p>
        <ul className="mt-4 space-y-2">
          <li>E-mail: <a className="underline underline-offset-4" href="mailto:daniel.cheta@yahoo.com">daniel.cheta@yahoo.com</a></li>
          <li>Telefon: <a className="underline underline-offset-4" href="tel:+40761307143">0761 307 143</a></li>
        </ul>
      </>
    ),
  },
  {
    title: "Ce date prelucrez",
    content: (
      <>
        <p>În funcție de ce alegi să trimiți, formularul poate prelucra:</p>
        <ul className="mt-4 list-disc space-y-2 pl-5">
          <li>Numele și prenumele;</li>
          <li>Adresa de e-mail și, dacă îl completezi, numărul de telefon;</li>
          <li>Adresa website-ului existent, dacă este cazul;</li>
          <li>Tipul proiectului, bugetul estimativ și descrierea proiectului;</li>
          <li>Un document PDF atașat, de maximum 4 MB.</li>
        </ul>
        <p className="mt-5">Câmpurile marcate ca opționale nu trebuie completate. Te rog să nu incluzi în descriere sau în PDF date sensibile ori informații personale care nu sunt necesare pentru evaluarea proiectului.</p>
      </>
    ),
  },
  {
    title: "Scopul și temeiul prelucrării",
    content: (
      <>
        <p>Folosesc datele pentru a primi și analiza solicitarea, a înțelege cerințele proiectului și a reveni către tine pentru a discuta o posibilă colaborare.</p>
        <p className="mt-5">Temeiul este demersul tău la cerere înainte de încheierea unui contract, conform art. 6 alin. (1) lit. (b) GDPR. Pentru prevenirea abuzurilor și protejarea funcționării formularului pot fi prelucrate date tehnice strict necesare, în baza interesului legitim prevăzut de art. 6 alin. (1) lit. (f) GDPR.</p>
        <p className="mt-5">Nu folosesc informațiile primite pentru publicitate, newslettere sau profilare și nu iau decizii automate cu efect asupra ta.</p>
      </>
    ),
  },
  {
    title: "Cum sunt transmise și stocate datele",
    content: (
      <>
        <p>Formularul trimite solicitarea prin conexiune HTTPS către Resend, furnizorul folosit pentru expedierea e-mailurilor. Mesajul este adresat căsuței mele <a className="underline underline-offset-4" href="mailto:daniel.cheta@yahoo.com">daniel.cheta@yahoo.com</a>, furnizată de Yahoo.</p>
        <p className="mt-5">Website-ul este găzduit pe Vercel. Vercel poate prelucra date tehnice de acces și diagnosticare, precum adresa IP, informații despre browser, momentul și ruta solicitării, în funcție de funcționarea și setările serviciului.</p>
        <p className="mt-5">Nu folosesc o bază de date proprie pentru solicitările de contact. Mesajul și atașamentul pot exista în sistemele Resend și în căsuța Yahoo, conform perioadelor și politicilor acelor furnizori. Resend indică păstrarea e-mailurilor și a jurnalelor timp de 30 de zile cât timp contul este activ. În căsuța Yahoo, mesajele sunt păstrate conform regulilor serviciului; le șterg manual atunci când nu mai sunt necesare, inclusiv din folderul elementelor șterse.</p>
        <p className="mt-5">Resend indică stocarea datelor sale în Statele Unite și utilizarea clauzelor contractuale standard pentru transferurile aplicabile din Spațiul Economic European, precum și participarea la EU-U.S. Data Privacy Framework. Vercel poate prelucra date în Statele Unite și în alte locuri unde operează el sau furnizorii săi; mecanismele contractuale aplicabile sunt cele din acordul aferent contului și planului utilizat. Yahoo poate transfera date în afara Spațiului Economic European folosind mecanismele descrise în politica sa. Poți consulta <a className="underline underline-offset-4" href="https://resend.com/security/gdpr" target="_blank" rel="noreferrer">informațiile Resend despre GDPR</a>, <a className="underline underline-offset-4" href="https://vercel.com/legal/dpa" target="_blank" rel="noreferrer">DPA-ul și politica Vercel</a> și <a className="underline underline-offset-4" href="https://legal.yahoo.com/emea/en/yahoo/privacy/index.html" target="_blank" rel="noreferrer">politica Yahoo pentru EMEA</a>.</p>
      </>
    ),
  },
  {
    title: "Jurnale tehnice, cookies și instrumente de măsurare",
    content: (
      <>
        <p>Codul website-ului nu integrează în prezent Google Analytics, Meta Pixel, scripturi de publicitate sau servicii de analiză de la Vercel. Fonturile folosite de pagină sunt găzduite local. Codul aplicației nu folosește cookies proprii sau stocare în browser pentru urmărirea vizitatorilor. Codul de trimitere a e-mailurilor nu solicită activarea urmăririi deschiderilor sau clicurilor; orice setare de tracking la nivelul contului Resend este separată de cod și trebuie verificată în dashboard.</p>
        <p className="mt-5">Formularul de contact folosește Cloudflare Turnstile pentru protecția împotriva trimiterilor automate. Când verificarea este configurată, browserul încarcă scriptul și cadrul de verificare de la Cloudflare, care prelucrează semnale tehnice despre browser și conexiune pentru a detecta traficul automat. Serverul verifică rezultatul înainte să trimită e-mailul. Conținutul formularului și PDF-ul nu sunt incluse în cererea de verificare trimisă de aplicație către Cloudflare. Detalii: <a className="underline underline-offset-4" href="https://www.cloudflare.com/turnstile-privacy-policy/" target="_blank" rel="noreferrer">informațiile Cloudflare despre confidențialitatea Turnstile</a>.</p>
        <p className="mt-5">Furnizorul de găzduire poate prelucra date tehnice, inclusiv IP și informații de diagnosticare, pentru livrarea și securizarea website-ului. Perioada jurnalelor Vercel depinde de plan și de setările contului; configurația contului nu este expusă în codul website-ului. Nu trimit în mod intenționat conținutul formularului către jurnalele aplicației.</p>
        <p className="mt-5">Dacă vor fi adăugate pe viitor tehnologii care necesită consimțământ, această politică și interfața de consimțământ vor fi actualizate înainte de activarea lor.</p>
      </>
    ),
  },
  {
    title: "Cât timp păstrez datele",
    content: (
      <>
        <p>Pentru solicitările care nu duc la o colaborare, aplic o perioadă de păstrare de cel mult 12 luni de la ultima comunicare relevantă, apoi șterg mesajul și atașamentele din căsuța de e-mail, dacă nu există un motiv legal pentru păstrarea lor. Ștergerea din căsuță este făcută manual și nu este automatizată.</p>
        <p className="mt-5">Dacă se încheie o colaborare, anumite documente și informații pot fi păstrate atât timp cât este necesar pentru executarea contractului sau pentru respectarea obligațiilor legale. Perioadele tehnice de păstrare ale Vercel, Resend și Yahoo sunt stabilite de furnizorii respectivi și pot fi diferite de perioada aplicată de mine în căsuța de e-mail.</p>
      </>
    ),
  },
  {
    title: "Cui pot fi comunicate datele",
    content: (
      <>
        <p>Nu vând și nu închiriez date personale. Accesul este limitat la mine și, în măsura necesară funcționării serviciului, la furnizorii tehnici Vercel, Resend și Yahoo și la subcontractanții acestora. Datele pot fi comunicate și autorităților atunci când legea impune acest lucru.</p>
      </>
    ),
  },
  {
    title: "Drepturile tale",
    content: (
      <>
        <p>În condițiile și limitele prevăzute de GDPR, poți solicita:</p>
        <ul className="mt-4 list-disc space-y-2 pl-5">
          <li>Accesul la date și o copie a acestora;</li>
          <li>Rectificarea datelor inexacte;</li>
          <li>Ștergerea datelor sau restricționarea prelucrării;</li>
          <li>Opoziția față de prelucrarea bazată pe interes legitim;</li>
          <li>Portabilitatea datelor, atunci când sunt îndeplinite condițiile legale.</li>
        </ul>
        <p className="mt-5">Pentru exercitarea drepturilor, scrie-mi la <a className="underline underline-offset-4" href="mailto:daniel.cheta@yahoo.com">daniel.cheta@yahoo.com</a>. Voi răspunde în termenul prevăzut de lege. Ai, de asemenea, dreptul de a depune o plângere la <a className="underline underline-offset-4" href="https://www.dataprotection.ro/" target="_blank" rel="noreferrer">Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP)</a>, Bd. Gheorghe Magheru nr. 28–30, Sector 1, București, e-mail <a className="underline underline-offset-4" href="mailto:anspdcp@dataprotection.ro">anspdcp@dataprotection.ro</a>.</p>
      </>
    ),
  },
  {
    title: "Securitatea datelor și actualizări",
    content: (
      <>
        <p>Cheia de acces Resend este folosită pe server și nu este inclusă în codul trimis browserului. Formularul transmite datele către serviciul de e-mail prin HTTPS, iar atașamentele sunt acceptate doar ca PDF de maximum 4 MB. Nicio metodă de transmitere sau stocare nu poate garanta securitate absolută.</p>
        <p className="mt-5">Pot actualiza această politică atunci când se schimbă website-ul, furnizorii sau cerințele legale. Data ultimei actualizări este afișată mai sus.</p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <main className="privacy-main min-h-[100svh] bg-white px-[6.4vw] pb-16 pt-[15svh] text-black md:pb-20 md:pt-[17svh]">
        <article className="mx-auto max-w-[108rem]">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-[24%_1fr] md:gap-10">
            <p className="font-hybi text-xs font-semibold tracking-[0.08em] sm:text-sm md:text-base">[ DOCUMENT ]</p>
            <header>
              <h1 className="max-w-[68rem] font-hybi text-[clamp(2rem,4.2vw,4.4rem)] font-medium uppercase leading-[1.04] tracking-[-0.035em]">
                Politica de confidențialitate
              </h1>
              <p className="mt-5 font-hybi text-sm text-black/55 md:text-base">Ultima actualizare: 14 decembrie 2026</p>
            </header>
          </div>

          <div className="mt-12 border-t border-black/25 md:mt-16">
            {sections.map((section, index) => (
              <section key={section.title} className="grid grid-cols-1 gap-4 border-b border-black/20 py-7 md:grid-cols-[24%_1fr] md:gap-10 md:py-9">
                <h2 className="font-hybi text-lg font-semibold leading-snug md:text-xl">
                  <span className="mr-3 text-black/40">{String(index + 1).padStart(2, "0")}</span>
                  {section.title}
                </h2>
                <div className="max-w-[58rem] font-hybi text-base leading-[1.7] text-black/75 md:text-lg">
                  {section.content}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-8 flex justify-between gap-6 font-hybi text-sm md:text-base">
            <Link href="/contact" className="underline underline-offset-4 transition-opacity hover:opacity-55">Înapoi la Contact</Link>
            <Link href="/" className="underline underline-offset-4 transition-opacity hover:opacity-55">Summit.</Link>
          </div>
        </article>
      </main>
      <footer id="footer" className="border-t border-black/15 bg-white px-[6.4vw] py-6 font-hybi text-sm text-black/60 md:py-8">
        <div className="mx-auto flex max-w-[108rem] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Summit.</span>
          <Link href="/politica-de-confidentialitate" aria-current="page" className="underline underline-offset-4">Politica de confidențialitate</Link>
        </div>
      </footer>
    </>
  );
}
