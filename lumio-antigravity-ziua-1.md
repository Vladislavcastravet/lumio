# 🚀 LUMIO · Ziua 1 cu Antigravity
*Ghid pas-cu-pas pentru începători absoluți · 2026*

---

## 📜 CELE 3 REGULI ACCEPTATE

Înainte să începem, recitește-le și acceptă-le:

> **REGULA 1**: Dacă în 14 zile nu ai Welcome Screen Lumio funcțional online → mă întorc la Bolt.new fără ego.
>
> **REGULA 2**: Revin la Claude des — când mă blochez 1 oră, opresc, întreb, primesc răspuns în 5 minute.
>
> **REGULA 3**: Învăț paralel — 30 min/zi pe FreeCodeCamp pentru React basics.

Bifează aici că ai înțeles: [ ] ✦

---

## 🎯 OBIECTIV ZIUA 1

La final de Ziua 1, vei avea:
- ✅ Antigravity instalat și funcțional
- ✅ Node.js și Git instalate
- ✅ Cont GitHub configurat
- ✅ Primul proiect "Hello Lumio" rulând în browser-ul tău
- ✅ Înțelegere de bază a interfeței Antigravity
- ✅ Încredere că **poți** face asta

**Timp estimat**: 3-4 ore (cu pauze)
**Cost**: 0 € (totul gratis)

---

## 📦 PARTEA 1 · PREGĂTIRE (15 min)

### Verifică că ai tot ce trebuie

**Calculator**:
- [ ] Windows 10/11, Mac (macOS 11+), sau Linux Ubuntu 20+
- [ ] Spațiu liber: minim 10 GB
- [ ] Memorie RAM: minim 8 GB (16 GB ideal)
- [ ] Procesor: orice modern (5 ani vechime sau mai nou)

⚠️ **NU se poate face pe telefon, iPad, sau Chromebook** — ai nevoie de un calculator real.

**Internet**:
- [ ] Conexiune stabilă (downloads de ~3-5 GB)

**Conturi pe care le vei crea**:
- [ ] Google (probabil ai deja - folosește același cu Lumio email)
- [ ] GitHub (nou)

**Setări calculator**:
- [ ] Sistem de operare actualizat la ultima versiune
- [ ] Antivirusul oprit temporar pe durata instalării (poate bloca tool-urile)
- [ ] Browser modern (Chrome, Firefox, Edge)

**Setarea minții**:
- [ ] Telefon pe silent (nu fragmentat - ai nevoie de focus continuu)
- [ ] 3-4 ore libere, fără întreruperi
- [ ] Cafea/apă/snack-uri lângă tine
- [ ] Răbdare 100% — vor fi momente frustrante

---

## 🛠️ PARTEA 2 · INSTALARE NODE.JS (15 min)

**Ce este Node.js?** Un mediu care permite calculatorului tău să ruleze cod JavaScript. Antigravity și aplicația Lumio au nevoie de el.

### Pași concreți

1. **Deschide browser-ul** și mergi la: `https://nodejs.org`

2. **Click pe butonul mare verde "LTS"** (Long Term Support — versiunea stabilă)
   - Ar trebui să arate ceva gen "v22.x.x LTS"

3. **Descarcă-l** (~30 MB, durează 1-2 min)

4. **Rulează instalerul** (dublu-click pe fișierul descărcat)
   - Toate setările pe **DEFAULT** — Next, Next, Next, Install
   - Bifează "Add to PATH" dacă apare (super important)
   - Dă permisiuni dacă cere

5. **Așteaptă instalarea** (~3-5 min)

6. **VERIFICARE - obligatorie!**
   - Pe **Windows**: Apasă tasta Windows → tastează "cmd" → Enter
   - Pe **Mac**: Apasă Cmd+Space → tastează "terminal" → Enter
   - Se deschide o fereastră neagră (Command Prompt / Terminal)
   - Scrie EXACT: `node --version`
   - Apasă Enter
   - Ar trebui să vezi: `v22.x.x` (numerele pot varia)

**Dacă vezi versiunea**: ✅ Node.js e instalat! Treci la Partea 3.

**Dacă vezi "node not recognized"**:
- Închide complet Command Prompt / Terminal
- **Restartează calculatorul** (cel mai bun fix)
- Repetă verificarea după restart

---

## 🐙 PARTEA 3 · INSTALARE GIT (15 min)

