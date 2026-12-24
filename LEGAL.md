# LEGAL.md — Pjesa ligjore e faqes The Ionis Grand

Gjendja më 23 dhjetor 2026, ora 15:25. Të 20 punët kanë mbaruar. Këtu janë 20 ndryshimet ligjore, ligjet ku mbështeten dhe çfarë mbetet para hapjes së faqes.

> **Tekstet ligjore janë ende draft.** I ka shkruar Claude, jo një avokat. Para hapjes së faqes duhet t’i shqyrtojë një avokat i licencuar në Shqipëri. Ky dokument nuk është këshillë ligjore.

## 1. Përmbledhje

- **Faqe të reja:** politika e privatësisë, termat dhe kushtet, politika e cookie-ve, politika e rimbursimit, deklarata e aksesueshmërisë dhe një faqe 404. Të gjitha në gjashtë gjuhë: shqip, anglisht, italisht, frëngjisht, spanjisht, gjermanisht.
- **Gjurmimi:** faqja nuk ka asnjë mjet analitike, reklamash apo gjurmimi, dhe asnjë përmbajtje të ngarkuar nga kompani të tjera.
- **Formulari:** kërkon vetëm emrin, emailin, interesin dhe shënimin e kutisë së pëlqimit.
- **Mungojnë:** të dhënat e shoqërisë, 11 shifrat e rimbursimit dhe miratimi i avokatit (seksioni 7).
- **Build-i i prodhimit:** kaloi pa gabime më 23 dhjetor në orën 15:14, me commit-in `a450b5d` dhe të gjitha ndryshimet pa commit.

### Ku ndodhen ndryshimet në Git

| Gjendja | Çfarë përfshin |
| --- | --- |
| Commit `ee00eea`, në GitHub | Shumica e punës: faqet ligjore, cookie-t, formulari, aksesueshmëria |
| Commit `a450b5d`, vetëm në kompjuter | Referencat e GDPR-së dhe të ligjit shqiptar, shënimi “draft”, teksti i ri i kutisë |
| Pa commit | Data e zgjedhjes për cookie-t, mbrojtja nga dërgimi i parakohshëm, gabimet nën fusha, heqja e fotografive me watermark, etiketa te kulla, shumica e rregullimeve të kontrastit, disa rregullime të tastierës |

## 2. 20 ndryshimet

### Faqet dhe tekstet ligjore

**1. Politika e privatësisë** (`/privacy-policy`)
Nëntë pika: kush përgjigjet, çfarë mbledhim, pse, baza ligjore, sa kohë i ruajmë, kush tjetër i trajton, të drejtat, e drejta për të kundërshtuar, kontakti.

**2. Termat dhe kushtet** (`/terms-and-conditions`)
Dhjetë pika: të dhënat e shoqërisë, përdorimi, pronësia intelektuale, pamjet dhe planet, çmimet dhe disponueshmëria, kërkesat dhe rezervimet, përgjegjësia, të drejtat e konsumatorit, ligji i zbatueshëm (Republika e Shqipërisë), ndryshimet dhe gjuhët. Nëse përkthimet ndryshojnë mes tyre, vlen teksti në shqip.

**3. Politika e cookie-ve** (`/cookie-policy`)
Një tabelë me tri kategori: rreptësisht të domosdoshme, analitike, marketing. Për secilën tregohen emri, qëllimi, ofruesi dhe kohëzgjatja. Vizitori sheh zgjedhjen e vet dhe mund ta ndryshojë aty.

**4. Politika e rimbursimit** (`/refund-policy`)
Rregulla për depozitat, anulimet, ndryshimet dhe çfarë nuk rimbursohet, për hotelin dhe për rezidencat. 11 shifrat shfaqen si `[PLACEHOLDER]`. Deri atëherë faqja quhet draft, ka `noindex` dhe nuk është në sitemap. Lidhja drejt saj ndodhet te formulari, dosja, faqja e shërbimeve dhe pyetjet.

**5. Përputhja me GDPR-në dhe ligjin shqiptar**
- Çdo e drejtë tregon nenin e GDPR-së dhe nenin e ligjit 124/2024.
- U shtuan vendimet automatike, e drejta për t’iu drejtuar gjykatës dhe përfaqësuesi në BE. E drejta për të kundërshtuar u bë pikë më vete.
- Termat kanë një pikë për konsumatorët dhe përmendin gjykatat e vendit ku jeton konsumatori në BE.
- Tri faqet (privatësia, termat, cookie-t) shfaqin shënimin “Tekst model, ende draft”.

