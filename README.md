# Summit.

Portofoliul personal al lui **Daniel Cheta**, Product Designer. Summit prezintă proiecte digitale, studii de caz, servicii de design și dezvoltare web, împreună cu un formular pentru solicitări de colaborare.

[Vezi website-ul](https://summit-six-alpha.vercel.app/) · [GitHub](https://github.com/dnc0298) · [LinkedIn](https://www.linkedin.com/in/daniel-cheta-396773184/)

## Funcționalități

- Intro animat cu logo și progres de încărcare.
- Navigare cu tranziții între pagini și secțiuni.
- Proiecte selectate cu dezvăluire la scroll și carusel interactiv.
- Studii de caz cu descrieri și galerii de imagini.
- Secțiuni pentru servicii și prezentarea personală.
- Fundaluri WebGL încărcate în funcție de vizibilitate și interacțiune.
- Formular de contact cu Resend, verificare Cloudflare Turnstile și atașament PDF opțional.
- Layouturi responsive și adaptări pentru `prefers-reduced-motion`.

## Tehnologii

| Tehnologie | Utilizare |
| --- | --- |
| Next.js 16 · App Router | Pagini, layouturi, ruta API și optimizarea resurselor |
| React 19 · JavaScript | Componente și interacțiuni |
| Tailwind CSS 4 | Stiluri, responsive design și stări interactive |
| Motion | Animații și tranziții |
| OGL · WebGL | Fundaluri și efecte grafice |
| Lucide React | Iconițe |
| Resend | Trimiterea e-mailurilor de pe server |
| Cloudflare Turnstile | Verificare antirobot pentru formular |
| Vercel | Găzduire și deploy |

Componentele și utilitarele aplicației sunt scrise în **JavaScript (`.js`)**. Stilizarea folosește clase Tailwind; tema, keyframe-urile și regulile comune sunt în `app/globals.css`. Nu există fișiere CSS separate pentru componente sau componente `.tsx`.

## Pornire locală

Ai nevoie de Node.js și npm. Poți folosi Node.js 22, de la versiunea 22.13, sau Node.js 24, compatibile cu versiunile instalate de Next.js și ESLint.

După clonarea repository-ului, rulează din rădăcina proiectului:

```bash
npm ci
npm run dev
```

Deschide [localhost:3000](http://localhost:3000).

Poți explora paginile fără configurarea serviciilor externe. Formularul de contact rămâne blocat până când verificarea antirobot și serviciul de e-mail sunt configurate.

## Variabile de mediu

Creează un fișier `.env.local` în rădăcina proiectului:

```dotenv
RESEND_API_KEY=adauga_cheia_resend
NEXT_TURNSTILE_SITE_KEY=adauga_cheia_publica_turnstile
TURNSTILE_SECRET_KEY=adauga_cheia_secreta_turnstile
```

Valorile de mai sus sunt exemple și trebuie înlocuite cu cheile din conturile tale.

| Variabilă | Rol | Disponibilitate |
| --- | --- | --- |
| `RESEND_API_KEY` | Autorizează trimiterea e-mailurilor | Doar pe server |
| `NEXT_TURNSTILE_SITE_KEY` | Identifică widgetul Turnstile | Publică; transmisă explicit de pagina Contact către widget |
| `TURNSTILE_SECRET_KEY` | Validează rezultatul Turnstile | Doar pe server |

`NEXT_PUBLIC_TURNSTILE_SITE_KEY` este acceptată ca alternativă pentru cheia publică. Dacă sunt definite ambele nume, `NEXT_TURNSTILE_SITE_KEY` are prioritate.

Fișierele `.env*` sunt ignorate prin `.gitignore`. Nu include chei reale în cod, documentație sau commituri.

### Cloudflare Turnstile

1. Creează un widget în [Cloudflare Turnstile](https://dash.cloudflare.com/), de tip **Managed**.
2. Permite hostname-ul `summit-six-alpha.vercel.app` și domeniul propriu, dacă este folosit. Include și hostname-urile de preview pe care vrei să testezi formularul.
3. Configurează cheia publică și cheia secretă în variabilele de mediu.
4. Repornește serverul local sau reconstruiește aplicația după modificarea variabilelor.

Serverul verifică rezultatul, acțiunea `contact` și corespondența hostname-ului cu adresa cererii. Widgetul se resetează după o încercare de trimitere.

Pentru dezvoltare, folosește [cheile de test documentate de Cloudflare](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) într-un mediu separat. Nu folosi chei de test în producție.

### Formularul de contact

```text
Formular → verificare Turnstile pe server → validarea datelor și a PDF-ului → Resend
```

- Numele, adresa de e-mail și descrierea sunt obligatorii.
- Telefonul, website-ul existent, bugetul și brief-ul sunt opționale.
- Atașamentul acceptat este un PDF de maximum 4 MB, supus și limitelor platformei de găzduire.
- Validarea atașamentului verifică dimensiunea, extensia, tipul declarat și semnătura PDF; nu reprezintă o scanare antivirus.
- Formularul include un câmp ascuns anti-spam și verificarea originii cererii.
- Expeditorul și destinatarul sunt configurate în `app/api/contact/route.js`.

Fără configurarea necesară sau fără o verificare Turnstile validă, ruta API nu trimite e-mailul.

## Comenzi

| Comandă | Descriere |
| --- | --- |
| `npm run dev` | Pornește serverul de dezvoltare |
| `npm run lint` | Verifică sursele cu ESLint |
| `npm run build` | Generează build-ul de producție |
| `npm start` | Pornește build-ul de producție |

Pentru verificarea unui build local:

```bash
npm run lint
npm run build
npm start
```

## Structura proiectului

```text
app/
├── api/contact/route.js                # Validare și trimitere e-mail
├── contact/page.js                    # Pagina Contact
├── politica-de-confidentialitate/     # Informarea despre date personale
├── proiecte/page.js                   # Studii de caz
├── fonts/                             # Fonturi locale
├── globals.css                        # Tailwind și reguli comune
├── icon.svg                           # Iconița browserului
├── layout.js                          # Layout, metadate și fonturi
└── page.js                            # Pagina principală

components/
├── projects/                          # Carusel, dezvăluire și studii de caz
├── ui/                                # Componente vizuale și motoare WebGL
├── ContactForm.js                     # Interfața formularului
├── Turnstile.js                       # Widgetul antirobot
├── Header.js                          # Navigare
├── Footer.js                          # Footer și legături
├── InitialLoader.js                   # Intro cu logo
└── PageTransition.js                  # Tranziții de navigare

lib/
├── projects.js                        # Datele proiectelor
├── section-transition.js              # Navigare către secțiuni
├── turnstile.js                        # Validare Turnstile pe server
└── utils.js                           # Utilitare comune

public/                                # Imagini și resurse statice
```

## Actualizarea conținutului

- **Proiecte:** editează lista din `lib/projects.js` și adaugă imaginile în `public/projects/`. Păstrează ID-uri unice, texte alternative și dimensiunile imaginilor.
- **Servicii:** editează `components/Services.js`.
- **Prezentare personală:** editează `components/AboutMe.js`.
- **Navigare și legături sociale:** editează `components/Header.js` și `components/Footer.js`.
- **Titlul browserului și descrierea:** editează metadatele din `app/layout.js` și din paginile relevante.
- **Fonturi:** configurează fișierele locale prin `next/font/local` în `app/layout.js`.

## Deploy pe Vercel

1. Importă repository-ul în Vercel și folosește presetul **Next.js**.
2. În **Settings → Environment Variables**, adaugă cele trei variabile documentate mai sus pentru mediile folosite.
3. Verifică dacă domeniul public este permis în widgetul Cloudflare Turnstile.
4. Publică un build nou. După schimbarea cheii publice, este necesar un rebuild/redeploy, deoarece pagina Contact este prerandată.
5. Verifică navigarea, formularul și primirea e-mailului pe domeniul public.

Nu publica folderul `.next` manual și nu încărca `.env.local` în repository. Vercel construiește aplicația din surse.

## Animații și performanță

Efectele decorative sunt separate de conținut. Motoarele WebGL se încarcă în funcție de vizibilitate și interacțiune, iar suprafețele care nu sunt active sunt eliberate. Pe dispozitivele tactile, efectele folosesc o rezoluție și o frecvență de randare mai mici. Dacă WebGL nu este disponibil, rămâne un fundal de rezervă.

Fotografiile din pagini folosesc `next/image`, iar fonturile sunt găzduite local. Preferința `prefers-reduced-motion` este respectată de efectele adaptate pentru mișcare redusă.

Scorurile Lighthouse și PageSpeed variază cu dispozitivul, conexiunea, versiunea publicată și condițiile de testare. Validează modificările pe build-ul de producție și pe dispozitive reale.

## Autor

**Daniel Cheta · Summit.**

[GitHub](https://github.com/dnc0298) · [LinkedIn](https://www.linkedin.com/in/daniel-cheta-396773184/)