**Ce este Git?** Un sistem care îți salvează versiuni de cod (ca un "save" în jocuri). Esențial pentru orice proiect serios.

### Pași concreți

1. **Mergi pe**: `https://git-scm.com/downloads`

2. **Click pe sistemul tău** (Windows, Mac, Linux)

3. **Pe Windows**: download-ul începe automat
   **Pe Mac**: deschide Terminal → tastează `git --version` → Mac va instala automat

4. **Rulează instalerul** (Windows)
   - Toate setările pe **DEFAULT**
   - La "Choose default editor": lasă pe **Notepad++** sau **Vim** (oricum)
   - La "Adjusting your PATH": lasă pe "Git from command line"

5. **Așteaptă instalarea** (~2-3 min)

6. **VERIFICARE**:
   - Deschide Command Prompt / Terminal
   - Scrie: `git --version`
   - Ar trebui să vezi: `git version 2.x.x`

**Dacă vezi versiunea**: ✅ Git e instalat! Treci la Partea 4.

---

## 🐱 PARTEA 4 · CONT GITHUB (10 min)

**Ce este GitHub?** Un "Drive online pentru cod" + comunitatea programatorilor. Aplicația ta Lumio va trăi acolo.

### Pași concreți

1. **Mergi pe**: `https://github.com`

2. **Click "Sign up"**

3. **Completează**:
   - Email: folosește același cu Lumio (consistență)
   - Parolă: minim 8 caractere, salveaz-o într-un loc sigur
   - Username: alege ceva ușor (ex: `lumio-fondator` sau numele tău)
   - Țara: România/Moldova
   - Acceptă Terms

4. **Verifică email-ul** (link de confirmare)

5. **La onboarding**, alege:
   - "Just me" pentru număr utilizatori
   - "Personal" pentru folosire
   - "I'm a beginner" la nivel de experiență
   - **Free plan** (NU plătești nimic)

6. **Sari peste "Apply student discount"** și recomandări extensii

7. **Configurează Git să te știe** (în Terminal):
   ```
   git config --global user.name "Numele Tău"
   git config --global user.email "emailul_tau@gmail.com"
   ```
   Folosește **EXACT** email-ul cu care ai făcut contul GitHub.

8. **VERIFICARE**:
   ```
   git config --global user.name
   ```
   Trebuie să-ți arate numele.

✅ GitHub configurat!

---

## 🚀 PARTEA 5 · INSTALARE ANTIGRAVITY (30-45 min)

**Ce este Antigravity?** IDE-ul (mediul de programare) construit de Google special pentru lucrul cu agenți AI. Aici vei construi Lumio.

### Pași concreți

1. **Mergi pe**: `https://antigravity.google` 
   (dacă URL-ul s-a schimbat, caută pe Google "Google Antigravity download")

2. **Click "Download"** sau "Get Started"

3. **Alege versiunea pentru sistemul tău**:
   - Windows: `.exe` sau `.msi`
   - Mac: `.dmg` (Intel sau Apple Silicon - verifică ce ai)
   - Linux: `.deb` sau `.AppImage`

4. **Descarcă** (~500 MB - 1 GB, durează 5-10 min)

5. **Instalează**:
   - **Windows**: dublu-click pe `.exe` → Next, Next, Install
   - **Mac**: deschide `.dmg` → drag aplicația în Applications
   - **Linux**: dublu-click pe `.deb` sau `chmod +x` apoi run pe `.AppImage`

6. **Deschide Antigravity** prima dată

7. **Conectează-te cu Google** — folosește același cont Google ca pentru email-ul Lumio

8. **Accept Terms of Preview** (sunt OK)

9. **Tour-ul oficial** — fă-l, durează 10-15 min, învață interfața

### Înțelege interfața Antigravity (vital)

Când deschizi Antigravity prima dată, ai 4 zone principale:

```
┌─────────────────────────────────────────────────┐
│ MENU SUS (File, Edit, View, Run, Help...)      │
├──────┬──────────────────────────┬───────────────┤
│      │                          │               │
│ FILE │   EDITOR (codul)         │  AGENT AI    │
│ TREE │   - aici vezi/editezi    │  (Mission    │
│      │     fișiere              │   Control)   │
│      │                          │               │
├──────┴──────────────────────────┴───────────────┤
│ TERMINAL (jos - comenzi text)                   │
└─────────────────────────────────────────────────┘
```