**6. Të dhënat e shoqërisë**
Adresa, emaili ligjor dhe telefoni shfaqen në fund të çdo faqeje; emri dhe NIPT-i vetëm te termat dhe te privatësia (hequr nga fundi i faqes me kërkesë të klientit, 2026-12-23; avokati ta konfirmojë, se ligji për tregtinë elektronike i do lehtësisht të gjetshëm). Plotësohen një herë të vetme, te `legal` në `src/lib/site-config.ts`. Vlerat që mungojnë shfaqen si vende të shënuara.

### Cookie-t dhe gjurmimi

**7. Banderola e cookie-ve**
Tri zgjedhje: “Prano të gjitha”, “Refuzo jo të domosdoshmet”, “Personalizo”. Pranimi dhe refuzimi kanë të njëjtën peshë, dhe asgjë nuk është e shënuar paraprakisht. “Cilësimet e cookie-ve” hapen sërish nga fundi i çdo faqeje. Zgjedhja ruhet në shfletues bashkë me datën dhe orën.

**8. Bllokimi i gjurmuesve**
U kërkuan GA4, Google Tag Manager, Meta Pixel, Hotjar dhe të tjerë: nuk u gjet asnjë. Çdo skript i ardhshëm vendoset te `lib/consent-scripts.ts` dhe ngarkohet vetëm pasi vizitori lejon kategorinë e tij.

**9. Përmbajtja nga palë të treta**
Nuk ka harta, YouTube, Vimeo, sisteme rezervimi apo skedarë nga serverë të tjerë. Fontet dhe filmat shërbehen nga vetë faqja. WhatsApp dhe Instagram janë lidhje të thjeshta. `DESIGN.md` ka rregullin për të ardhmen: së pari një pamje me buton, dhe shërbimi ngarkohet vetëm pas klikimit.

### Formulari i kontaktit

**10. Kutia e pëlqimit**
E detyrueshme dhe kurrë e shënuar paraprakisht: “Kam lexuar Politikën e privatësisë dhe pranoj Termat dhe kushtet”. Politika lexohet, nuk “pranohet”, sepse përgjigjja ndaj një kërkese nuk mbështetet te pëlqimi. Edhe serveri e refuzon kërkesën pa këtë shënim.

**11. Më pak të dhëna personale**

| Fusha | Më parë | Tani |
| --- | --- | --- |
| Emri, emaili, interesi | të detyrueshme | të detyrueshme |
| Mbiemri | i detyrueshëm | opsional |
| Telefoni dhe prefiksi | të detyrueshëm | opsionalë |
| Shteti ku jeton | i detyrueshëm | opsional |
| Mesazhi | opsional | opsional |

Asgjë që shkruhet në formular nuk ruhet në shfletues.

### Vërtetësia e përmbajtjes

**12. Pretendimet e marketingut**
Nuk u gjetën premtime për fitim, rritje vlere apo datë të sigurt dorëzimi. U zbutën 21 rreshta me rrezik, në pesë gjuhë. Shembuj:
- “Private Waterfront” u bë “Vlora Waterfront”.
- “What comes with every residence” u bë “What is planned for every residence”.
- Largësitë dhe këndet e pamjes thonë “rreth”.
- Hoteli përshkruhet si i planifikuar me pesë yje, në varësi të klasifikimit zyrtar.

Në fund të çdo faqeje u shtua shënimi se pamjet, planet, sipërfaqet dhe disponueshmëria janë ilustruese dhe se detyruese është vetëm kontrata e nënshkruar.

**13. Vlerësimet dhe shenjat e besimit**
Nuk u gjetën dëshmi klientësh, yje vlerësimi, çmime apo distinktivë. U hoq “Branded Residences”, sepse nuk ka asnjë markë partnere të konfirmuar. Pranë shenjave “e lirë”, “e rezervuar” dhe “e shitur” u shtua “Shembull disponueshmërie”, sepse shifrat nuk janë reale: 46 të shitura, 17 të rezervuara, 37 të lira.

