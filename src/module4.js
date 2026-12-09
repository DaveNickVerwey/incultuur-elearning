// Module 4 - Makers van mogelijkheden
// Content: InCultuur Boost - versie 26, 20 oktober 2026
// Doelgroep: productie, techniek, beheer, facilitair, bhv

import batterseaRustruimte from './assets/module4/module4-battersea-rustruimte.webp'
import batterseaHellingbaan from './assets/module4/module4-battersea-hellingbaan.webp'
import parkvillaZaal from './assets/module4/module4-parkvilla.webp'
import verzetsmuseumPlattegrond from './assets/module4/module4-verzetsmuseum.webp'
import mindTheDifference from './assets/module4/module4-mindthedifference.webp'

export const module4 = {
  nr: 4,
  titel: 'Makers van mogelijkheden',
  subtitel: 'Erbij kunnen, meedoen en veilig weg',
  doelgroep: 'Voor iedereen in productie, techniek, beheer en facilitair, en in de bedrijfshulpverlening (bhv). Of je nu werkt in een eigen gebouw, een tijdelijke ruimte, een gastlocatie of in de openlucht.',
  duur: '20-25 min',

  intro: {
    hero: {
      titel: 'Werkt het ook echt, voor iedereen?',
      vragen: [
        'Kan iedereen binnenkomen?',
        'Kan iedereen meedoen, van begin tot eind?',
        'En is er een uitweg, als je even rust nodig hebt of als het alarm gaat?',
      ],
    },
    tijdsindicatie: 'Ongeveer 20 tot 25 minuten. Zo\'n 13 minuten lezen, de rest is voor je reflectie en je actie. Dat is een richtlijn, geen norm: neem vooral meer tijd of stop tussendoor. Je kunt later verder waar je gebleven was.',

    subStapFotos: [
      null, // sub-stap 1: nog geen foto
      null, // sub-stap 2: komt Battersea foto
      null, // sub-stap 3
      null, // sub-stap 4
    ],

    secties: [
      {
        titel: 'Jij maakt het waar',
        alineas: [
          'Deze module gaat over het moment dat de deuren opengaan, en over alles wat daarvoor nodig is. We schrijven vaak bezoeker, maar lees gerust ook lezer, kijker, luisteraar, deelnemer, collega of artiest.',
          'Een maker bedenkt een productie waarin iedereen kan meedoen, een marketeer vertelt wat er is geregeld, een HR-adviseur waakt over een inclusieve werkvloer. Maar of het op de dag zelf werkt, hangt onder andere af van de planning, de techniek en de inrichting. En op die punten heb jij invloed.',
          'Toegankelijkheid is ook belangrijk voor collega\'s, artiesten en vrijwilligers. De theaters uit het voorbeeld van Module 3 merkten dat ze voor hun publiek steeds meer hadden geregeld, maar voor hun eigen mensen nog niet.',
          // Onderzoekskader
          '<div class="kader kader-onderzoek"><div class="kader-label">Onderzoek</div><p>In een Britse peiling noemen muzikanten met een beperking drempels zoals kleedkamers boven aan een steile trap, liften die eigenlijk gemaakt zijn voor apparatuur, en het ontbreken van informatie over de soundcheck en de speeltijden. Hun belangrijkste advies aan organisatoren is eenvoudig: vraag iedereen van tevoren wat die nodig heeft, net zoals je naar dieetwensen vraagt. En houd je daarna aan wat je hebt afgesproken.</p></div>',
        ],
      },
      null, // bewust leeg (zelfde structuur als Module 2)
      {
        titel: 'Kies wat bij jouw werk past',
        alineas: [
          'Hieronder staan drie routes, één per rol. Kies wat bij jouw werk past. De andere routes kun je overslaan, of later nog lezen.',
        ],
      },
    ],

    disciplineUitklap: {
      titel: 'Wat is jouw rol?',
      subtitel: 'Klik op je rol voor het stuk dat het meest bij jouw werk past. Alle blokken blijven bereikbaar, dus lees ze allemaal als je dat wilt.',
      items: [
        {
          titel: 'Ik plan of produceer',
          tekst: `<figure class="kader-foto"><img src="${mindTheDifference}" alt="Een evenementenruimte klaar voor de bijeenkomst Mind the Difference. Op een laag podium staan twee barkrukken en een spreekgestoelte van gestapelde kratten. Op de muur erachter wordt de welkomstdia geprojecteerd, met daarboven de live tekst van de spreker om mee te lezen. In de zaal staan statafels, gewone stoelen en krukken door elkaar, en roze en paars licht schijnt tegen de pilaren." /><figcaption>Klaar voor de bezoekers bij <span lang="en">Mind the Difference</span>: meelezen met de spreker op het scherm, en stoelen, krukken en statafels door elkaar.</figcaption></figure><p>Wanneer heb jij het met je collega's over toegankelijkheid? Bij de eerste plannen, tijdens de opbouw, of als iemand er op de dag zelf om vraagt? Elk moment biedt eigen kansen. Neem je het mee bij de start, dan heb je de meeste keuze en voorkom je onnodige kosten achteraf. Tegelijk kun je niet alles van tevoren bedenken, dus houd ruimte om ter plekke te improviseren. Een extra overleg is daarvoor vaak niet nodig: toegankelijkheid kan een vast punt zijn in de voorbereidingen, op de begroting en tijdens de evaluatie.</p>

<div class="kader kader-tip"><div class="kader-label">Tip</div><p>Laat ervaringsdeskundigen meedenken over je plannen en je productie testen. Testen kan het best na de opbouw en voordat de deuren opengaan, dan is er nog tijd om dingen aan te passen. In Den Haag kan dat kosteloos via Voorall. Neem ruim van tevoren contact op.</p></div>

<p><strong>Begin bij het begin.</strong> Hoe komen bezoekers eigenlijk op jouw locatie? Is er een parkeerplek of een plek om uit te stappen dicht bij de ingang? En kun je er goed komen vanaf de bus, de tram of de pendelbus? Op een festivalterrein hoort daar ook ruimte bij voor aangepaste fietsen. Eenmaal binnen gaat het om een goede plek. En wat een goede plek is, verschilt per persoon. Voor de een is dat een rolstoelplek vooraan of juist tussen de rest van het publiek op een verhoging. Voor de ander een plek met goed zicht op de tolk of de ondertiteling, of dicht bij de uitgang. En zorg overal voor ruimte voor wie meekomt.</p>

<p>Voor veel producties werk je samen met andere organisaties: je werkt op een gastlocatie, huurt een zaal of ontvangt zelf een gezelschap of een reizende tentoonstelling. Zet toegankelijkheid op de agenda van het eerste overleg. Wat is er al, wat moet er geregeld of gehuurd worden, en wie betaalt wat?</p>

<p>Een handige checklist is de Routekaart toegankelijke festivals van de Coalitie voor Inclusie. Die is geschreven voor festivals en zet per fase op een rij wat er geregeld moet zijn. Ook voor andere evenementen en locaties is het een goede inspiratiebron. Veel is te huur, zoals rijplaten en een mobiele ringleiding. Er bestaan zelfs mobiele toiletten met een tillift. Leg de afspraken vast, bijvoorbeeld in de technische rider of het draaiboek.</p>

<div class="kader kader-voorbeeld"><div class="kader-label">Voorbeeld</div><p>Een Rotterdams festival dat op verschillende locaties in de stad speelt, liet die onderzoeken op toegankelijkheid. Een van de adviezen was eenvoudig: zet op de website per locatie welke voorzieningen er wel en niet zijn, met een e-mailadres voor vragen. Bezoekers mailden, en meestal bleek de oplossing simpel, zoals iets eerder de zaal in mogen. Andere adviezen uit het onderzoek waren een prikkelarme ruimte en menukaarten aan de bar waarop je kunt aanwijzen wat je wilt bestellen. En de crew kreeg uitleg over het keycord met zonnebloemen, dat mensen met een onzichtbare beperking kunnen dragen.</p></div>

<p>Afspraken over toegankelijkheid werken pas als iedereen die op de dag zelf werkt, ze kent. Ook invallers, vrijwilligers en beveiligers bijvoorbeeld. Wat collega's bij de ontvangst kunnen doen om bezoekers welkom te heten, lees je in Module 2.</p>

<div class="kader kader-tip"><div class="kader-label">Tip</div><p>Zet in één overzicht wat iedereen moet weten. Bijvoorbeeld waar de lift, het toegankelijke toilet en de rustige plek zijn, hoe je naar buiten komt als je hulp nodig hebt, wie het aanspreekpunt is en wat er is afgesproken met bezoekers of makers. De gratis tool Communiceren over toegankelijkheid uit Module 2 is bedoeld om bezoekers te informeren over je locatie, maar is ook handig als vertrekpunt voor je crew. Deel het overzicht op meerdere manieren: op papier, digitaal en in een live briefing bijvoorbeeld.</p></div>

<p class="opbrengst"><strong>Wat het oplevert:</strong> voor jou minder haastwerk op de dag zelf, en minder kosten achteraf. Collega's, vrijwilligers en artiesten die goed voorbereid aan de slag gaan. En bezoekers die vooraf weten waar ze aan toe zijn en zich welkom voelen. Volgens Voorall groeit bovendien de waardering voor je activiteit, en reist het goede nieuws snel.</p>`,
        },
        {
          titel: 'Ik werk met licht, geluid of beeld',
          tekst: `<p>In licht, geluid en beeld maak je keuzes die bepalen wie een voorstelling, tentoonstelling, concert of film kan volgen en meebeleven, ook bij een livestream thuis. Veel daarvan lijkt vanzelfsprekend, maar kan ook anders.</p>

<p>Of er een tolk Nederlandse Gebarentaal, boventitels of audiodescriptie komen, beslissen meestal de makers of curatoren, met de programmering of de producent. Maar of het voor het publiek ook werkt, hangt mede af van de techniek: een ringleiding die aanstaat als de deuren opengaan, een tolk die goed belicht is, en goed leesbare boven- of ondertitels.</p>

<p>Een tolk, titels of audiodescriptie werken alleen goed met voorbereiding: zenders, koptelefoons, schermen en een repetitie met de tolk of beschrijver. Praat daarom vroeg mee, en vraag ervaringsdeskundigen welke vorm het beste werkt. Ook bij dans kan veel: bij <em>Giselle</em> van Het Nationale Ballet vertelde een audiobeschrijver live wat er op het podium gebeurde. Blinde en slechtziende bezoekers konden dat volgen via een koptelefoon, vanaf elke plek in de zaal.</p>

<div class="kader kader-voorbeeld"><div class="kader-label">Voorbeeld</div><p>Op het festival Sencity is muziek meer dan geluid: de nummers worden omgezet in licht, trillingen in de vloer, wind, smaak en geur. <em lang="en">Deaf performers</em> vertolken ze in gebarentaal. Het festival begon in 2003 in Nederland en wordt gemaakt door en voor mensen die doof of slechthorend zijn. Zo is toegankelijkheid een deel van de artistieke beleving.</p></div>

<p>Met licht en geluid kun je veel doen voor wie snel overprikkeld raakt: het zaallicht laag aan laten, harde geluiden dempen of flitsen weglaten. Zulke aanpassingen blijken vaak prettig voor veel meer mensen, zoals gezinnen met jonge kinderen, ouderen, mensen met dementie en wie voor het eerst komt. Soms botsen behoeften. Wat past, kies je per voorstelling, vertoning of tentoonstelling, samen met de makers en ervaringsdeskundigen.</p>

<p>Wie licht en geluid ontwerpt of bedient, weet waar de felle en harde momenten zitten. Veel mensen vinden het fijn om dat vooraf te weten, zeker als er knallen, flitsen, een stroboscoop of laser in zit. En voor sommige mensen, bijvoorbeeld met epilepsie, is het meer dan fijn om te weten. Geef die momenten door aan je collega's van marketing en kaartverkoop. Sommige theaters maken er een prikkelwijzer van: een kort overzicht dat bezoekers vooraf kunnen lezen. Vertel het ook als er niets knalt of flitst.</p>

<div class="kader kader-voorbeeld"><div class="kader-label">Voorbeeld</div><figure class="kader-foto"><img src="${parkvillaZaal}" alt="De lege theaterzaal van Parkvilla, gezien vanaf het podium: oplopende rijen rode stoelen met een trap in het midden en een houten dakconstructie. Links op het podium staat een vleugel, rechts een microfoon op een standaard." /><figcaption>De theaterzaal van Parkvilla in Alphen aan den Rijn. Foto: Parkvilla, via Rodi</figcaption></figure><p>Bij Parkvilla in Alphen aan den Rijn kwam het idee voor prikkelarme films van een vrijwillige filmoperateur. Na een beroerte hield hij het zelf vaak niet vol tot de pauze. Sinds 2026 vertoont Parkvilla zulke films. Het zaallicht gaat niet helemaal uit, het volume is lager en er zijn geen trailers. De zaal zit hooguit voor twee derde vol, in de foyer speelt geen muziek, en je mag tussendoor even naar buiten.</p></div>

<p>Neem toegankelijkheid meteen mee in de technische check die je toch al doet. En nodig vooral af en toe een ervaringsdeskundige uit bij de doorloop, de generale of de opbouw. Wat je dan nog kunt aanpassen, los je meteen op. Ontbreekt er iets groters, zoals een ringleiding of een scherm voor boventitels? Zet het op de lijst voor de volgende productie, zodat het een plek krijgt in de planning en de begroting.</p>

<div class="kader kader-tip"><div class="kader-label">Tip</div><p>Een voorbeeld nodig voor je technische rider of draaiboek? De theaters uit Module 3 maakten een lijst met wat elke speelplek minimaal moet regelen, voor publiek en spelers. Die lijst vind je in de bronnen.</p></div>

<p class="opbrengst"><strong>Wat het oplevert:</strong> minder verrassingen op het moment zelf, omdat vooraf duidelijk is wat er nodig is. Makers, artiesten en collega's die erop kunnen rekenen dat de techniek klopt. En publiek dat vooraf weet wat het kan verwachten, en met een goed gevoel en veilig weer naar huis gaat.</p>`,
        },
        {
          titel: 'Ik zorg voor het gebouw, het terrein of de veiligheid',
          tekst: `<p>Of iemand zelfstandig binnenkomt, de weg vindt en weer veilig vertrekt, hangt voor een deel af van facilitair, beveiliging en bhv. Dat geldt in een museum, filmhuis of bibliotheek net zo goed als op een festivalterrein, en zeker als het alarm gaat.</p>

<p>Een toegankelijk toilet, een lift of een rustruimte helpt pas als iedereen er zelfstandig gebruik van kan maken. Vaak zit dat in kleine dingen. Is het toilet vrij van spullen, en zijn de steunbeugels in orde? Is de rustruimte open, en niet op slot? Werkt de ringleiding bij de kassa, en kun je de lift bedienen zonder sleutel? Hoeveel verschil dat maakt, beschreef een bezoeker die een rolstoel gebruikt in een open brief. Op een feestavond kostte een toiletbezoek haar een half uur, omdat het toilet op slot zat en de lift alleen werkte met een sleutel van de beveiliging. Een vaste ronde langs deze plekken, bijvoorbeeld voor de opening of na een opbouw, zorgt dat bezoekers en collega's er meteen terechtkunnen.</p>

<div class="kader kader-richtlijnen"><div class="kader-label">Richtlijnen voor routes en doorgangen</div><p>Voor de route zelf is de Routekaart toegankelijke festivals van de Coalitie voor Inclusie een handige checklist. Die is geschreven voor festivals, maar werkt ook voor een gebouw: doorgangen van minstens 90 centimeter, drempels van hooguit 2 centimeter, bewegwijzering met contrast en pictogrammen, extra licht bij de uitgangen, zitplekken onderweg en een prikkelarme ruimte. De gids <em>Naar toegankelijke Haagse evenementen</em> van Voorall raadt aan om alle routes na te gaan met een stok van 90 centimeter. Zo merk je meteen waar de doorgang te smal is.</p></div>

<div class="kader kader-voorbeeld"><div class="kader-label">Voorbeeld</div><figure class="kader-foto"><img src="${verzetsmuseumPlattegrond}" style="aspect-ratio: 2 / 1; object-fit: cover; object-position: 62% 50%;" alt="Een bezoeker leest met de vingers de reliëflijnen en de braille op een voelplattegrond van het Verzetsmuseum. Op de donkere plattegrond staan de zalen in grote witte letters en in braille, zoals De Nederlandse koloniën en Tijdelijke tentoonstelling." /><figcaption>Een voelplattegrond in het Verzetsmuseum. Foto: Verzetsmuseum</figcaption></figure><p>De weg vinden gaat niet voor iedereen via een bordje. In het Verzetsmuseum in Amsterdam liggen geleidelijnen in de vloer. Blinde en slechtziende bezoekers kunnen die volgen met hun stok of voeten. Voeltegels helpen om belangrijke plekken te vinden.</p></div>

<div class="kader kader-tip"><div class="kader-label">Tip</div><p>Sommige bezoekers nemen medicijnen, speciale voeding of extra water mee. Bij de tassencontrole moeten ze dan soms uitleggen waarom, met een rij mensen achter zich. Een beveiliger met een <em lang="en">open mind</em> maakt dat een stuk makkelijker. Maak daarom met iedereen die tassen controleert duidelijke afspraken over medicijnen, hulpmiddelen zoals een stok of klapkrukje, en assistentiehonden. Zet op je website wat wel en niet mag. Heeft iemand iets nodig wat normaal niet mag? Vertel dan hoe die dat kan melden, vooraf of bij de ingang, bijvoorbeeld met een medicijnpaspoort.</p></div>

<p>Als het alarm gaat, moet iedereen veilig naar buiten kunnen, vanuit de zalen en de kantoren. Dus ook wie het alarm niet hoort, de trap niet kan nemen of de uitgang niet zelf vindt. Met hulp van de gids van Voorall over Haagse evenementen maak je dit een vast onderdeel van het veiligheidsplan. Zorg dat iedereen de vluchtroute kan gebruiken, helemaal tot aan de verzamelplek, en geef instructies in gesproken taal én in beeld. Weet de bhv-ploeg welke collega's en artiesten hulp nodig hebben om naar buiten te komen, bijvoorbeeld vanuit de kleedkamer, de dansstudio, de werkplaats of de expositieruimte? Vraag het ze zelf, en spreek samen af wie helpt. Regel dat ook voor bezoekers, en oefen het. Waarschijnlijk staat er al veel in jullie veiligheidsplan. Maar wat je zelf nooit nodig hebt, vergeet je snel. Neem het daarom samen met een ervaringsdeskundige door.</p>

<p>Jij komt overal in het gebouw of op het terrein, ook op plekken waar anderen niet komen. Daardoor merk je vaak als eerste wat beter kan. Veel kun je meteen zelf oplossen. Andere dingen kunnen mee bij het onderhoud, een verbouwing of een nieuwe aankoop. Moet er iets vervangen worden, zoals een deur, een toilet of de stoelen in de zaal? Kies dan meteen voor een toegankelijke versie. Wat jij weet van de plek, is ook waardevol voor wie de plannen en de begroting maakt. Als je dat deelt, krijgt toegankelijkheid een vaste plek, en gaat het gebouw of terrein er elk jaar een stukje op vooruit.</p>

<p class="opbrengst"><strong>Wat het oplevert:</strong> voor jou minder hulpvragen op drukke momenten, omdat mensen zelf hun weg vinden. Een bhv-ploeg die voorbereid is. En een gebouw of terrein waar bezoekers, artiesten en collega's zich veilig voelen, ook als ze meer tijd of hulp nodig hebben, en zelfstandig naar buiten kunnen als het moet.</p>`,
        },
      ],
      afsluiter: 'De kans is groot dat je werk raakt aan dat van collega\'s uit de andere routes. Lees dus ook eens wat er voor hen staat, dan weet je waar jouw werk overgaat in dat van een ander.',
    },

    voorbeeld: {
      titel: 'Een voorbeeld dat de norm verlegt: Battersea Arts Centre',
      fotos: [
        { src: batterseaRustruimte, alt: 'De vaste rustruimte van Battersea Arts Centre: een kamer met een oude schouw, donkerblauwe en turquoise kussens en matrassen op de vloer, een bankje met dekens en koptelefoons tegen geluid.' },
        { src: batterseaHellingbaan, alt: 'De ingang van Battersea Arts Centre aan Lavender Hill: naast de stenen trap loopt een brede, flauwe hellingbaan met een verlichte leuning langs de gevel.' },
      ],
      fotosBijschrift: 'De vaste rustruimte en de hellingbaan bij de ingang aan Lavender Hill. © Battersea Arts Centre',
      quote: 'Af en toe een uptight performance, voor wie liever in stilte zit.',
      alineas: [
        'Jess Thom is kunstenaar en heeft het syndroom van Gilles de la Tourette. Ze heeft tics: plotselinge geluiden en bewegingen, en woorden die ze vaak zegt of roept, zoals "biscuit". In 2011 vroeg de manager van een Londens theater haar in de pauze om de rest van de voorstelling vanuit de geluidscabine te volgen, omdat andere bezoekers hadden geklaagd. Ze besloot nooit meer naar het theater te gaan.',
        'Het ging anders. Thom maakte een voorstelling over die avond, <em lang="en">Backstage in Biscuit Land</em>. Daarnaast zet ze zich sindsdien in voor <em lang="en">relaxed performances</em>: voorstellingen waarbij geluid en beweging in de zaal welkom zijn, en waarbij het heel normaal is om even naar buiten te gaan.',
        'Thom startte een project met Battersea Arts Centre, een kunstencentrum in een oud stadhuis in Londen. Het idee: draai het om. Niet af en toe een <em lang="en">relaxed performance</em>, maar af en toe een <em lang="en">uptight performance</em>, voor wie liever in stilte zit. Bij Battersea is sinds 2018 ongeveer negen op de tien voorstellingen een <em lang="en">relaxed performance</em>, en het kunstencentrum noemt zich de eerste <em lang="en">relaxed venue</em> ter wereld. Er kwam een vaste rustruimte die open is zolang het gebouw open is, met kussens, verzwaarde dekens en gehoorbeschermers. Thom vond vanaf het begin dat de aanpak niet alleen voor het publiek moest werken, maar net zo goed voor artiesten en medewerkers.',
        'Achter de schermen vraagt dat bij elke voorstelling overleg tussen het kunstencentrum en de makers. Ze bespreken bijvoorbeeld hoe het publiek vooraf weet wat het kan verwachten, of er iets verandert aan licht en geluid, en hoe de spelers kunnen reageren als iemand tijdens de voorstelling geluid maakt of de zaal uitgaat.',
        'Het gebouw is nog altijd oud en zeker niet drempelvrij, zegt Thom. Toch veranderde Battersea volgens directeur Tarek Iskander veel meer dan hij had verwacht, ook artistiek, want er ontstond meer contact tussen spelers en publiek. Hij wijst daarnaast op iets wat makkelijk vergeten wordt: het kost juist veel moeite om een zaal vol mensen stil en op hun plek te houden. We zijn er alleen zo aan gewend dat we het niet meer merken.',
      ],
    },

    kostenSectie: {
      titel: 'Wat het kost, en waar het vandaan komt',
      intro: 'Eerlijk is eerlijk: toegankelijk werken kost tijd, aandacht en soms extra geld. Een verbouwing is een andere investering dan een mat over een kabel. Met veel dingen kun je klein beginnen. De kosten zitten in vier dingen:',
      kosten: [
        { titel: 'Tijd', tekst: 'Toegankelijkheid in de planning en de technische check, en een test met ervaringsdeskundigen.' },
        { titel: 'Het gebouw of terrein', tekst: 'Een lager deel van de kassa of bar, een ringleiding, een toegankelijk toilet, geleidelijnen, goed licht op de route, rijplaten op gras.' },
        { titel: 'Huur en mensen per activiteit', tekst: 'Een hellingbaan of toiletunit huren, een tolk of schrijftolk, live audiodescriptie, extra publieksmedewerkers op de dag zelf.' },
        { titel: 'Keuzes die capaciteit kosten', tekst: 'Plekken voor mensen die een rolstoel gebruiken, een rustruimte die geen bar of opslag kan zijn, en minder bezoekers bij een prikkelarme voorstelling of vertoning.' },
      ],
      waarVandaan: [],
      waarVandaanUitklap: {
        titel: 'Waar komt het geld vandaan?',
        alineas: [
          'Het meeste hoort in wat er al is: de begroting van je productie, tentoonstelling of programma, en het budget voor huisvesting en onderhoud. Geef de kosten ook door aan jullie fondsenwerver, of aan wie de aanvragen schrijft. Zo wordt toegankelijkheid een vaste post in aanvragen bij gemeente, provincie, het Rijk of een fonds.',
          'Er zijn ook losse potjes, maar die zijn zelden groot en raken vaak snel op. <strong>VSBfonds</strong> steunt fysieke en sociale toegankelijkheid van kunst en cultuur, bijvoorbeeld een herinrichting van je gebouw. Bouwkosten vallen er alleen onder als het gebouw van jou is. De gemeente Den Haag heeft de <strong>Subsidieregeling Toegankelijke Stad</strong>, ook voor aanpassingen aan gebouwen en buitenruimte, met toestemming van de eigenaar. Het budget voor 2026 is op, dus mik op 2027.',
          'Toegankelijkheid levert natuurlijk ook iets op: bezoekers die weten dat ze welkom zijn en dat doorvertellen, artiesten en collega\'s die graag terugkomen, en een plek waar meer mensen kunnen komen, werken en optreden.',
        ],
      },
    },

    diversiteitSectie: null,

    lessenSectie: {
      titel: 'Dit lukt alleen samen',
      intro: 'Toegankelijk werken is samenwerken:',
      punten: [
        {
          titel: 'Met de mensen om wie het gaat',
          tekst: 'Mensen met een beperking weten het best of een route, een zaal of een plan echt werkt. Laat ervaringsdeskundigen testen voordat de deuren opengaan, en betaal ze voor hun tijd. Ervaringsdeskundigen vind je via Voorall en het Loket van de Code Diversiteit & Inclusie.',
        },
        {
          titel: 'Met je collega\'s',
          tekst: 'Programma, marketing, ontvangst, HR, productie en techniek bepalen allemaal een stukje van de dag zelf. En wie de begroting en de aanvragen maakt, bepaalt mee wat er kan. Het werkt het best als toegankelijkheid terugkomt in het overleg dat er al is, van de start van een productie, tentoonstelling of programma tot de evaluatie. Wat je collega\'s kunnen doen, lees je in Module 1, 2 en 3.',
        },
        {
          titel: 'Met de eigenaar van de locatie',
          tekst: 'Werk je op een gastlocatie, of maakt een ander gebruik van jouw ruimte? Spreek dan samen af wie wat regelt en betaalt.',
        },
      ],
    },

    verderSectie: {
      titel: 'Van hier verder',
      intro: 'Je bent al begonnen, hier in de Boost. Drie manieren om door te gaan, van klein naar groot:',
      punten: [
        'Lees de gids <em>Naar toegankelijke Haagse evenementen</em> van Voorall en kies er een verbeterpunt uit voor je volgende activiteit. De gids is geschreven voor evenementen, maar veel ervan geldt voor elke plek.',
        'Verken je eigen gebouw samen met een ervaringsdeskundige, ook achter de schermen.',
        'Wil je dat de hele organisatie ermee aan de slag gaat? Zet het stappenplan van de Code Diversiteit & Inclusie dan op de agenda, samen met je leidinggevende of directie. Het begint met de vraag hoe inclusief jullie nu al zijn.',
      ],
    },

    denkVraag: 'Wat zou er bij jullie gebeuren als vanavond het alarm afgaat? Met bezoekers in de zaal of op het terrein, en collega\'s en artiesten achter de schermen. Wie komt er zonder hulp naar buiten, en wie niet? En is er in de planning, de techniek en het gebouw dan echt aan iedereen gedacht?',
  },

  reflectie: {
    intro: 'Kies een plek of moment uit je eigen werk: een voorstelling, filmvertoning, tentoonstelling, festival, lezing of workshop, een les met een schoolklas, een opbouwdag, of een gewone openingsdag.',
    vragen: [
      {
        id: 'ingericht',
        vraag: 'Voor wie is deze plek ingericht?',
        toelichting: 'Denk aan wat iemand moet kunnen om erbij te zijn: lang staan, een trap nemen, een alarm horen, drukte en harde geluiden verdragen, de weg vinden met alleen een bord. Van de twaalf diversiteitsfactoren van Movisie tellen hier vooral: beperking en chronische ziekte, leeftijd, en taal en geletterdheid.',
        placeholder: 'Beschrijf voor wie deze plek is ingericht...',
      },
      {
        id: 'niet-mee',
        vraag: 'Wie kon hier niet binnenkomen, niet meedoen of niet veilig weg, en waarom niet?',
        toelichting: 'Noem minstens twee groepen, en zeg er telkens bij wat dat veroorzaakte. Denk aan de zes beperkingen: fysiek en motorisch, zintuiglijk, verstandelijk, cognitief en neurodivergent, psychisch en mentaal, en chronische ziekte en energiebeperking. En denk aan publiek én aan wie er werkt. Een paar manieren om erachter te komen: laat een ervaringsdeskundige je plek en de vluchtroute testen, of vraag na afloop aan bezoekers en collega\'s wat beter kan.',
        placeholder: 'Bijvoorbeeld: de kleedkamer was alleen via een trap bereikbaar, dus niet voor artiesten die een rolstoel gebruiken...',
      },
      {
        id: 'veranderen',
        vraag: 'Wat zou je veranderen om het toegankelijker te maken?',
        toelichting: 'Kies een of meer veranderingen die bij jouw werk passen. Regel je iets voor de dag zelf, of vanaf het begin?',
        placeholder: 'Beschrijf welke verandering je zou willen doorvoeren...',
        voorbeeldenBlok: {
          intro: 'Voorbeelden, van klein tot ingrijpend. Geen menu, wat jij bedenkt mag kleiner, groter of heel anders zijn.',
          groepen: [
            {
              titel: 'Voor de dag zelf',
              items: [
                'bij de briefing iedereen vertellen waar de lift, het toegankelijke toilet en de rustige plek zijn',
                'tijdens een vertoning het zaallicht laag aan laten, en vooraf melden of er flitsend licht in de film zit',
                'de kabels van de opbouw onder een mat in een contrasterende kleur leggen',
              ],
            },
            {
              titel: 'Vanaf het begin',
              items: [
                'toegankelijkheid als vaste post in de planning en de begroting van elke nieuwe productie',
                'minimumeisen vastleggen voor elke plek die je huurt of leent',
                'in het veiligheidsplan vastleggen wie zorgt voor bezoekers, collega\'s en artiesten die hulp nodig hebben',
              ],
            },
          ],
        },
      },
    ],
  },

  actieOpdracht: {
    prefix: 'Bij onze volgende activiteit wil ik',
    placeholder: 'bijv: in de planning een moment opnemen waarop ervaringsdeskundigen de opbouw testen',
    voorbeelden: [
      'in de planning een moment opnemen waarop ervaringsdeskundigen de opbouw testen',
      'bij de technische check ook het zaallicht, de ringleiding en de plek voor de tolk controleren',
      'de vluchtroute zonder trap op de plattegrond zetten en bespreken bij de volgende bhv-oefening',
    ],
  },

  bronnen: {
    intro: 'Hieronder vind je de checklists, formats en adressen uit deze module. Begin bovenaan: dat is het meest praktische.',
    groepen: [
      {
        titel: 'Handig om mee te beginnen',
        items: [
          { titel: 'Een checklist per fase, van route tot medicijnpaspoort, ook bruikbaar voor andere evenementen en locaties', bron: 'Routekaart toegankelijke festivals, Coalitie voor Inclusie', url: 'https://www.leeuwarden.nl/wp-content/uploads/2023/04/Routekaart-toegankelijke-festivals.pdf' },
          { titel: 'Alles voor een toegankelijk evenement, van route tot veilig naar buiten', bron: 'gids Naar toegankelijke Haagse evenementen, Voorall', url: 'https://www.denhaag.nl/wp-content/uploads/2023/08/gids-Naar-toegankelijke-Haagse-evenementen.pdf' },
          { titel: 'De gratis tool die een beschrijving van je locatie maakt, ook als vertrekpunt voor je briefing', bron: 'Communiceren over toegankelijkheid', url: 'https://communicerenovertoegankelijkheid.nl/' },
          { titel: 'Minimumeisen voor elke locatie waar je speelt, voor publiek en spelers', bron: 'A Framework for Anti-Ableist Organisations, Ramps on the Moon', url: 'https://rampsonthemoon.co.uk/wp-content/uploads/2025/06/Ramps-on-the-Moon-Anti-Ableist-Framework-2.pdf' },
          { titel: 'Een voorbeeld van een prikkelwijzer, met de prikkelrijke momenten van een voorstelling', bron: 'Prikkelwijzer Medicijn, Stadsschouwburg en De Vereeniging Nijmegen', url: 'https://www.stadsschouwburgendevereeniging.nl/cms_files/File/prikkeldocument-medicijn%281%29.pdf' },
          { titel: 'Vooraf vragen wat artiesten en crew nodig hebben, met een access rider', bron: 'Unlimited', url: 'https://weareunlimited.org.uk/resource/creating-your-own-access-rider/' },
          { titel: 'Experts en ervaringsdeskundigen zoeken en benaderen', bron: 'Het Loket van Code Diversiteit & Inclusie', url: 'https://codedi.nl/loket' },
          { titel: 'Ervaringsdeskundigen, en kosteloos testen in Den Haag', bron: 'Voorall', url: 'https://voorall.nl/' },
          { titel: 'Een tolk Nederlandse Gebarentaal of een schrijftolk, en tolkuren voor organisaties', bron: 'Tolkcontact', url: 'https://www.tolkcontact.nl/vergoeding-en-tarieven/tolkuren-voor-organisaties/' },
          { titel: 'Live audiodescriptie bij voorstellingen en evenementen', bron: 'Stichting Komt Het Zien!', url: 'https://www.komthetzien.nl' },
          { titel: 'Prikkelarme voorstellingen ontwikkelen, zoals DeLaMar doet met Stichting Onbeperkt Genieten', bron: 'DeLaMar', url: 'https://delamar.nl/en/your-visit/accessibility/low-stimulus-facilities/' },
        ],
      },
      {
        titel: 'Waar deze tekst op is gebaseerd',
        items: [
          { titel: 'Erbij kunnen, meedoen en beleven, en veilig weg kunnen (masterclass Wegwijs in toegankelijkheid, Marianne Dijkshoorn, 8 oktober 2026). Zie ook', bron: 'Werken aan toegankelijkheid, dubbelinterview met Motel Mozaïque, Rotterdam Festivals', url: 'https://www.rotterdamfestivals.nl/media/poolxd2v/dubbelinterview-momo-toegankelijkheid-def.pdf' },
          { titel: 'Toiletten die als opslag dienen en deuren die te zwaar zijn', bron: 'Accessibility at events is the heart of hospitality, Publique', url: 'https://www.publique.nl/nieuws/accessibility-at-events-is-the-heart-of-hospitality' },
          { titel: 'Hoe Battersea Arts Centre een relaxed gebouw werd', bron: 'Case study, British Council', url: 'https://arts.britishcouncil.org/resources/case-study-creating-worlds-first-relaxed-venue' },
          { titel: 'Battersea Arts Centre wordt eerste Relaxed Venue', bron: 'Theatre South East', url: 'https://theatresoutheast.com/battersea-arts-centre-becomes-the-worlds-first-relaxed-venue/' },
          { titel: 'Toegankelijkheid van Battersea', bron: 'Battersea Arts Centre', url: 'https://bac.org.uk/access/' },
          { titel: 'Jess Thom, de geluidscabine en relaxed performances', bron: 'Next City', url: 'https://nextcity.org/urbanist-news/how-relaxed-performances-are-transforming-theater-experiences-across-the-co' },
          { titel: 'Drempels voor muzikanten en wat ze vragen', bron: 'Next Stage Artist Snapshot 2019, Attitude is Everything', url: 'https://attitudeiseverything.org.uk/wp-content/uploads/2022/07/Next-Stage-Artist-Snapshot-2019.pdf' },
          { titel: 'Medewerkers met kennis van zaken als belangrijkste factor op festivals', bron: 'Making festivals accessible, Waltz e.a. (2026)', url: 'https://research.vu.nl/en/publications/making-festivals-accessible-a-report-from-the-revelland-project/' },
          { titel: 'Testen na de opbouw, en rolstoelplekken vooraan met ruimte voor wie meekomt', bron: 'Tips van ervaringsdeskundigen voor festivals, AVROTROS Radar', url: 'https://radar.avrotros.nl/artikel/tips-voor-festivalorganisatoren-62830' },
          { titel: 'Live audiodescriptie bij een ballet', bron: 'Giselle, Nationale Opera & Ballet', url: 'https://www.operaballet.nl/nieuws/giselle-eerste-klassieke-ballet-met-live-audiodescriptie' },
          { titel: 'Geluid omgezet in licht, trillingen, wind en geur', bron: 'Multisensory music festivals, Zero Project', url: 'https://zeroproject.org/view/project/626ba4f1-db4d-f011-877a-6045bddd5972' },
          { titel: 'Hoe feesten dove mensen', bron: 'BNNVARA', url: 'https://www.bnnvara.nl/artikelen/hoe-feesten-dove-mensen' },
          { titel: 'De tolk goed belicht, en titels leesbaar vanaf de plekken van dove bezoekers', bron: 'Accessibility needs for a deaf-friendly show, SADeaf', url: 'https://sadeaf.org.sg/news/accessibility-needs-for-a-deaf-friendly-show/' },
          { titel: 'Ondertitels bij video\'s in musea', bron: 'Musea voor mensen die doof of slechthorend zijn, I amsterdam', url: 'https://www.iamsterdam.com/zien-en-doen/musea-en-galeries/musea-voor-mensen-die-doof-of-slechthorend-zijn' },
          { titel: 'De ene persoon heeft meer licht nodig, de ander minder', bron: 'Zicht op Toegankelijkheid, Visio', url: 'https://www.visio.org/visio.org/media/Visio/Downloads/Brochure-Visio-Zicht-op-Toegankelijkheid-2021.pdf' },
          { titel: 'Prikkelarme films', bron: 'Parkvilla Alphen aan den Rijn, Rodi', url: 'https://www.rodi.nl/alphenaandenrijn/uit/490500/nieuwe-filmervaring-in-alphen-ontdek-prikkelarme-films-zonder-trailers-en-lager-volume-bij-parkvilla' },
          { titel: 'Een toiletbezoek van een half uur (open brief)', bron: 'DUIC', url: 'https://www.duic.nl/opinie/open-brief-aan-tivolivredenburg-een-wc-bezoeken-duurt-voor-rolstoelgebruikers-een-half-uur/' },
          { titel: 'Geleidelijnen en voeltegels', bron: 'Verzetsmuseum, via I amsterdam', url: 'https://www.iamsterdam.com/zien-en-doen/musea-en-galeries/mensen-met-een-visuele-beperking' },
          { titel: 'Een mobiel toilet met tillift', bron: 'Omroep Brabant', url: 'https://www.omroepbrabant.nl/nieuws/6003391/speciale-wc-tijdens-carnaval-voor-mensen-met-een-beperking-goud-waard' },
          { titel: 'Het stappenplan langs programma, publiek, personeel en partners', bron: 'Code Diversiteit & Inclusie', url: 'https://codedi.nl/stappenplan' },
        ],
      },
      {
        titel: 'Zo doen anderen het',
        items: [
          { titel: 'Een theater waar bijna elke voorstelling relaxed is', bron: 'Relaxed Venue, Battersea Arts Centre', url: 'https://bac.org.uk/relaxed-venue/' },
          { titel: 'De methode achter een relaxed gebouw', bron: 'Touretteshero', url: 'https://www.touretteshero.com/' },
          { titel: 'Live boventitels als onderdeel van het decor, bij elke voorstelling', bron: 'Toneelschuur Producties, Rodi', url: 'https://www.rodi.nl/haarlem/nieuws/467664/toneelschuur-producties-haarlem-maakt-theater-inclusief-met-l' },
          { titel: 'Een visuele handleiding met foto\'s, rustplekken en de prikkels per zaal', bron: 'Het Natuurhistorisch, Rotterdam', url: 'https://www.hetnatuurhistorisch.nl/fileadmin/user_upload/documents-nmr/Bezoek/Toegankelijkheid/Voorbereidingsdocument_Het_Natuurhistorisch_28_oktober_2025.pdf' },
        ],
      },
      {
        titel: 'Geld en regelingen',
        items: [
          { titel: 'Steun voor fysieke en sociale toegankelijkheid in kunst en cultuur', bron: 'VSBfonds', url: 'https://www.vsbfonds.nl/donaties/kunst-cultuur/vergroten-fysieke-en-sociale-toegankelijkheid' },
          { titel: 'Subsidie voor aanpassingen in Den Haag, met de voorwaarden', bron: 'Toegankelijke Stad, Gemeente Den Haag', url: 'https://www.denhaag.nl/nl/subsidies/subsidie-toegankelijke-stad-voor-iedereen-aanvragen' },
        ],
      },
    ],
  },
}