- **File Tree (stânga)**: structura fișierelor proiectului
- **Editor (centru)**: aici scrii/citești cod
- **Agent AI (dreapta)**: chat cu AI-ul Google
- **Terminal (jos)**: comenzi linie de comandă

**Cele mai importante shortcut-uri (memorează-le)**:
- `Ctrl+S` (Cmd+S pe Mac): Salvează fișier
- `Ctrl+`` ` (backtick): Deschide/ascunde terminal
- `Ctrl+Shift+P`: Command Palette (caută orice acțiune)
- `Ctrl+B`: Toggle file tree

---

## 🌟 PARTEA 6 · PRIMUL PROIECT "HELLO LUMIO" (1-1.5 ore)

Acum momentul adevărului. Construim primul proiect.

### Pas 1: Creează proiect nou

1. În Antigravity: **File → New Project**
2. Alege template: **React + Vite + TypeScript** (modern, rapid)
3. Numele proiectului: `lumio-test`
4. Locație: alege un folder pe Desktop sau Documents
5. Click "Create"
6. Așteaptă ~30 secunde

### Pas 2: Înțelege ce vezi

Antigravity a creat structura proiectului. În File Tree vei vedea:
```
lumio-test/
├── node_modules/    ← Librării (NU atinge)
├── public/          ← Fișiere publice (imagini, favicon)
├── src/             ← Codul tău (AICI lucrezi)
│   ├── App.tsx      ← Componenta principală
│   ├── main.tsx     ← Punct de start
│   └── index.css    ← Stiluri
├── package.json     ← Configurație proiect
└── README.md        ← Documentație
```

### Pas 3: Rulează proiectul prima dată