**14. Të drejtat e autorit**
U kontrolluan të gjitha fotografitë, kurse nga filmat vetëm disa kuadro. Asnjë nuk ngarkohet nga një faqe tjetër. Në fund të faqes u shtua “© 2026 [LEGAL_ENTITY_NAME]. Të gjitha të drejtat e rezervuara.” Katër origjinale me watermark-un AhA! Studios u hoqën nga `public/` dhe ruhen te `renderat/origjinale-me-watermark`. Pikat e hapura janë në seksionin 7.

**15. Siguria dhe etiketimi i pamjeve**
- Nuk u gjetën çelësa sekretë në kod, në historikun e Git apo në skedarët e shfletuesit.
- U shtua Content-Security-Policy. Header-at e tjerë të sigurisë ekzistonin.
- Lidhjet e jashtme kanë `noopener noreferrer`.
- Etiketa “Pamje ilustruese” mbi fotografi, filma dhe kullë u hoq me kërkesë të klientit (23 dhjetor 2026). Se pamjet janë ilustruese e thonë tani vetëm shënimi në fund të çdo faqeje dhe kushtet.

### Aksesueshmëria

**16. Auditimi dhe deklarata** (`/accessibility`)
U rregulluan struktura e faqeve, titujt, lidhja “kalo te përmbajtja” dhe unaza e fokusit. U shtua faqja 404. Kontrolluesi automatik axe-core nuk gjeti gabime. Standardi WCAG 2.2 AA përmbushet **pjesërisht**, dhe deklarata e thotë hapur.

**17. Përdorimi me tastierë**
Formulari, kulla, planet, menutë dhe dritaret përdoren pa maus. Escape i mbyll dritaret dhe fokusi kthehet te vendi i duhur. Gabimet e formularit shfaqen nën fushën përkatëse. Butoni i dërgimit hapet vetëm kur faqja është gati: më parë, emri dhe emaili përfundonin në adresën e faqes. Rregullimi u provua në build-in e prodhimit: asgjë nuk dërgohet para kohe dhe teksti i shkruar ruhet. Pa JavaScript, formulari nuk dërgon, por emaili, telefoni dhe WhatsApp janë në të njëjtën faqe.

**18. Përshkrimet e fotografive dhe filmave**
Asnjë fotografi nuk ishte pa `alt`. U përmirësuan përshkrimet e palestrës dhe të spa-së, dhe filmi i faqes kryesore mori një përshkrim për lexuesit e ekranit.

**19. Emrat e butonave dhe lidhjeve**
Çdo buton kuptohet edhe kur lexohet i vetëm. Shembull: “Close dossier” lexohet tani “Close dossier 22A”. Në plan, butoni “Elevation” u bë “Back to the tower”.

**20. Kontrasti i ngjyrave**
Matja mbaroi: çdo faqe e matur e arrin kontrastin WCAG AA, në kompjuter dhe në telefon. Kufiri është 4.5:1 për tekstin e zakonshëm dhe 3:1 për tekstin e madh dhe vijat e fushave. Nuk u shtua asnjë ngjyrë e re.

| Elementi | Ndryshimi | Kontrasti më parë (kufiri) |
| --- | --- | --- |
| Hapja e faqes kryesore, në kompjuter | hije blu 70% pas titullit | 1.59 (3) |
| Ora ditë/natë: sfondi | blu nga 42% në 68% | 3.4 (4.5) |
| Ora ditë/natë: “Vlora” | fildish i plotë | 1.86 (4.5) |
| Ndërruesi ditë/natë: buza | vijë e re `--line-field` | gati e padukshme (3) |
| Fushat e formularit dhe kërkimi i shtetit: vija | `--line-field`, 50% | 2.1 dhe 1.35 (3) |
| Kërkimi i shtetit: teksti ndihmës | `--ink-muted` | 3.6 (4.5) |
| Teksti i spa-së, në telefon | hije më e errët | 3.4 (4.5) |
| Hapja e kontaktit | hije më e errët | 3.8 (4.5) |
| Lidhjet e menusë dhe butoni i gjuhës | nga 82% në 92% | 4.5, në kufi |
| Shiriti i sipërm mbi fotografi | blu 66% | 4.4 (4.5) |
| Plani: “Ionian Sea” | nga 42% në 72% | 2.7 (4.5) |
| Plani: emrat e dhomave, këndet, gjendja | sfond i lehtë blu pas tekstit | 2.7 (4.5) |
| Rrota e kateve, në telefon: numrat anësorë | nga 42% në 54% | rreth 3.7, e llogaritur (4.5) |

