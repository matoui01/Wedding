/* ============================================================================
   i18n.js — trilingual dictionary (IT default · FR · EN) + detection/switching
   Copy from Build Brief §7. [ ... ] markers = couple to fill (Brief §11).
   ========================================================================== */

const I18N = {
  it:{
    "meta.title":"Ilaria & Maxime — 23 luglio 2027, Firenze",
    "meta.desc":"Ilaria & Maxime si sposano il 23 luglio 2027 a Villa Corsini a Mezzomonte, Firenze. Programma, viaggio e RSVP.",
    "nav.story":"Storia","nav.day":"Il giorno","nav.venue":"La villa","nav.travel":"Soggiorno","nav.florence":"Firenze","nav.gifts":"Regali","nav.rsvp":"RSVP",

    "gate.title":"Un momento privato","gate.hint":"Inserite la password che trovate nel vostro invito.","gate.ph":"Password","gate.btn":"Entra","gate.err":"Password non corretta. Riprovate.",

    "hero.over":"VILLA CORSINI A MEZZOMONTE · FIRENZE",
    "hero.tagline":"Ci sposiamo","hero.date":"Venerdì 23 luglio 2027","hero.place":"Firenze · Italia","hero.scroll":"Scorri",
    "cd.label":"Al gran giorno","cd.days":"giorni","cd.hours":"ore","cd.mins":"min","cd.secs":"sec",

    "welcome.over":"Benvenuti","welcome.title":"Insieme, in Toscana",
    "welcome.body":"Insieme alle nostre famiglie, abbiamo la gioia di invitarvi a celebrare il nostro matrimonio. Ci sposiamo tra le colline di Firenze, a Villa Corsini a Mezzomonte: una giornata di festa fra giardini, arte e buon vino, con le persone che amiamo.",

    "story.over":"La nostra storia","story.title":"Dalla Martinica a Firenze",
    "story.body":"Maxime è martinicano, Ilaria è toscana, e ci siamo conosciuti in una città che non è di nessuno dei due. Da allora litighiamo sul caffè.","story.body2":"A luglio ci sposiamo sulle colline di Ilaria, circondati dalle persone che contano di più per noi. È l'inizio di un nuovo capitolo, e ci farebbe piacere avervi lì.",

    "day.over":"Il giorno","day.title":"Il programma","day.note":"Gli orari saranno confermati.",
    "day.t1":"Arrivo & benvenuto","day.t2":"Cerimonia","day.t3":"Aperitivo nei giardini","day.t4":"Cena nella galleria affrescata","day.t5":"Si balla","day.t6":"Saluti","day.t6.time":"tardi",
    "day.dress.label":"Dress code","day.dress.value":"Formale estivo. Ai signori chiediamo cortesemente smoking o completo; alle signore un abito, una jumpsuit, un tailleur o lo smoking. Il bianco, in ogni sua sfumatura, è della sposa. Niente sneakers, niente infradito, niente pantaloncini, niente jeans.","day.dress.women":"Esempi di abiti da sera per le ospiti","day.dress.men":"Esempi di completi eleganti per gli ospiti","day.map.cap":"I giardini e la disposizione dei tavoli.",

    "venue.over":"Il luogo","venue.title":"Villa Corsini a Mezzomonte",
    "venue.body":"Una villa medicea del Quattrocento sulle colline a sud di Firenze, acquistata da Lorenzo il Magnifico nel 1480 e affrescata negli anni 1630 per il principe Giovan Carlo de' Medici. Dal 1644 è dei Corsini: giardini all'italiana, cipressi e oliveti affacciati sulle colline del Chianti.",
    "venue.quote":"«Le feste del Principe a Mezzomonte superavano in splendore quelle di corte.»",
    "venue.addr.label":"Indirizzo","venue.addr.value":"Villa Corsini a Mezzomonte, Via Imprunetana per Pozzolatico 116, 50023 Impruneta (FI), Italia",
    "venue.map.cta":"Apri in Google Maps","venue.getting":"A circa 25–30 minuti d'auto dal centro di Firenze.",

    "travel.over":"Soggiorno & viaggio","travel.title":"Come arrivare e dove dormire",
    "travel.air.h":"In aereo","travel.air.b":"Firenze (FLR) ~30 min · Pisa (PSA) ~1h20 · Bologna (BLQ) ~1h30.",
    "travel.train.h":"In treno","travel.train.b":"Firenze Santa Maria Novella (alta velocità da Roma, Milano, ecc.).",
    "travel.car.h":"Transfer","travel.car.b":"Auto o taxi dal centro, ~25–30 min.<strong class='card__note'>La navetta da e per il centro di Firenze è ancora da confermare: se vi interessa un posto, ditecelo quando confermate la presenza, e vi daremo i dettagli appena sapremo quanti siete.</strong>",
    "travel.stay.h":"Dove dormire","travel.stay.b":"Noi alloggeremo a <strong>Palazzo Ridolfi – Residenza d'Epoca</strong>, in Via Maggio 13, nell'Oltrarno.<a class='card__link' href='https://www.google.com/maps/search/?api=1&amp;query=Palazzo+Ridolfi+Residenza+d%27Epoca%2C+Via+Maggio+13%2C+50125+Firenze' target='_blank' rel='noopener'>Apri in Google Maps</a>",

    "flo.over":"Firenze","flo.title":"Cosa fare a Firenze",
    "flo.body":"Fatene un weekend. Salite sulla cupola del Duomo, perdetevi agli Uffizi, attraversate il Ponte Vecchio al tramonto e cercate il gelato migliore in Oltrarno. Le colline del Chianti e le loro vigne sono a pochi minuti a sud — e ne vale la pena.",

    "gift.over":"Regali","gift.title":"Il regalo più bello siete voi",
    "gift.body":"Per noi il dono più grande è festeggiare insieme a voi. Se però desiderate contribuire al nostro viaggio di nozze e all'inizio della nostra vita insieme, ecco alcune possibilità — con tutta la nostra gratitudine.",
    "gift.revolut.h":"Revolut","gift.revolut.badge":"Il nostro preferito","gift.revolut.p":"Il modo più semplice per noi — con carta o app, <strong>anche senza un conto Revolut</strong>.","gift.revolut.cta":"Apri Revolut",
    "gift.twint.h":"TWINT","gift.twint.p":"Per gli ospiti in Svizzera: nell'app TWINT scegliete «Inviare denaro» e inserite questo numero.","gift.twint.num":"Numero",
    "gift.eur.h":"Bonifico · EUR","gift.eur.p":"In euro — per la maggior parte degli ospiti.","gift.eur.qr":"Codice QR per bonifico SEPA","gift.eur.qrcap":"Scansiona con la tua app bancaria.",
    "gift.chf.h":"Bonifico · CHF","gift.chf.p":"In franchi — per gli ospiti in Svizzera.","gift.chf.note":"Importante: indicate la causale «Maxime Atoui, CH», altrimenti il bonifico potrebbe non arrivare.",
    "gift.iban.holder":"Beneficiario","gift.iban.ref":"Causale","gift.iban.bank":"Banca","gift.iban.corr":"BIC corrispondente",

    "rsvp.over":"RSVP","rsvp.title":"Fateci sapere","rsvp.by":"Vi preghiamo di rispondere entro il <span class='rsvp-by__date'>30 aprile 2027</span>.","rsvp.cta":"Conferma la presenza",
    "rsvp.who.h":"Accompagnatori e bambini","rsvp.who.plus.h":"Accompagnatori","rsvp.who.kids.h":"Bambini","rsvp.who.plus":"Lo spazio alla villa è purtroppo limitato, perciò possiamo accogliere soltanto gli ospiti indicati sul vostro invito. Se per voi è previsto un accompagnatore, lo troverete nel vostro modulo RSVP. Vi ringraziamo di cuore per la comprensione.","rsvp.who.kids":"Vi segnaliamo che il matrimonio sarà un <strong>evento per soli adulti</strong>, così che possiate godervi appieno la festa. Vi chiediamo gentilmente di considerare questa serata senza bambini e neonati.",
    "rsvp.f.name":"Nome e cognome","rsvp.f.email":"Email","rsvp.f.phone":"Telefono","rsvp.f.address":"Indirizzo postale","rsvp.f.attending":"Sarete dei nostri?","rsvp.f.yes":"Sì, con gioia","rsvp.f.no":"Purtroppo no","rsvp.f.party":"Venite da soli o accompagnati?","rsvp.f.alone":"Da solo/a","rsvp.f.plus":"Con un accompagnatore *","rsvp.f.plusnote":"* Solo gli invitati il cui invito indica un accompagnatore possono portarne uno. Ci dispiace tanto — lo spazio è limitato.","rsvp.f.plusname":"Nome dell'accompagnatore","rsvp.f.hello":"Bentornati","rsvp.f.diet":"Allergie o intolleranze","rsvp.f.shuttle":"Avete bisogno della navetta da/per Firenze?","rsvp.f.staying":"Dove alloggerete? (per organizzare la navetta)","rsvp.f.y":"Sì","rsvp.f.n":"No","rsvp.f.message":"Un messaggio per noi","rsvp.f.submit":"Invia la risposta","rsvp.f.close":"Chiudi",
    "rsvp.fallback":"Problemi con il modulo? Scrivete a <a class='mail' data-addr></a>.",

    "foot.line":"Ilaria & Maxime · 23 luglio 2027 · Villa Corsini a Mezzomonte","foot.contact":"Domande? <a class='mail' data-addr></a>","foot.close":"A presto",

    "alt.hero":"Acquerello di Villa Corsini a Mezzomonte","alt.estate":"Veduta della tenuta e dei giardini","alt.couple":"Gli sposi nel giardino","alt.plan":"Pianta dei giardini e dei tavoli","alt.venue":"Villa Corsini a Mezzomonte","alt.duomo":"Il Duomo di Firenze","alt.ponte":"Il Ponte Vecchio a Firenze"
  },

  fr:{
    "meta.title":"Ilaria & Maxime — 23 juillet 2027, Florence",
    "meta.desc":"Ilaria & Maxime se marient le 23 juillet 2027 à la Villa Corsini a Mezzomonte, Florence. Programme, voyage et RSVP.",
    "nav.story":"Histoire","nav.day":"Le jour","nav.venue":"Le lieu","nav.travel":"Séjour","nav.florence":"Florence","nav.gifts":"Cadeaux","nav.rsvp":"RSVP",

    "gate.title":"Un moment privé","gate.hint":"Saisissez le mot de passe indiqué sur votre invitation.","gate.ph":"Mot de passe","gate.btn":"Entrer","gate.err":"Mot de passe incorrect. Réessayez.",

    "hero.over":"VILLA CORSINI A MEZZOMONTE · FLORENCE",
    "hero.tagline":"Nous nous marions","hero.date":"Vendredi 23 juillet 2027","hero.place":"Florence · Italie","hero.scroll":"Défiler",
    "cd.label":"Avant le grand jour","cd.days":"jours","cd.hours":"heures","cd.mins":"min","cd.secs":"sec",

    "welcome.over":"Bienvenue","welcome.title":"Tous ensemble, en Toscane",
    "welcome.body":"Avec nos familles, nous avons la joie de vous inviter à célébrer notre mariage. Nous nous marions sur les collines de Florence, à la Villa Corsini a Mezzomonte : une journée de fête entre jardins, art et bon vin, avec ceux que nous aimons.",

    "story.over":"Notre histoire","story.title":"De la Martinique à Florence",
    "story.body":"Maxime est martiniquais, Ilaria est toscane, et nous nous sommes rencontrés dans une ville qui n'appartient ni à l'un ni à l'autre. Depuis, nous nous disputons à propos du café.","story.body2":"En juillet, nous nous marions sur les collines d'Ilaria, entourés de celles et ceux qui comptent le plus pour nous. C'est le début d'un nouveau chapitre, et nous aimerions vous y voir.",

    "day.over":"Le jour J","day.title":"Le déroulé","day.note":"Les horaires seront confirmés.",
    "day.t1":"Arrivée & accueil","day.t2":"Cérémonie","day.t3":"Cocktail dans les jardins","day.t4":"Dîner dans la galerie à fresques","day.t5":"Soirée dansante","day.t6":"Fin de soirée","day.t6.time":"tard",
    "day.dress.label":"Tenue","day.dress.value":"Formelle estivale. Nous demandons aux messieurs le smoking ou le costume ; aux dames, une robe, une combinaison, un tailleur ou le smoking. Le blanc, dans toutes ses nuances, appartient à la mariée. Ni baskets, ni tongs, ni shorts, ni jeans.","day.dress.women":"Exemples de tenues de soirée pour les invitées","day.dress.men":"Exemples de costumes élégants pour les invités","day.map.cap":"Les jardins et le plan de table.",

    "venue.over":"Le lieu","venue.title":"Villa Corsini a Mezzomonte",
    "venue.body":"Une villa médicéenne du XVᵉ siècle sur les collines au sud de Florence, achetée par Laurent le Magnifique en 1480 et ornée de fresques dans les années 1630 pour le prince Giovan Carlo de' Medici. Aux Corsini depuis 1644 : jardins à l'italienne, cyprès et oliveraies dominant les collines du Chianti.",
    "venue.quote":"« Les fêtes du Prince à Mezzomonte surpassaient en splendeur celles de la cour. »",
    "venue.addr.label":"Adresse","venue.addr.value":"Villa Corsini a Mezzomonte, Via Imprunetana per Pozzolatico 116, 50023 Impruneta (FI), Italie",
    "venue.map.cta":"Ouvrir dans Google Maps","venue.getting":"À environ 25–30 minutes en voiture du centre de Florence.",

    "travel.over":"Séjour & voyage","travel.title":"Venir & se loger",
    "travel.air.h":"En avion","travel.air.b":"Florence (FLR) ~30 min · Pise (PSA) ~1h20 · Bologne (BLQ) ~1h30.",
    "travel.train.h":"En train","travel.train.b":"Florence Santa Maria Novella (grande vitesse depuis Rome, Milan, etc.).",
    "travel.car.h":"Transfert","travel.car.b":"Voiture ou taxi depuis le centre, ~25–30 min.<strong class='card__note'>La navette depuis et vers le centre de Florence reste à confirmer : si vous souhaitez une place, dites-le-nous en confirmant votre présence, et nous vous communiquerons les détails dès que nous saurons combien vous êtes.</strong>",
    "travel.stay.h":"Où dormir","travel.stay.b":"Nous logerons au <strong>Palazzo Ridolfi – Residenza d'Epoca</strong>, Via Maggio 13, dans l'Oltrarno.<a class='card__link' href='https://www.google.com/maps/search/?api=1&amp;query=Palazzo+Ridolfi+Residenza+d%27Epoca%2C+Via+Maggio+13%2C+50125+Firenze' target='_blank' rel='noopener'>Ouvrir dans Google Maps</a>",

    "flo.over":"Florence","flo.title":"Que faire à Florence",
    "flo.body":"Faites-en un week-end. Montez à la coupole du Duomo, flânez aux Offices, traversez le Ponte Vecchio au coucher du soleil et trouvez la meilleure glace de l'Oltrarno. Les collines du Chianti et leurs vignobles sont à quelques minutes au sud — et ça vaut le détour.",

    "gift.over":"Cadeaux","gift.title":"Votre présence est notre plus beau cadeau",
    "gift.body":"Le plus beau des cadeaux, c'est de vous avoir à nos côtés. Si vous souhaitez néanmoins contribuer à notre voyage de noces et à nos débuts à deux, voici quelques possibilités — avec toute notre gratitude.",
    "gift.revolut.h":"Revolut","gift.revolut.badge":"Notre moyen préféré","gift.revolut.p":"Le plus simple pour nous — par carte ou appli, <strong>même sans compte Revolut</strong>.","gift.revolut.cta":"Ouvrir Revolut",
    "gift.twint.h":"TWINT","gift.twint.p":"Pour les invités en Suisse : dans l'appli TWINT, choisissez « Envoyer de l'argent » et saisissez ce numéro.","gift.twint.num":"Numéro",
    "gift.eur.h":"Virement · EUR","gift.eur.p":"En euros — pour la plupart des invités.","gift.eur.qr":"Code QR pour virement SEPA","gift.eur.qrcap":"Scannez avec votre appli bancaire.",
    "gift.chf.h":"Virement · CHF","gift.chf.p":"En francs — pour les invités en Suisse.","gift.chf.note":"Important : indiquez la référence « Maxime Atoui, CH », sans quoi le virement risque de ne pas nous parvenir.",
    "gift.iban.holder":"Bénéficiaire","gift.iban.ref":"Référence","gift.iban.bank":"Banque","gift.iban.corr":"BIC correspondant",

    "rsvp.over":"RSVP","rsvp.title":"Répondez-nous","rsvp.by":"Merci de répondre avant le <span class='rsvp-by__date'>30 avril 2027</span>.","rsvp.cta":"Confirmer ma présence",
    "rsvp.who.h":"Accompagnants et enfants","rsvp.who.plus.h":"Accompagnants","rsvp.who.kids.h":"Enfants","rsvp.who.plus":"La place à la villa est malheureusement limitée : nous ne pouvons accueillir que les personnes nommées sur votre invitation. Si un·e accompagnant·e est prévu·e pour vous, cela apparaîtra dans votre formulaire RSVP. Merci du fond du cœur pour votre compréhension.","rsvp.who.kids":"Nous vous informons que le mariage sera un <strong>événement réservé aux adultes</strong>, afin que vous puissiez profiter pleinement de la fête. Nous vous demandons gentiment d'envisager cette soirée sans enfants ni bébés.",
    "rsvp.f.name":"Nom et prénom","rsvp.f.email":"E-mail","rsvp.f.phone":"Téléphone","rsvp.f.address":"Adresse postale","rsvp.f.attending":"Serez-vous des nôtres ?","rsvp.f.yes":"Oui, avec joie","rsvp.f.no":"Malheureusement non","rsvp.f.party":"Venez-vous seul·e ou accompagné·e ?","rsvp.f.alone":"Seul·e","rsvp.f.plus":"Avec un·e invité·e *","rsvp.f.plusnote":"* Seuls les invités dont l'invitation mentionne un·e accompagnant·e peuvent en amener un·e. Nous en sommes vraiment désolés — la place est limitée.","rsvp.f.plusname":"Nom de votre invité·e","rsvp.f.hello":"Bon retour","rsvp.f.diet":"Allergies ou intolérances","rsvp.f.shuttle":"Avez-vous besoin de la navette depuis/vers Florence ?","rsvp.f.staying":"Où logerez-vous ? (pour organiser la navette)","rsvp.f.y":"Oui","rsvp.f.n":"Non","rsvp.f.message":"Un mot pour nous","rsvp.f.submit":"Envoyer la réponse","rsvp.f.close":"Fermer",
    "rsvp.fallback":"Un souci avec le formulaire ? Écrivez à <a class='mail' data-addr></a>.",

    "foot.line":"Ilaria & Maxime · 23 juillet 2027 · Villa Corsini a Mezzomonte","foot.contact":"Questions ? <a class='mail' data-addr></a>","foot.close":"À très bientôt",

    "alt.hero":"Aquarelle de la Villa Corsini a Mezzomonte","alt.estate":"Vue du domaine et des jardins","alt.couple":"Les mariés dans le jardin","alt.plan":"Plan des jardins et des tables","alt.venue":"Villa Corsini a Mezzomonte","alt.duomo":"Le Duomo de Florence","alt.ponte":"Le Ponte Vecchio à Florence"
  },

  en:{
    "meta.title":"Ilaria & Maxime — 23 July 2027, Florence",
    "meta.desc":"Ilaria & Maxime are getting married on 23 July 2027 at Villa Corsini a Mezzomonte, Florence. Programme, travel and RSVP.",
    "nav.story":"Story","nav.day":"The day","nav.venue":"Venue","nav.travel":"Travel","nav.florence":"Florence","nav.gifts":"Gifts","nav.rsvp":"RSVP",

    "gate.title":"A private moment","gate.hint":"Enter the password from your invitation to come in.","gate.ph":"Password","gate.btn":"Enter","gate.err":"Incorrect password. Please try again.",

    "hero.over":"VILLA CORSINI A MEZZOMONTE · FLORENCE",
    "hero.tagline":"We're getting married","hero.date":"Friday, 23 July 2027","hero.place":"Florence · Italy","hero.scroll":"Scroll",
    "cd.label":"Until the big day","cd.days":"days","cd.hours":"hours","cd.mins":"min","cd.secs":"sec",

    "welcome.over":"Welcome","welcome.title":"Together, in Tuscany",
    "welcome.body":"Together with our families, we are delighted to invite you to celebrate our wedding. We're getting married in the hills of Florence, at Villa Corsini a Mezzomonte — a day of celebration among gardens, art and good wine, with the people we love.",

    "story.over":"Our story","story.title":"From Martinique to Florence",
    "story.body":"Maxime is Martiniquais, Ilaria is Tuscan, and we met in a city that belongs to neither of us. We have been arguing about coffee ever since.","story.body2":"In July we are getting married in Ilaria's hills, surrounded by the people who matter most to us. It is the start of a new chapter, and we would like you there for it.",

    "day.over":"The day","day.title":"The programme","day.note":"Times to be confirmed.",
    "day.t1":"Arrival & welcome","day.t2":"Ceremony","day.t3":"Aperitivo in the gardens","day.t4":"Dinner in the frescoed gallery","day.t5":"Dancing","day.t6":"Farewell","day.t6.time":"late",
    "day.dress.label":"Dress code","day.dress.value":"Summer formal. Gentlemen are kindly asked to wear a tuxedo or a suit; ladies, a dress, a jumpsuit, a tailored suit or a tuxedo. White, in all its shades, belongs to the bride. No sneakers, no flip-flops, no shorts, no jeans.","day.dress.women":"Evening-wear inspiration for guests","day.dress.men":"Elegant suit inspiration for guests","day.map.cap":"The gardens and the seating plan.",

    "venue.over":"The venue","venue.title":"Villa Corsini a Mezzomonte",
    "venue.body":"A fifteenth-century Medici villa in the hills south of Florence, bought by Lorenzo the Magnificent in 1480 and frescoed in the 1630s for Prince Giovan Carlo de' Medici. Held by the Corsini family since 1644 — formal box gardens, cypress and olive groves looking over the Chianti hills.",
    "venue.quote":"“The Prince's feasts at Mezzomonte outshone in splendour those of the court.”",
    "venue.addr.label":"Address","venue.addr.value":"Villa Corsini a Mezzomonte, Via Imprunetana per Pozzolatico 116, 50023 Impruneta (FI), Italy",
    "venue.map.cta":"Open in Google Maps","venue.getting":"About 25–30 minutes by car from central Florence.",

    "travel.over":"Stay & travel","travel.title":"Getting there & where to stay",
    "travel.air.h":"By air","travel.air.b":"Florence (FLR) ~30 min · Pisa (PSA) ~1h20 · Bologna (BLQ) ~1h30.",
    "travel.train.h":"By train","travel.train.b":"Florence Santa Maria Novella (high-speed from Rome, Milan, etc.).",
    "travel.car.h":"Getting to the villa","travel.car.b":"Car or taxi from the centre, ~25–30 min.<strong class='card__note'>A shuttle to and from central Florence is still to be confirmed: tell us in your RSVP if you would like a seat, and we will share the details once we know how many of you do.</strong>",
    "travel.stay.h":"Where to stay","travel.stay.b":"We'll be staying at <strong>Palazzo Ridolfi – Residenza d'Epoca</strong>, Via Maggio 13, in the Oltrarno.<a class='card__link' href='https://www.google.com/maps/search/?api=1&amp;query=Palazzo+Ridolfi+Residenza+d%27Epoca%2C+Via+Maggio+13%2C+50125+Firenze' target='_blank' rel='noopener'>Open in Google Maps</a>",

    "flo.over":"Florence","flo.title":"Things to do in Florence",
    "flo.body":"Make a weekend of it. Climb the Duomo, wander the Uffizi, cross the Ponte Vecchio at golden hour and hunt down the best gelato in the Oltrarno. The Chianti hills and their vineyards are a short drive south — and worth it.",

    "gift.over":"Gifts","gift.title":"Your presence is the greatest gift",
    "gift.body":"Having you celebrate with us is the greatest gift of all. If you'd nonetheless like to contribute to our honeymoon and the start of our life together, here are a few ways — with all our thanks.",
    "gift.revolut.h":"Revolut","gift.revolut.badge":"Our preferred way","gift.revolut.p":"The easiest for us — by card or app, <strong>even without a Revolut account</strong>.","gift.revolut.cta":"Open Revolut",
    "gift.twint.h":"TWINT","gift.twint.p":"For guests in Switzerland: in the TWINT app, choose 'Send money' and enter this number.","gift.twint.num":"Number",
    "gift.eur.h":"Bank transfer · EUR","gift.eur.p":"In euros — for most guests.","gift.eur.qr":"QR code for a SEPA transfer","gift.eur.qrcap":"Scan with your banking app.",
    "gift.chf.h":"Bank transfer · CHF","gift.chf.p":"In francs — for guests in Switzerland.","gift.chf.note":"Important: include the reference “Maxime Atoui, CH”, otherwise the transfer may not reach us.",
    "gift.iban.holder":"Beneficiary","gift.iban.ref":"Reference","gift.iban.bank":"Bank","gift.iban.corr":"Correspondent BIC",

    "rsvp.over":"RSVP","rsvp.title":"Let us know","rsvp.by":"Kindly reply by <span class='rsvp-by__date'>30 April 2027</span>.","rsvp.cta":"Reply to our invitation",
    "rsvp.who.h":"Plus-ones &amp; children","rsvp.who.plus.h":"Plus-one","rsvp.who.kids.h":"Children","rsvp.who.plus":"Space at the villa is sadly limited, so we are only able to welcome the guests named on your invitation. If a plus-one is included for you, it will appear in your RSVP form. Thank you so much for your understanding.","rsvp.who.kids":"Please note that the wedding is an <strong>adult-only event</strong> so that you can fully enjoy the festivities. We kindly ask you to consider this evening without children and babies.",
    "rsvp.f.name":"Full name","rsvp.f.email":"Email","rsvp.f.phone":"Phone","rsvp.f.address":"Postal address","rsvp.f.attending":"Will you join us?","rsvp.f.yes":"Yes, with joy","rsvp.f.no":"Sadly, no","rsvp.f.party":"Are you coming alone or with someone?","rsvp.f.alone":"On my own","rsvp.f.plus":"With a plus-one *","rsvp.f.plusnote":"* Only guests whose invitation mentions a plus-one can bring someone. We're truly sorry — space is limited.","rsvp.f.plusname":"Your plus-one's name","rsvp.f.hello":"Welcome back","rsvp.f.diet":"Allergies or dietary needs","rsvp.f.shuttle":"Do you need the shuttle to/from Florence?","rsvp.f.staying":"Where will you be staying? (to plan the shuttle)","rsvp.f.y":"Yes","rsvp.f.n":"No","rsvp.f.message":"A message for us","rsvp.f.submit":"Send reply","rsvp.f.close":"Close",
    "rsvp.fallback":"Trouble with the form? Email us at <a class='mail' data-addr></a>.",

    "foot.line":"Ilaria & Maxime · 23 July 2027 · Villa Corsini a Mezzomonte","foot.contact":"Questions? <a class='mail' data-addr></a>","foot.close":"See you soon",

    "alt.hero":"Watercolour of Villa Corsini a Mezzomonte","alt.estate":"View of the estate and gardens","alt.couple":"The couple in the garden","alt.plan":"Plan of the gardens and tables","alt.venue":"Villa Corsini a Mezzomonte","alt.duomo":"The Florence Duomo","alt.ponte":"The Ponte Vecchio in Florence"
  }
};