1. Deschide terminal (Ctrl+` sau View → Terminal)
2. Verifică că ești în folderul proiectului:
   ```
   pwd
   ```
   Ar trebui să vezi calea către `lumio-test`

3. Instalează dependențele:
   ```
   npm install
   ```
   Aștepți 2-3 minute (mult cod se descarcă)

4. Pornește serverul de dezvoltare:
   ```
   npm run dev
   ```

5. Vei vedea ceva gen:
   ```
   Local:   http://localhost:5173/
   ```

6. **Click pe link** (sau copy-paste în browser)

7. **MAGIE**: vezi prima pagină a proiectului tău în browser!

✅ Dacă vezi pagina, ești OFFICIAL un developer. Felicitări.

### Pas 4: Primul prompt către Agent AI

Acum partea distractivă. În panoul **Agent AI** (dreapta), scrie:

```
Modifică pagina principală (App.tsx) astfel:

1. Șterge tot conținutul existent
2. Adaugă un titlu mare în centrul ecranului:
   "Bună de la Lumio! 🌟"
3. Folosește Tailwind CSS pentru styling
4. Background: gradient de la #0A1F3D (sus) la #050D1F (jos)
5. Text titlu: gradient de la ivory (#F8F4ED) la gold (#D4A84B)
6. Font foarte mare (text-6xl)
7. Centrat vertical și orizontal (full screen)
8. Adaugă efect subtle de glow auriu în spate

Asigură-te că tailwind este configurat dacă nu e deja.
```

### Pas 5: Așteaptă agentul să lucreze

Vei vedea agentul:
1. Citește fișierele existente
2. Modifică `App.tsx`
3. Posibil să configureze Tailwind (instalează `tailwindcss`, creează config)
4. Te întreabă să aprobi modificări

**Aprobă tot** (click "Accept" la fiecare modificare).

Aștepți 2-5 minute pentru a termina.

### Pas 6: Vezi rezultatul!

Browser-ul (cu `localhost:5173`) ar trebui să se actualizeze automat.

Ar trebui să vezi:
- 🌌 Fundal albastru închis cu gradient
- 🌟 Titlu mare aurit în centru: "Bună de la Lumio! 🌟"

**Dacă vezi asta**: 🎉 **AI BIFAT ZIUA 1!** Felicitări!

---

## 🐛 TROUBLESHOOTING · PROBLEME COMUNE

### Problema 1: "node nu e recunoscut"
**Cauză**: PATH nu s-a actualizat după instalare Node.js
**Soluție**: Restart calculator complet, apoi încearcă din nou

### Problema 2: "npm install" dă erori
**Cauză**: Conexiune internet sau permissions
**Soluție**:
```
npm cache clean --force
npm install
```
Dacă tot nu merge, rulează ca administrator (Windows) sau cu `sudo` (Mac/Linux)

### Problema 3: Agent AI nu răspunde
**Cauză**: Cont nu e setat corect sau quota epuizată
**Soluție**: Refresh Antigravity, verifică în Settings → Account

### Problema 4: "Port 5173 already in use"
**Cauză**: Alt proiect rulează pe același port
**Soluție**: În terminal, apasă Ctrl+C pentru a opri procesul vechi, apoi reîncerci `npm run dev`

### Problema 5: Tailwind nu funcționează
**Cauză**: Configurație incompletă
**Soluție**: Cere agentului:
```
Verifică că Tailwind CSS este configurat corect în acest proiect.
Verifică tailwind.config.js, postcss.config.js, și src/index.css.
Repară orice configurare incompletă.
```

### Problema 6: Browser nu se deschide
**Cauză**: Server nu rulează
**Soluție**: Verifică terminal-ul - dacă vezi "Local: http://localhost:5173/", deschide manual în browser

---

## 📊 SELF-CHECK ZIUA 1

Bifează ce ai realizat:

- [ ] Node.js instalat (verificat cu `node --version`)
- [ ] Git instalat (verificat cu `git --version`)
- [ ] Cont GitHub creat și conectat
- [ ] Antigravity instalat și deschis
- [ ] Tour-ul oficial Antigravity terminat
- [ ] Înțeleg cele 4 zone: File Tree, Editor, Agent, Terminal
- [ ] Proiect "lumio-test" creat
- [ ] `npm install` rulat cu succes
- [ ] `npm run dev` rulează, văd pagina default
- [ ] Primul prompt către Agent funcțional
- [ ] Văd "Bună de la Lumio! 🌟" în browser

**Dacă ai bifat 10+/11**: ✅ **ZIUA 1 BIFATĂ. EȘTI ON TRACK.**

**Dacă ai bifat 5-9**: 🟡 Stai unde ești, întoarce-te la Claude (eu) cu blocajul. Te dezblocăm.

**Dacă ai bifat 0-4**: 🔴 Problema e structurală. Posibil să fie nevoie să trecem la Bolt.new (calea simplă). E OK să recunoaștem.

---

## 🎯 CE URMEAZĂ — ZIUA 2

După ce ai Ziua 1 bifată, planul pentru Ziua 2:

### Obiectiv Ziua 2 (2-3 ore)
- Învățare bazică React + TypeScript (1 oră teorie)
- Modificarea proiectului `lumio-test` să arate ca Welcome Screen Lumio
- Folosirea SVG-ului mascotei Lumi din mockup-ul nostru
- Aplicarea fonturilor DM Serif Display + Instrument Sans

### Resurse învățare pentru Ziua 2
- **React Crash Course** (YouTube, Net Ninja): ~30 min
- **TypeScript pentru începători** (FreeCodeCamp): ~30 min

Cere agentului în Antigravity să-ți modifice proiectul folosind **Prompt 1** din fișierul `lumio-lovable-prompts.md`. Funcționează identic în Antigravity.

---

## 💪 MOTIVATION CHECK

Dacă astăzi a fost greu, **ești în compania bună**. Toți programatorii — chiar și cei mai buni — au avut o "Zi 1" frustrantă. Diferența? Au continuat.

Tu construiești ceva real. **Lumio nu există încă, dar la sfârșitul acestei luni va exista.**

Asta e tot ce contează.

---

## 📞 CÂND TE BLOCHEZI · CHECKLIST

Înainte să mă întrebi, încearcă:
1. [ ] Citesc cu atenție mesajul de eroare
2. [ ] Caut acel mesaj exact pe Google
3. [ ] Restart Antigravity
4. [ ] Restart terminal
5. [ ] Verific că Node.js și Git sunt activate (cu `--version`)

**Dacă tot nu merge după 30 minute**: vino aici cu:
- Ce încercai să faci (pasul exact)
- Ce eroare ai văzut (copy-paste exact)
- Ce ai încercat deja

Eu te dezblochez. **Aceasta e parte din Regula 2.**

---

## 🌟 FINAL THOUGHT ZIUA 1

> "The expert in anything was once a beginner."
>
> — Helen Hayes

Astăzi ai fost beginner. Mâine vei fi mai bun. Peste 30 de zile, vei fi competent. Peste 6 luni, vei fi expert.

**Lumio îți așteaptă. Acum mergi și construiește ✨**

---

*Lumio · Antigravity Setup Guide · Versiunea 1.0 · 2026*