Butonat joaktivë mbeten të zbehtë, sepse WCAG i përjashton. Gjatë kalimit 1.7-sekondësh nga dita në natë, disa fjalë humbin kontrast për pak çaste. Nuk u kontrolluan Safari dhe faqet `/lab`.

## 3. Ligjet ku mbështetemi

| Fusha | Bashkimi Evropian | Shqipëria |
| --- | --- | --- |
| Të dhënat personale | GDPR | Ligji nr. 124/2024, që zëvendësoi ligjin nr. 9887/2008 |
| Cookie-t | Direktiva 2002/58/KE, neni 5(3) | Ligji nr. 54/2024, neni 158 |
| Konsumatorët | Mbrojtja e vendit ku jeton konsumatori | Ligji nr. 9902/2008. Nga maji 2027: ligji nr. 116/2026 |

### Baza ligjore e çdo përdorimi

| Përdorimi | GDPR | Ligji 124/2024 |
| --- | --- | --- |
| Përgjigjja për një rezidencë, dosja, vizita | 6(1)(b) | 7(1)(b) |
| Pyetjet e përgjithshme, siguria, gjuha | 6(1)(f) | 7(1)(dh) |
| Analitika dhe marketingu, nëse shtohen | 6(1)(a) | 7(1)(a) |
| Dokumentet e blerjes | 6(1)(c) | 7(1)(c) |

### Të drejtat e vizitorit

| E drejta | GDPR | Ligji 124/2024 |
| --- | --- | --- |
| Aksesi | 15 | 14 |
| Korrigjimi | 16 | 15(1) |
| Fshirja | 17 | 15(2) |
| Kufizimi | 18 | 17 |
| Transferueshmëria | 20 | 18 |
| Kundërshtimi | 21 | 19 |
| Vendimet automatike | 22 | 20 |

Politika premton përgjigje brenda 30 ditëve, ose deri në 60 ditë për kërkesat e ndërlikuara. Ankesat shkojnë te Komisioneri për të Drejtën e Informimit dhe Mbrojtjen e të Dhënave Personale (`idp.al`).

## 4. Çfarë ruan faqja

| Emri | Ku | Përse | Sa kohë |
| --- | --- | --- | --- |
| `ionis-lang` | cookie | Gjuha e zgjedhur | 1 vit |
| `ionis-consent` | memoria lokale | Zgjedhja për cookie-t dhe data e saj | Derisa ta fshijë vizitori |

Data e pëlqimit ruhet vetëm në shfletuesin e vizitorit. Shoqëria nuk ka një kopje të saj.

## 5. Kush i merr të dhënat

- **Vercel Inc. (SHBA):** strehon faqen dhe përcjell kërkesat.
- **`[INQUIRY_PROVIDER]`:** shërbimi që merr kërkesat nga formulari. Nuk është zgjedhur ende.
- **WhatsApp dhe Instagram (Meta):** vetëm nëse vizitori shkruan atje.

## 6. Ku ndryshohet secila gjë

| Çfarë | Skedari |
| --- | --- |
| Të dhënat e shoqërisë dhe miratimi i avokatit | `src/lib/site-config.ts`, te `legal` |
| Shifrat e rimbursimit | `lib/refund.ts` |
| Lista e cookie-ve dhe data e politikës | `lib/cookies.ts` |
| Ruajtja e zgjedhjes | `lib/consent.ts` |
| Skriptet analitike dhe të marketingut | `lib/consent-scripts.ts` |
| Tekstet në pesë gjuhë | `lib/copy/` |
| Header-at e sigurisë | `next.config.ts` |
| Disponueshmëria e rezidencave | `lib/building.ts` |

## 7. Çfarë mbetet para hapjes

### Të dhëna nga klienti