/* Detect on first visit: saved choice → browser lang (it/fr) → English default. */
function detectLang(){
  const saved = localStorage.getItem('lang');
  if(saved && I18N[saved]) return saved;
  const nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
  if(nav.startsWith('it')) return 'it';
  if(nav.startsWith('fr')) return 'fr';
  return 'en';
}

/* Apply a language across text, translatable attributes, <html lang>, meta. */
function setLang(lang){
  if(!I18N[lang]) lang = 'en';
  const dict = I18N[lang];
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const v = dict[el.dataset.i18n];
    if(v != null) el.innerHTML = v;
  });
  // data-i18n-attr="alt:alt.hero, aria-label:nav.rsvp" etc.
  document.querySelectorAll('[data-i18n-attr]').forEach(el=>{
    el.dataset.i18nAttr.split(',').forEach(pair=>{
      const [attr,key] = pair.split(':').map(s=>s.trim());
      const v = dict[key];
      if(v != null) el.setAttribute(attr, v);
    });
  });

  if(dict['meta.title']) document.title = dict['meta.title'];
  const md = document.querySelector('meta[name="description"]');
  if(md && dict['meta.desc']) md.setAttribute('content', dict['meta.desc']);

  localStorage.setItem('lang', lang);
  if(typeof window.showReplyBy === 'function') window.showReplyBy();
  if(typeof window.swapRsvp === 'function') window.swapRsvp(lang);
  if(typeof window.fillEmails === 'function') window.fillEmails();

  document.querySelectorAll('.lang-btn').forEach(b=>{
    b.classList.toggle('is-active', b.dataset.lang === lang);
    b.setAttribute('aria-pressed', b.dataset.lang === lang);
  });
}

window.I18N = I18N;
window.detectLang = detectLang;
window.setLang = setLang;
