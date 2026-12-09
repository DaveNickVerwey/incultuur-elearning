// Module 3 - Makers van samenwerking
// Content: InCultuur Boost - versie 8, 1 oktober 2026
// Doelgroep: HR-adviseurs, leidinggevenden, coördinatoren, directie- en bestuursleden

import module3Graeae from './assets/module3/module3-graeae.webp'
import module3Superkracht from './assets/module3/module3-superkracht.webp'
import module3DisabledAndHere from './assets/module3/module3-disabledandhere.webp'
import module3Rijksmuseum from './assets/module3/module3-rijksmuseum.webp'

export const module3 = {
  nr: 3,
  titel: 'Makers van samenwerking',
  subtitel: 'Werken, werven en talent behouden',
  doelgroep: 'Voor iedereen die mensen kiest, begeleidt of aanstuurt: HR-adviseurs, leidinggevenden, coördinatoren, directie- en bestuursleden. Of je nu werkt met mensen in loondienst, freelancers of vrijwilligers.',
  duur: '20-25 min',

  intro: {
    hero: {
      titel: 'Wie kan hier écht werken?',
      vragen: [
        'Bereikt jullie vacature, opdracht of oproep ook mensen met een beperking, en voelen zij zich uitgenodigd om te reageren?',
        'Vraag je iedereen die begint wat die nodig heeft om goed te kunnen werken?',
        'En wat doen jullie om ervoor te zorgen dat iemand blijft of graag terugkomt?',
      ],
    },
    tijdsindicatie: 'Ongeveer 20 tot 25 minuten. Zo\'n 13 tot 15 minuten lezen, de rest is voor je reflectie en je actie. Dat is een richtlijn, geen norm: neem gerust meer tijd en stop gerust tussendoor. Je kunt later verder waar je gebleven was.',

    subStapFotos: [
      {
        src: module3DisabledAndHere,
        passend: true,
        alt: 'Drie zwarte, gehandicapte mensen poseren voor een regenboogvlag. Iemand met roze krullen en een zonnebril staat achter een persoon in een elektrische rolstoel, rechts zit iemand met een bril op een witte klapstoel. De foto staat in een grafische zwart-gele vijfhoek.',
        bijschrift: 'Foto:',
        bronLink: { tekst: 'Disabled And Here', url: 'https://affecttheverb.com/disabledandhere/' },
      },
      null,
      null,
      null,
    ],

    secties: [
      {
        titel: 'Begin bij wie je al in huis hebt',
        alineas: [
          'Ongeveer een op de drie werkenden in Nederland heeft een chronische ziekte of beperking. Van reuma of diabetes tot depressie of gehoorverlies. Toch denkt driekwart van de werkgevers dat het hooguit om 15 procent van hun mensen gaat, zo blijkt uit onderzoek. Grote kans dus dat je collega\'s hebt met een chronische ziekte of beperking, zonder dat je het weet.',
          '<div class="kader kader-onderzoek"><div class="kader-label">Onderzoek</div><p>In een Brits onderzoek onder mensen uit de muziekwereld zei bijna 9 op de 10 (!) mensen met een niet-zichtbare beperking dat zij collega\'s en leidinggevenden daar soms of nooit over vertellen. Uit angst voor discriminatie of minder werk. En bijna driekwart noemde de lange werkdagen een drempel. Wie niets deelt, lost het vaak zelf op. En dat kost veel energie.</p></div>',
          'Of iemand vertelt over diens beperking en behoeften, hangt van veel af: van persoonlijke keuzes en eerdere ervaringen, maar zeker ook van de cultuur op de werkvloer. En aan die cultuur kun je vandaag al werken, met de mensen die je nu in huis hebt. Geef zelf het goede voorbeeld. Vertel bij het volgende teamoverleg eens wat jij lastig vindt in het werk, of wat je nodig hebt maar niet makkelijk vraagt. Zo maak je de weg vrij voor een ander.',
        ],
      },
      {
        titel: 'Prettig voor de een, nodig voor de ander',
        alineas: [
          'Wat iemand nodig heeft om diens talent vol in te zetten, verschilt. Het Britse Ramps on the Moon, waarover je verderop meer leest, raadt theaters daarom aan om alle medewerkers te vragen wat ze nodig hebben om hun werk te doen. Je kunt medewerkers zelfs uitnodigen om dat vast te leggen in een <em lang="en">access rider</em>: een kort document waarin iemand zelf opschrijft wat die nodig heeft, zodat die het niet steeds opnieuw hoeft uit te leggen. Een paar voorbeelden uit <em lang="en">access riders</em> van de Britse kunstorganisatie Unlimited: liever \'s middags werken omdat chronische pijn \'s ochtends opspeelt, regelmatig pauze van het scherm vanwege migraine, of een rustige plek om bij te komen.',
          'Wat voor de een prettig is, is voor een ander noodzakelijk. En of er een beperking achter zo\'n wens zit, hoef je niet te weten: dat vertelt iemand, of niet. Wat telt, is dat iedereen zulke wensen kan noemen, en dat jullie ze samen regelen. Zo is vragen wat je nodig hebt geen uitzondering meer, maar gewoon hoe jullie werken.',
        ],
      },
      {
        titel: 'Ruimte voor elk talent',
        alineas: [
          'In de culturele sector wordt veel gewerkt in de avond en in het weekend, en met krappe deadlines. Het is dan verleidelijk om talent af te meten aan flexibiliteit. De Code Diversiteit & Inclusie is daar helder over: <em>"Eigenschappen als snelheid, extraversie of constante beschikbaarheid zijn geen neutrale maatstaven voor talent."</em> Wie een ander tempo heeft of op een andere manier werkt, kan net zoveel bijdragen, als daar maar ruimte voor gemaakt wordt. Pas daarvoor de structuur aan, niet de persoon, adviseert de Code. Plan bijvoorbeeld in de productieplanning genoeg tijd in, zodat niet alles op het laatste moment hoeft. En bespreek in beoordelingsgesprekken ook wat het werk makkelijker zou maken, en niet alleen wat iemand oplevert.',
        ],
      },
    ],

    disciplineUitklap: {
      titel: 'Wat is jouw rol?',
      subtitel: 'Klik op je rol voor het stuk dat het meest bij jouw werk past. Alle blokken blijven bereikbaar, dus lees ze allemaal als je dat wilt.',
      items: [
        {
          titel: 'Ik werk aan werving en selectie',
          tekst: `<p>Een vacature, open call of oproep is voor nieuwe collega's het eerste contact met je organisatie, en een belangrijke graadmeter: voel ik me echt uitgenodigd om te reageren?</p>

<p>Het verschil begint al voordat je de tekst schrijft. Een vacature is vaak snel gemaakt: de vorige tekst erbij pakken, een paar dingen aanpassen, en plaatsen. Neem juist hier de tijd voor, samen met een paar collega's uit verschillende hoeken van de organisatie. Begin bij de vraag: wat heeft ons team nu echt nodig? Soms blijkt het werk dan ook anders te verdelen, zodat er taken vrijkomen die goed bij iemand anders passen. De methode <strong>Inclusief Herontwerp van Werk</strong> van UWV en Maastricht University helpt daarbij. Schrijf daarna op wat iemand echt moet kunnen, als concreet gedrag, en schrap eisen die er uit gewoonte staan, zoals een bepaalde opleiding of een competentie als "stressbestendigheid" zonder uitleg.</p>

<p>In de tekst zelf is de zin "iedereen is welkom" een mooi begin. Nog uitnodigender is vertellen wat je in elk geval regelt: je deelt de vragen vooraf, het gesprek kan ook online, de ruimte is toegankelijk voor rolstoelgebruikers, et cetera. Wees zo specifiek mogelijk, en laat weten dat je openstaat voor andere aanpassingen.</p>

<p>Tijdens de sollicitatiegesprekken beoordeel je alleen wat de functie echt vraagt. Stel iedereen dezelfde vragen, en spreek van tevoren met je collega's af waar jullie op letten. Zo voorkom je dat iemand wordt afgewezen om iets wat niets met het werk te maken heeft. Movisie beschrijft bijvoorbeeld een kandidaat die werd afgewezen als windmolenmonteur, omdat die stottert.</p>

<div class="kader kader-onderzoek"><div class="kader-label">Onderzoek</div><p>Uit onderzoek dat Movisie aanhaalt, blijkt dat beoordelaars een kandidaat met een beperking vaak wel geschikt vinden, maar diegene daarna toch niet altijd aannemen. Let daarom extra op het gesprek na het gesprek, waarin jullie samen besluiten. Een klik kan waardevol voelen, maar mensen klikken nu eenmaal sneller met iemand die op hen lijkt. Wees je daarvan bewust, en vraag elkaar: baseren we onze keuze op wat de functie vraagt, of op een gevoel?</p></div>

<p>Werven en selecteren op wat het werk echt vraagt, heet objectief of <em lang="en">skills-based</em> werven en selecteren. Is dat nieuw voor je? Movisie en SER Diversiteit in Bedrijf bieden er een gratis online training van een uur over. Werk je er al mee? Houd je kennis dan samen bij, bijvoorbeeld met een korte opfrissessie voor alle collega's die betrokken zijn bij het aantrekken van nieuwe collega's. En laat je tekst en procedure eens toetsen door ervaringsdeskundigen, bijvoorbeeld via het Loket van de Code Diversiteit & Inclusie of Voorall.</p>

<p>Freelancers vind je in de culturele sector vaak via via: in je eigen netwerk of dat van een collega. Dat is snel en vertrouwd. Maar wie er niet in zit, komt er moeilijk tussen, en voor sommige mensen met een beperking is netwerken zelf al een drempel. Zet een opdracht daarom ook eens open uit, net als een vacature: met een korte oproep op je eigen kanalen of via de freelance opdrachten op Werken voor Cultuur.</p>

<p class="opbrengst"><strong>Wat het oplevert:</strong> een bredere en diversere groep kandidaten. Een eerlijke kans voor wie uit een ander vakgebied komt, of voor wie veel ervaring opdeed buiten betaald werk, bijvoorbeeld met zorgen voor zichzelf of een ander, vrijwilligerswerk of een eigen project. En een keuze die je achteraf goed kunt uitleggen.</p>`,
        },
        {
          titel: 'Ik geef leiding aan een team, een productie of vrijwilligers',
          tekst: `<p>Als inclusief leider weet je ervoor te zorgen dat iedereen in je team zich thuis voelt en zichzelf kan zijn. Een belangrijke voorwaarde: iedereen voelt de ruimte om te praten over wat die nodig heeft om goed te kunnen werken. Want dan hoeft niemand de uitzondering te zijn, en hoeft niemand eerst een beperking te noemen om iets uit te leggen of te kunnen vragen.</p>

<p>Het begint vaak met een eenvoudige vraag bij de kennismaking: <em>hoe werk jij het prettigst?</em> Aan een nieuwe collega net zo goed als aan de freelancer voor drie weken, de vrijwilliger of het nieuwe bestuurslid. Wordt die vraag gewoon, dan komt hij vanzelf vaker terug: in de persoonlijke gesprekken die je al voert, en af en toe in het teamoverleg, als het gaat over hoe jullie samenwerken. Vertelt iemand je over een beperking of chronische ziekte, dan is luisteren het belangrijkste wat je kunt doen. Zonder aannames over wat iemand wel of niet kan, en met ruimte om samen uit te zoeken wat helpt. Als iemand niets deelt, is dat een keuze die net zoveel respect verdient als delen of vragen.</p>

<div class="kader kader-tip"><div class="kader-label">Tip</div><figure class="kader-foto"><img src="${module3Superkracht}" alt="Twee lachende teamleden achter de bar van een podium. Een man met bril tapt een biertje, een jonge vrouw slaat lachend een arm om hem heen. Op de achtergrond staat een collega bij de rekken met glazen." /><figcaption>Teamleden van Superkracht aan het werk. © Superkracht</figcaption></figure><p><strong>Superkracht</strong> verrijkt teams van festivals, evenementen, poppodia en theaters met jongvolwassenen met een licht verstandelijke beperking. Zij werken gelijkwaardig samen met de andere medewerkers en vrijwilligers. Verschillende Haagse festivals en podia werken al met Superkracht. Jij ook?</p></div>

<p>Heb je nieuw talent aan je weten te verbinden, dan wil je natuurlijk dat diegene blijft. Dat hangt onder andere af van de gewoontes in je team, en van jou als leidinggevende. Hoe inclusief je zelf overkomt, is lastig in te schatten: uit onderzoek blijkt dat maar zo'n 30 procent van de mensen dat goed kan. Inclusieve leiders vragen daarom actief om feedback, ook als dat ongemakkelijk is. Een goede vraag is: <em>wat maakt het hier makkelijk of juist lastig om te zeggen wat je nodig hebt?</em> Het antwoord zegt iets over jou, en vaak ook over de ongeschreven regels in je team. Wat is bij jullie "normaal"? Altijd bereikbaar zijn, snel schakelen, wijzigingen op het laatste moment? Door die regels hardop te bespreken, merk je snel voor wie ze goed werken en voor wie niet. En dat veel ervan ook anders kan.</p>

<p class="opbrengst"><strong>Wat het oplevert:</strong> collega's die zich thuis voelen en hun energie in het werk steken. Freelancers en vrijwilligers die graag terugkomen. En een team waarin niemand hoeft te raden wat een ander nodig heeft.</p>`,
        },
        {
          titel: 'Ik werk aan personeelsbeleid, of zit in de directie of het bestuur',
          tekst: `<p>"Niet iedereen moet alles doen, maar iedereen moet wel iets doen." Zo staat het in de Code Diversiteit & Inclusie. Tegelijk noemt de Code de intrinsieke motivatie en het commitment van de leiding een randvoorwaarde.</p>

<div class="kader kader-voorbeeld"><div class="kader-label">Voorbeeld</div><figure class="kader-foto"><img src="${module3Rijksmuseum}" alt="In een zaal van het Rijksmuseum, tussen middeleeuwse beelden en een groot schilderij, zit een jonge vrouw in een roze rolstoel met gekleurde stippen op de wielen. Ze lacht naar een medewerker met een Rijksmuseum-badge, die tegenover haar op de grond zit en ook lacht. Op de voorgrond ligt een zwarte hulphond met een paars hesje." /><figcaption>Foto: Rijksmuseum</figcaption></figure><p>Bij het <strong>Rijksmuseum</strong> groeide toegankelijkheid uit van project tot strategie. In 2017 kreeg het museum een manager toegankelijkheid, bij de afdeling Publiek & Educatie. Al snel bleek er meer nodig, van aanpassingen aan het gebouw tot bewustwording onder medewerkers. Sinds 2023 valt toegankelijkheid onder de directie, en komt er elk kwartaal een werkgroep met collega's uit verschillende afdelingen bij elkaar. De manager toegankelijkheid zegt in een artikel van de Code Diversiteit & Inclusie: <em>"Toegankelijkheid wordt niet door één persoon gerealiseerd, maar door een hele organisatie."</em></p></div>

<p>Als directie of bestuur geef je richting. Dat betekent: zelf uitdragen dat inclusie ertoe doet, er tijd en geld voor vrijmaken en concrete doelen stellen, zodat het niet afhangt van een enkele collega. Een goed begin is weten hoe inclusief de organisatie nu al is, bijvoorbeeld met de <strong>Werkvloerscan</strong> van de Code Diversiteit & Inclusie. De Governance Code Cultuur, de code voor goed bestuur en toezicht in de sector, vraagt raden van toezicht om te zorgen voor diversiteit in hun eigen samenstelling. Zitten er ook mensen met een beperking aan tafel?</p>

<p>Als HR zorg je ervoor dat goede bedoelingen ook in het beleid terechtkomen. Een mooie toets voor je personeelsbeleid: nodigt het iedereen uit om te bespreken wat die nodig heeft om goed te werken? Weet iemand die een aanpassing nodig heeft, bij wie die terecht kan en wat er daarna gebeurt? Wat regelen jullie als een collega een chronische ziekte of beperking krijgt, terwijl die al bij jullie werkt? En kan iedereen overal komen waar het werk gebeurt, ook achter de schermen? Toets je beleid ook aan de wet: werkgevers zijn verplicht om binnen redelijke grenzen te zorgen voor de aanpassingen die iemand met een beperking of chronische ziekte nodig heeft om het werk te doen. Een ervaringsdeskundige die meeleest, merkt vaak snel op wat er nog ontbreekt. Voorbeelden en advies vind je bij De Normaalste Zaak en het Werkcentrum Haaglanden.</p>

<p class="opbrengst"><strong>Wat het oplevert:</strong> mensen die zich welkom en veilig voelen, en daardoor blijven. Minder tijd en geld kwijt aan steeds opnieuw werven. En een organisatie die waarmaakt wat ze over inclusie zegt, tegenover medewerkers, fondsen en publiek.</p>`,
        },
      ],
      afsluiter: 'Een nieuwe collega merkt al snel of de vacature, de eerste werkdag en het personeelsbeleid hetzelfde verhaal vertellen. Lees dus ook eens wat er voor je collega\'s in de andere rollen staat.',
    },

    voorbeeld: {
      titel: 'Een voorbeeld dat de norm verlegt: Ramps on the Moon',
      foto: {
        src: module3Graeae,
        alt: 'Jonge spelers van Graeae Young Company op een podium in paars licht, in zwarte T-shirts. In het midden zit een jonge vrouw in een elektrische rolstoel met gespreide armen, om haar heen dansen en zingen de anderen, onder wie nog twee spelers in een rolstoel. Achter hen hangt een spandoek met de titel The Festival of Rights, tussen kleurrijke decorborden met woorden als school, joy, library, park en family.',
        bijschrift: 'Graeae Young Company in The Festival of Rights. © Graeae Theatre Company',
      },
      quote: 'Wat heb je nodig om je beste werk te maken?',
      alineas: [
        'Het begon met één voorstelling. Het New Wolsey Theatre in Ipswich maakte samen met Graeae, een Brits gezelschap dat dove en neurodivergente makers en makers met een beperking centraal zet, een productie die langs Engelse theaters reisde. Zes theaters besloten om samen verder te gaan, met Graeae als partner. Ze maakten elk jaar een grote gezamenlijke voorstelling met een gemengde cast: dove en horende spelers, met en zonder beperking. Maar mooie voorstellingen waren niet genoeg. De hele organisatie moest veranderen, ook achter de schermen en op kantoor. Ze noemden het Ramps on the Moon.',
        'Toegankelijkheid kwam vast op de agenda van elk overleg en op de productiebegroting. En de theaters creëerden nieuwe, betaalde functies voor mensen met een beperking: <em lang="en">Agents for Change</em>. Hun taak was niet om zelf alles te veranderen, maar om collega\'s en leidinggevenden te helpen de verandering te maken. De <em lang="en">agent for change</em> van het New Wolsey raadt bijvoorbeeld aan om elk repetitieproces te beginnen met één vraag, aan iedereen: <em>wat heb je nodig om je beste werk te maken?</em> De theaters wisselden voortdurend uit wat wel en niet werkte, en deelden zelfs talent voor castings. Volgens de theaters waren de <em lang="en">agents</em> de sleutel tot blijvende verandering. Ook nu de gezamenlijke subsidie is afgelopen, werken ze er elk op hun eigen manier mee door.',
        'Bij Leeds Playhouse, een van de zes theaters, zegt inmiddels 30 procent van de medewerkers doof te zijn of een beperking te hebben. Hoeveel van hen er al werkten voordat Ramps on the Moon begon, en hoeveel er nieuw bij kwamen, is niet duidelijk. Maar een theater waar zoveel mensen open zijn over hun beperking, is een theater dat daar ruimte voor biedt.',
      ],
    },

    kostenSectie: {
      titel: 'Wat het kost, en waar het vandaan komt',
      intro: 'Eerlijk is eerlijk: inclusief werkgeverschap vraagt tijd, aandacht en soms geld. En vooral de wil om het echt te doen. Wat het precies kost, hangt vooral af van de aanpassing die nodig is. Veel aanpassingen, zoals flexibele werktijden of thuiswerken, kosten niets, schrijft de Britse arbeidsadviesdienst Acas. Andere vragen wel een investering, bijvoorbeeld in hulpmiddelen. En goede begeleiding vraagt tijd. De kosten zitten in vier dingen, en voor een deel ervan bestaan regelingen.',
      kosten: [
        { titel: 'Tijd', tekst: 'Samen met collega\'s een vacature voorbereiden, gesprekken over hoe iemand het prettigst werkt, afspraken vastleggen en bijhouden, en iemand goed inwerken.' },
        { titel: 'Aanpassingen', tekst: 'Software die voorleest of spraak omzet in tekst, een aangepaste werkplek, een tolk bij overleg. Veel daarvan wordt vergoed, zie hieronder.' },
        { titel: 'Mensen van buiten', tekst: 'Een jobcoach, een training voor wie werft of leidinggeeft, en ervaringsdeskundigen die je betaalt om je procedure of je beleid te toetsen.' },
        { titel: 'Keuzes die geld kosten', tekst: 'Een rustige werkplek neemt ruimte in. En op een lange dag is soms een extra persoon nodig.' },
      ],
      waarVandaan: [],
      waarVandaanUitklap: {
        titel: 'Waar komt het geld vandaan?',
        alineas: [
          'Veel aanpassingen betaalt het <strong>UWV</strong>. Bijvoorbeeld hulpmiddelen en werkplekaanpassingen, een jobcoach, en tolkuren voor dove en slechthorende werkenden tot 15 procent van de werkuren (ook voor zelfstandigen). Staat iemand in het doelgroepregister van de banenafspraak, dan zijn er ook regelingen voor de loonkosten en het risico op ziekte. In de regio Den Haag helpt het <strong>Werkcentrum Haaglanden</strong> werkgevers kosteloos op weg, dus je hoeft niet alles zelf uit te zoeken. De rest kan vaak een plek krijgen in wat er al is: personeelsbudget, opleidingsbudget, of een post in je projectbegroting.',
          'Voor freelancers en vrijwilligers zijn er minder regelingen. Spreek daarom samen af wat jij als opdrachtgever regelt, en wat iemand zelf aanvraagt. Een dove freelancer kan bijvoorbeeld zelf tolkuren aanvragen bij het UWV.',
          'Zet daar ook tegenover wat het oplevert: nieuwe perspectieven op de werkvloer, en mensen die goed kunnen werken en blijven. Dat scheelt steeds opnieuw werven en inwerken, tijd en geld die je liever in ander werk steekt.',
        ],
      },
    },

    diversiteitSectie: null,

    lessenSectie: {
      titel: 'Dit lukt alleen samen',
      intro: 'Inclusief werkgeverschap is samenwerken:',
      punten: [
        {
          titel: 'Met de mensen om wie het gaat',
          tekst: 'Mensen met een beperking weten zelf het best wat een vacature, een werkplek of een planning toegankelijk maakt. Betrek hen, en betaal ervaringsdeskundigen van buiten voor hun tijd. Movisie maakte een beslisboom voor een passende vergoeding.',
        },
        {
          titel: 'Met andere organisaties',
          tekst: 'Veel collega-instellingen, belangenorganisaties en kennisinstituten delen hun ervaring graag. In Den Haag is InCultuur een goede plek om te beginnen: hier delen cultuurprofessionals en ervaringsdeskundigen kennis en ervaringen, tijdens bijeenkomsten en in de app. Meer adressen vind je in de bronnen onderaan.',
        },
        {
          titel: 'Met je collega\'s',
          tekst: 'Een nieuwe collega merkt al snel of de vacature, de eerste werkdag en het personeelsbeleid hetzelfde verhaal vertellen. Dat lukt alleen als wie werft, wie leidinggeeft en wie het beleid maakt, elkaar opzoeken. Zet inclusie daarom vast op de agenda van een overleg waar jullie elkaar al treffen. En lees gerust ook wat hierboven voor je collega\'s staat.',
        },
      ],
    },

    verderSectie: {
      titel: 'Van hier verder',
      intro: 'Je bent al begonnen, hier in de Boost. Drie manieren om door te gaan, van klein naar groot:',
      punten: [
        'Maak je eigen <em lang="en">access rider</em>, en nodig je team uit om hetzelfde te doen. De Britse organisatie Unlimited heeft er een handige (Engelstalige) gids voor.',
        'Nodig een ervaringsdeskundige uit bij jullie teamoverleg of een andere vaste vergadering, bijvoorbeeld via Voorall.',
        'Wil je het in de hele organisatie aanpakken? Het stappenplan van de Code Diversiteit & Inclusie helpt je daarbij, van programma en publiek tot personeel en partners. Het begint met de vraag hoe inclusief jullie nu al zijn.',
      ],
    },

    denkVraag: 'Je kunt niet alles voor iedereen regelen, en dat hoeft ook niet. Belangrijk is wel dat je bewust kiest, weet wat je keuzes voor anderen betekenen, in contact blijft met de mensen om wie het gaat, en helder communiceert. Waarom vind jij dit belangrijk? En welk verschil kun jij maken, of je nu werft, leidinggeeft of beleid maakt?',
  },

  reflectie: {
    intro: 'Kies iets uit je eigen werk: een vacature of oproep, de kennismaking met een nieuwe collega, een regel uit jullie personeelsbeleid, of een vergadering van directie of bestuur.',
    vragen: [
      {
        id: 'gemaakt-voor',
        vraag: 'Voor wie is dit gemaakt?',
        toelichting: 'Denk aan wat iemand moet kunnen om mee te doen: snel reageren, lang praten, \'s avonds werken, veel tegelijk doen. Van de twaalf diversiteitsfactoren van Movisie tellen hier vooral: beperking en chronische ziekte, leeftijd, taal en geletterdheid, opleiding en sociaaleconomische situatie.',
        placeholder: 'Beschrijf voor wie je dit hebt gemaakt...',
      },
      {
        id: 'niet-meedoen',
        vraag: 'Wie kon hier niet aan meedoen, en waarom niet?',
        toelichting: 'Noem minstens twee groepen, en zeg er telkens bij wat dat veroorzaakte. Denk aan de zes beperkingen: fysiek en motorisch, zintuiglijk, verstandelijk, cognitief en neurodivergent, psychisch en mentaal, en chronische ziekte en energiebeperking. Een paar manieren om erachter te komen: laat een ervaringsdeskundige je laatste vacature of je personeelsbeleid lezen, vraag bij de volgende kennismaking hoe iemand het prettigst werkt, of doe de Werkvloerscan.',
        placeholder: 'Bijvoorbeeld: in de vacature stond "stressbestendig" zonder uitleg, en dat kan mensen met een hersenaandoening of psychische kwetsbaarheid afschrikken...',
      },
      {
        id: 'veranderen',
        vraag: 'Wat zou je veranderen om het toegankelijker en inclusiever te maken?',
        toelichting: 'Kies een of meer veranderingen die bij jouw werk passen. Regel je iets voor iemand persoonlijk, of voor de hele organisatie?',
        placeholder: 'Beschrijf welke verandering je zou willen doorvoeren...',
        voorbeeldenBlok: {
          intro: 'Voorbeelden, van klein tot ingrijpend. Geen menu, wat jij bedenkt mag kleiner, groter of heel anders zijn.',
          groepen: [
            {
              titel: 'Voor iemand persoonlijk',
              items: [
                'een kandidaat die daarom vraagt het sollicitatiegesprek online aanbieden',
                'bij de kennismaking met een freelancer vragen hoe die het prettigst werkt, en het antwoord meenemen naar de volgende productie',
                'een nieuw bestuurslid vragen wat die nodig heeft om goed mee te kunnen doen aan de vergaderingen',
              ],
            },
            {
              titel: 'Voor de hele organisatie',
              items: [
                'in elke vacature en oproep vertellen wat je standaard regelt, zoals de vragen vooraf delen en een gesprek dat ook online kan',
                'het personeelsbeleid laten meelezen door een ervaringsdeskundige, en diens feedback echt gebruiken',
                'bij de volgende vacature in het bestuur of de raad van toezicht actief zoeken naar mensen met een beperking',
              ],
            },
          ],
        },
      },
    ],
  },

  actieOpdracht: {
    prefix: 'Bij onze volgende activiteit wil ik',
    placeholder: 'bijv: samen met twee collega\'s bepalen wat onze volgende vacature echt vraagt, voordat we de tekst schrijven',
    voorbeelden: [
      'samen met twee collega\'s bepalen wat onze volgende vacature echt vraagt, voordat we de tekst schrijven',
      'bij de kennismaking met iedereen in de nieuwe productie vragen hoe die het prettigst werkt',
      'de Werkvloerscan op de agenda van het volgende directie- of bestuursoverleg zetten',
    ],
  },

  bronnen: {
    intro: 'De basis onder deze module, en adressen voor verdieping en praktische ondersteuning.',
    groepen: [
      {
        titel: 'Handig om mee te beginnen',
        items: [
          { titel: 'Meten hoe inclusief en veilig je werkplek voelt', bron: 'Werkvloerscan, Code Diversiteit & Inclusie', url: 'https://codedi.nl/scans/werkvloerscan' },
          { titel: 'Je eigen access rider maken, zodat je niet steeds opnieuw hoeft uit te leggen wat je nodig hebt', bron: 'Unlimited', url: 'https://weareunlimited.org.uk/resource/creating-your-own-access-rider/' },
          { titel: 'Gratis online training van een uur over objectief werven en selecteren', bron: 'Movisie en SER Diversiteit in Bedrijf', url: 'https://www.movisie.nl/training/online-training-nieuwe-werven-selecteren' },
          { titel: 'Kosteloos advies over personeel en regelingen in de regio Den Haag', bron: 'Werkcentrum Haaglanden', url: 'https://www.werkcentrumhaaglanden.nl/' },
          { titel: 'Vergoedingen voor werkplekaanpassingen, een jobcoach en meer', bron: 'Regelingen voor werkgevers, UWV', url: 'https://www.uwv.nl/nl/voordelen-regelingen-werkgevers' },
          { titel: 'Experts en ervaringsdeskundigen zoeken en benaderen', bron: 'Het Loket van Code Diversiteit & Inclusie', url: 'https://codedi.nl/loket' },
          { titel: 'Ervaringsdeskundigen in Den Haag', bron: 'Voorall', url: 'https://voorall.nl/' },
          { titel: 'Werving en selectie inclusief maken', bron: 'Werken voor Cultuur', url: 'https://werkenvoorcultuur.nl/artikelen/hoe-maak-je-werving-en-selectie-echt-inclusief/' },
          { titel: 'Een netwerk van inclusieve werkgevers', bron: 'De Normaalste Zaak', url: 'https://www.denormaalstezaak.nl/kennisplatform-inclusief-werkgeven/inclusief-werkgeven/' },
        ],
      },
      {
        titel: 'Waar deze tekst op is gebaseerd',
        items: [
          { titel: 'Hoeveel werkenden een chronische ziekte of beperking hebben, en hoe werkgevers dat inschatten', bron: 'Ipsos I&O voor de Samenwerkende Gezondheidsfondsen', url: 'https://www.gezondheidsfondsen.nl/wp-content/uploads/sites/3/2025/09/Ipsos-IO-Onderzoeksrapport-SGFKVL_2024.pdf' },
          { titel: 'Hoe vaak mensen in de muziekwereld een niet-zichtbare beperking voor zich houden', bron: 'Onderzoek met steun van Arts Council England, via DJ Mag', url: 'https://djmag.com/news/uk-music-industry-workers-non-visible-disabilities-fear-disclosing-their-condition-new-study-finds' },
          { titel: 'Hoe zwaar het is om een beperking op het werk voor je te houden', bron: 'Work and Invisible Disabilities, Norstedt, Scandinavian Journal of Disability Research', url: 'https://sjdr.se/articles/10.16993/sjdr.550' },
          { titel: 'Waarom mensen wel of niet vertellen over een chronische ziekte', bron: 'Gignac e.a., Journal of Occupational Rehabilitation', url: 'https://link.springer.com/article/10.1007/s10926-025-10326-y' },
          { titel: 'Wat theaters concreet veranderen, van access riders tot planningen', bron: 'A Framework for Anti-Ableist Organisations, Ramps on the Moon', url: 'https://rampsonthemoon.co.uk/wp-content/uploads/2025/06/Ramps-on-the-Moon-Anti-Ableist-Framework-2.pdf' },
          { titel: 'Snelheid en beschikbaarheid als maatstaf voor talent', bron: 'Neurodivergentie is breder dan je denkt, Code Diversiteit & Inclusie', url: 'https://codedi.nl/neurodivergentie-is-breder-dan-je-denkt-een-pleidooi-voor-radicale-inclusie' },
          { titel: 'Hoe een groep theaters de hele organisatie veranderde', bron: 'Ramps on the Moon, Agents for Change', url: 'https://rampsonthemoon.co.uk/agents-for-change-2/' },
          { titel: 'Voorbeeld van verandering bij Leeds Playhouse', bron: 'Leeds Playhouse', url: 'https://www.leedsplayhouse.org.uk/about-us/our-commitment/ramps-on-the-moon/' },
          { titel: 'Iedereen doet iets, en de leiding als randvoorwaarde', bron: 'Code Diversiteit & Inclusie', url: 'https://assets.code-di.prod.verveagency.com/assets/codedi_160922_def_toegankelijk.pdf' },
          { titel: 'Hoe goed mensen inschatten of anderen hen inclusief vinden', bron: 'Inclusive leaders don\'t just give feedback, they ask for it, UNSW', url: 'https://www.unsw.edu.au/newsroom/news/2020/07/inclusive-leaders-dont-just-give-feedback--they-ask-for-it-' },
          { titel: 'Deskundigheid, diversiteit en onafhankelijkheid in de raad van toezicht', bron: 'Governance Code Cultuur, principe 8', url: 'https://www.cultuur-ondernemen.nl/governance-code-cultuur/principe/principe-8-samenstelling-raad-van-toezicht' },
          { titel: 'De vraag aan het begin van elke repetitie bij Ramps on the Moon', bron: 'Drama & Theatre', url: 'https://www.dramaandtheatre.co.uk/features/article/houston-we-have-a-problem-ramps-on-the-moon-s-mission-for-representation' },
          { titel: 'Voorbeelden uit een access rider', bron: 'Creating an access rider, Unlimited', url: 'https://weareunlimited.org.uk/wp-content/uploads/2022/05/Unlimited-Access-Rider-word-version-25.05.2228.pdf' },
          { titel: 'Woorden als "stressbestendig" in vacatures', bron: 'Zet alle hersenen aan het werk, Hersenstichting', url: 'https://www.zetallehersenenaanhetwerk.nl/aan-de-slag/inclusieve-vacatures/' },
          { titel: 'Werk anders verdelen, zodat het past bij wat mensen kunnen', bron: 'Inclusief Herontwerp van Werk, UWV', url: 'https://www.uwv.nl/nl/publicaties/kennis/2020/inclusief-herontwerp-van-werk-2-0' },
          { titel: 'Waarom werkgevers mensen met een arbeidsbeperking wel of niet aannemen', bron: 'Arbeidsmarkt in kaart: werkgevers, SCP', url: 'https://digitaal.scp.nl/arbeidsmarkt-in-kaart-werkgevers-editie-4/nemen-werkgevers-mensen-met-een-arbeidsbeperking-in-dienst/' },
          { titel: 'Wat aanpassingen op het werk kosten', bron: 'Disability myth-busting, Acas', url: 'https://www.acas.org.uk/disability-myth-busting-reasonable-adjustments' },
          { titel: 'Een goed gevoel en de klik in het sollicitatiegesprek', bron: 'Werken voor Cultuur', url: 'https://werkenvoorcultuur.nl/artikelen/objectief-kandidaten-selecteren/' },
          { titel: 'Werk vinden via je netwerk in de culturele sector', bron: 'Cultuurmonitor, Boekmanstichting', url: 'https://www.cultuurmonitor.nl/thema/beroepspraktijk/' },
          { titel: 'Hoe freelancers in kunst en cultuur aan werk komen', bron: 'Creative and Cultural Freelancers Study, Arts Council England (2024)', url: 'https://www.artscouncil.org.uk/sites/default/files/2024-10/Creative%20and%20Cultural%20Freelancers%20report%20LP%20%281%29.pdf' },
          { titel: 'Objectief werven en discriminatie op grond van beperking', bron: 'Movisie', url: 'https://www.movisie.nl/artikel/objectief-werven-selecteren-om-discriminatie-grond-beperking-te-verminderen-hoe-werkt-dat' },
          { titel: 'Divers talent werven en behouden, met voorbeelden uit de sector', bron: 'Handreiking culturele sector, SER Diversiteit in Bedrijf', url: 'https://www.ser.nl/-/media/ser/downloads/thema/diversiteitinbedrijf/publicaties/handreiking-culturele-sector.pdf' },
          { titel: 'Van project naar strategie', bron: 'Toegankelijkheid in het Rijksmuseum, Code Diversiteit & Inclusie', url: 'https://codedi.nl/toegankelijkheid-in-het-rijksmuseum-van-project-naar-strategie' },
          { titel: 'Aanpassingen op het werk', bron: 'Wet gelijke behandeling op grond van handicap of chronische ziekte', url: 'https://wetten.overheid.nl/BWBR0014915' },
          { titel: 'Een passende vergoeding voor ervaringsdeskundigen', bron: 'Gelijke waardering, passende vergoeding, Movisie', url: 'https://www.movisie.nl/publicatie/gelijke-waardering-passende-vergoeding-kracht-ervaringsdeskundigheid' },
          { titel: 'Het stappenplan langs programma, publiek, personeel en partners', bron: 'Code Diversiteit & Inclusie', url: 'https://codedi.nl/stappenplan' },
        ],
      },
      {
        titel: 'Zo doen anderen het',
        items: [
          { titel: 'Theater met dove en neurodivergente makers en makers met een beperking centraal', bron: 'Graeae', url: 'https://graeae.org/' },
          { titel: 'Vrijwilligers met een beperking in de teams van festivals en podia', bron: 'Superkracht', url: 'https://superkracht.club/over/' },
          { titel: 'Dichtbij, het eerste inclusieve dansgezelschap van Nederland', bron: 'Misiconi Dance Company', url: 'https://misiconi.nl/' },
          { titel: 'Talentontwikkeling voor dove, gehandicapte en neurodivergente makers', bron: 'Candoco Dance Company', url: 'https://candoco.co.uk/' },
        ],
      },
      {
        titel: 'Vacatures en werkzoekenden bereiken',
        items: [
          { titel: 'Tolkuren voor werk, ook voor zelfstandigen', bron: 'UWV', url: 'https://www.uwv.nl/particulieren/voorzieningen/tolkvoorziening/detail/tolkvoorziening-voor-werk-in-loondienst-of-zelfstandige/extra-tolkuren-aanvragen-voor-werk' },
          { titel: 'Begeleiding naar werk en advies voor werkgevers, vanuit Den Haag', bron: 'SWOM', url: 'https://swom.nl/werkgevers' },
          { titel: 'Jong talent met een chronische ziekte', bron: 'Emma at Work', url: 'https://emma-at-work.nl/organisaties' },
          { titel: 'Een brede vacaturebank voor maatschappelijke organisaties', bron: 'OneWorld', url: 'https://www.oneworld.nl/vacaturebank/vacatureoverzicht/' },
          { titel: 'Vacatures delen met werkzoekenden met een beperking', bron: 'Onbeperkt aan de Slag', url: 'https://onbeperktaandeslag.nl/werkgever/' },
          { titel: 'Een freelance opdracht openbaar maken', bron: 'Freelance opdrachten, Werken voor Cultuur', url: 'https://werkenvoorcultuur.nl/freelance-opdrachten/' },
        ],
      },
    ],
  },
}