- [ ] Emri ligjor i shoqërisë: `[LEGAL_ENTITY_NAME]`
- [ ] NIPT-i: `[NIPT_TAX_ID]`
- [ ] Adresa e regjistruar: `[REGISTERED_ADDRESS]`
- [ ] Emaili ligjor: `[LEGAL_EMAIL]`
- [ ] Telefoni: `[PHONE_NUMBER]`
- [ ] Shërbimi që merr kërkesat: `[INQUIRY_PROVIDER]`
- [ ] Sa muaj ruhen kërkesat: `[RETENTION_MONTHS]`
- [ ] Përfaqësuesi në BE, neni 27 i GDPR-së: `[EU_REPRESENTATIVE]`
- [ ] 11 shifrat e rimbursimit te `lib/refund.ts`
- [ ] Konfirmimi i emailit dhe telefonit publik të shitjeve
- [ ] Disponueshmëria reale e rezidencave, ose heqja e shenjave shembull
- [ ] Dokumenti për klasifikimin e hotelit me pesë yje

### Për avokatin

- [ ] Të lexojë privatësinë, termat, cookie-t dhe rimbursimin. Pas miratimit, `legal.reviewed` bëhet `true` dhe shënimi “draft” hiqet nga tri faqet e para.
- [ ] A duhet një përfaqësues në BE?
- [ ] A lejohen shenjat shembull “e lirë / e rezervuar / e shitur”? Disponueshmëria mashtruese mund të quhet praktikë e padrejtë, edhe me shënim.
- [ ] A lejohet mbajtja e gjithë depozitës? Mund të jetë kusht i padrejtë sipas nenit 40 të ligjit 116/2026.
- [ ] A vlen teksti në shqip mbi përkthimet?
- [ ] A duhet ruajtur prova e pëlqimit edhe në server?
- [ ] Të kontrollojë ligjin nr. 9902/2008: teksti i tij nuk u lexua gjatë kësaj pune.

### Të drejtat për fotografi dhe filma

- [ ] Licencë ose leje me shkrim nga AhA! Studios për pamjet dhe filmat
- [ ] `hero-mobile.mp4` pa watermark
- [ ] Kushtet e përdorimit për `hero.mp4`, i krijuar me inteligjencën artificiale të Google
- [ ] Marka të dukshme: `gym`, `parking`, `pool-champagne`, `wardrobe`
- [ ] Origjina e `tower-facade.png`
- [ ] Konfirmimi që njerëzit në pamje janë të krijuar me kompjuter, ose leja e tyre

### Teknike

- [ ] Domeni te `NEXT_PUBLIC_SITE_URL` dhe dërgimi i kërkesave te `REQUEST_WEBHOOK_URL`
- [ ] Kufi për dërgimet e përsëritura të formularit. Sot ka vetëm një fushë-kurth për robotët.
- [x] Build i prodhimit pasi mbaruan të gjitha punët
- [ ] Commit për ndryshimet e mbetura dhe dërgimi i tyre në GitHub, bashkë me `a450b5d`
- [ ] Një build i ri nëse ndryshon ndonjë skedar para hapjes
- [ ] Dy lëvizje të vogla të butonave, shigjeta dhe shtypja, që mbeten edhe kur pajisja kërkon më pak lëvizje
- [ ] Kontrolli i plotë me `frontendchecklist` pasi faqja të jetë online: pranon vetëm adresa publike
- [ ] Provë në Safari dhe në një telefon të vërtetë
- [ ] Leximi i përkthimeve nga folës amtarë
- [ ] Provë me përdorues të lexuesve të ekranit

### Me afat

- [ ] **Maj 2027:** ndryshimi i pikës për konsumatorët te termat, në pesë gjuhë, kur hyn në fuqi ligji nr. 116/2026

## 8. Mangësi e pranuar

Filmat dhe rreshti lëvizës në faqen kryesore nuk kanë buton ndalimi (WCAG 2.2.2, niveli A). Klienti vendosi më 23 dhjetor 2026 të mos shtohet. Deklarata e aksesueshmërisë e përmend, prandaj faqja nuk duhet të quhet kurrë “plotësisht në përputhje”.

## 9. Rregulla për më tej

1. Një fushë e re formulari, një skript ose një shërbim i ri ndryshon politikën e privatësisë në të njëjtin commit.
2. Kur ndryshon një tekst ligjor, ndryshon edhe data e tij, në pesë gjuhë.
3. Para një skripti të ri: plotësohet `lib/cookies.ts`, shtohet adresa te Content-Security-Policy dhe rritet `VERSION` te `lib/consent.ts` nëse ndryshon një kategori.
4. Asnjë premtim për fitim, datë apo pamje. Detyruese është vetëm kontrata e nënshkruar.
5. Asnjë skedar me watermark në `public/`.
