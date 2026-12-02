const EUCHARISTIC_MIRACLES = [
  {
    id: "lanciano-750",
    title: "Miracle of Lanciano",
    city: "Lanciano",
    country: "Italy",
    year: "750 AD",
    summary: "During Holy Mass, a Basilian monk who doubted the Real Presence saw the consecrated Host visibly transform into living Flesh and the wine into real Blood.",
    scientificNote: "WHO and Prof. Odoardo Linoli's 1971 studies confirmed human cardiac muscle tissue (myocardium) and Type AB blood with no preservatives.",
    officialLink: "https://www.miracolieucaristici.org/en/Liste/scheda.html?nat=Italia&wh=Lanciano&ct=Lanciano%2c%20750%20d.C."
  },
  {
    id: "buenos-aires-1996",
    title: "Miracle of Buenos Aires",
    city: "Buenos Aires",
    country: "Argentina",
    year: "1996",
    summary: "A discarded consecrated Host placed in water to dissolve transformed into a bloodied substance at St. Mary's Parish under then-Auxiliary Bishop Jorge Bergoglio.",
    scientificNote: "Blind forensic tests led by Dr. Frederic Zugibe identified living human heart muscle tissue from a person who had suffered severe trauma.",
    officialLink: "https://www.miracolieucaristici.org/en/Liste/scheda.html?nat=Argentina&wh=Buenos%20Aires&ct=Buenos%20Aires%2c%201992-1994-1996"
  },
  {
    id: "sokolka-2008",
    title: "Miracle of Sokółka",
    city: "Sokółka",
    country: "Poland",
    year: "2008",
    summary: "A consecrated Host dropped during Communion was placed in a vasculum of water and developed a red clot resembling living heart tissue.",
    scientificNote: "Independent pathologists at the Medical University of Białystok found myocardial fibers inseparably interwoven with the bread structure.",
    officialLink: "https://www.miracolieucaristici.org/en/Liste/scheda.html?nat=Polonia&wh=Sokolka&ct=Sok%C3%B3%C5%82ka%2c%202008"
  },
  {
    id: "bolsena-orvieto-1263",
    title: "Miracle of Bolsena-Orvieto",
    city: "Bolsena",
    country: "Italy",
    year: "1263",
    summary: "A German priest celebrating Mass at St. Christina's Church saw Blood drip from the consecrated Host onto the altar corporal, inspiring Pope Urban IV to institute the Feast of Corpus Christi.",
    scientificNote: "The blood-stained corporal is still venerated today in the Cathedral of Orvieto, Italy.",
    officialLink: "https://www.miracolieucaristici.org/en/Liste/scheda.html?nat=Italia&wh=Bolsena&ct=Bolsena%2c%201263"
  },
  {
    id: "siena-1730",
    title: "The Incorrupt Hosts of Siena",
    city: "Siena",
    country: "Italy",
    year: "1730",
    summary: "Thieves stole a ciborium containing 351 consecrated Hosts from the Basilica of St. Francis. Days later, the Hosts were recovered intact and remain completely fresh and uncorrupted centuries later.",
    scientificNote: "Repeated chemical and biological examinations confirmed the unleavened wheat Hosts have defied natural decay for nearly 300 years.",
    officialLink: "https://www.miracolieucaristici.org/en/Liste/scheda.html?nat=Italia&wh=Siena&ct=Siena%2c%201730"
  },
  {
    id: "tixtla-2006",
    title: "Miracle of Tixtla",
    city: "Tixtla",
    country: "Mexico",
    year: "2006",
    summary: "During a parish retreat Mass, a religious sister distributing Communion noticed a Host exuding a reddish substance.",
    scientificNote: "Forensic studies confirmed human blood (Type AB) with intact white blood cells and heart tissue originating from inside the Host.",
    officialLink: "https://www.miracolieucaristici.org/en/Liste/scheda.html?nat=Messico&wh=Tixtla&ct=Tixtla%2c%202006"
  },
  {
    id: "chirattakonam-2001",
    title: "Miracle of Chirattakonam",
    city: "Chirattakonam (Kerala)",
    country: "India",
    year: "2001",
    summary: "During Eucharistic Adoration at St. Mary's Parish in Trivandrum, three red dots appeared on the Host in the monstrance and formed the clear image of a human face crowned with thorns.",
    scientificNote: "Recognized by the Syro-Malankara Catholic Church; the miraculous Host remains preserved in the parish church.",
    officialLink: "https://www.miracolieucaristici.org/en/Liste/scheda.html?nat=India&wh=Chirattakonam&ct=Chirattakonam%2c%202001"
  },
  {
    id: "santarem-1247",
    title: "Miracle of Santarém",
    city: "Santarém",
    country: "Portugal",
    year: "1247",
    summary: "A woman hid a consecrated Host in her veil to use in a love potion, but it began bleeding profusely and emitted bright rays of light inside a wooden chest at her home.",
    scientificNote: "The Host transformed into bleeding Flesh and is preserved in a crystal pyx inside the Church of St. Stephen in Santarém.",
    officialLink: "https://www.miracolieucaristici.org/en/Liste/scheda.html?nat=Portogallo&wh=Santarem&ct=Santar%C3%A9m%2c%201247"
  },
  {
    id: "legnica-2013",
    title: "Miracle of Legnica",
    city: "Legnica",
    country: "Poland",
    year: "2013",
    summary: "On Christmas Day, a consecrated Host fell to the floor and was placed in water to dissolve, developing a distinct red coloration.",
    scientificNote: "The Department of Forensic Medicine in Szczecin confirmed fragments of cross-striated human heart muscle showing signs of agony.",
    officialLink: "https://www.miracolieucaristici.org/en/Liste/scheda.html?nat=Polonia&wh=Legnica&ct=Legnica%2c%202013"
  },
  {
    id: "seefeld-1384",
    title: "Miracle of Seefeld",
    city: "Seefeld",
    country: "Austria",
    year: "1384",
    summary: "A local nobleman demanded a large Host at Holy Thursday Mass out of pride; as he received it, the stone floor gave way beneath him and the Host turned blood-red.",
    scientificNote: "The miracle led to his deep conversion and remains venerated in the parish church of St. Oswald in Seefeld.",
    officialLink: "https://www.miracolieucaristici.org/en/Liste/scheda.html?nat=Austria&wh=Seefeld&ct=Seefeld%2c%201384"
  },
  {
    id: "blancs-manteaux-1290",
    title: "Miracle of Paris (Billettes)",
    city: "Paris",
    country: "France",
    year: "1290",
    summary: "A consecrated Host pierced with a knife and thrown into boiling water bled continuously and rose unscathed above the pot.",
    scientificNote: "Pope Boniface VIII approved the devotion, and a chapel was built on the site in Paris.",
    officialLink: "https://www.miracolieucaristici.org/en/Liste/scheda.html?nat=Francia&wh=Parigi&ct=Parigi%2c%201290"
  },
  {
    id: "daroca-1239",
    title: "Miracle of Daroca",
    city: "Daroca",
    country: "Spain",
    year: "1239",
    summary: "Six consecrated Hosts hidden in a corporal before a battle were found soaked in living Blood upon the troops' victorious return.",
    scientificNote: "The blood-stained Sacred Corporals are preserved in the Collegiate Basilica of St. Mary in Daroca.",
    officialLink: "https://www.miracolieucaristici.org/en/Liste/scheda.html?nat=Spagna&wh=Daroca&ct=Daroca%2c%201239"
  }
];

const EUCHARISTIC_MIRACLES = [
  // --- ITALY (32 in Official Exhibition) ---
  {
    id: "lanciano-750",
    city: "Lanciano",
    country: "Italy",
    year: "750 AD",
    title: "Miracle of Lanciano",
    summary: "During Holy Mass, a Basilian monk who doubted the Real Presence saw the consecrated Host visibly transform into living Flesh and the wine into real Blood.",
    scientificNote: "1970–71 histological study by Prof. Odoardo Linoli confirmed human myocardium (heart tissue) and human blood of type AB, with no preservatives.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=lanciano&ct=Lanciano,%20750%20D.C."
  },
  {
    id: "rome-595",
    city: "Rome",
    country: "Italy",
    year: "6th–7th Cent.",
    title: "Miracle of Pope St. Gregory the Great",
    summary: "While Pope St. Gregory the Great was celebrating Mass, a woman laughed at the idea that bread she had baked herself could become the Body of Christ; at the Pope's prayer, the Host turned into visible bleeding Flesh.",
    scientificNote: "Preserved at Andechs Monastery in Germany; documented in the 8th-century Life of St. Gregory by Paul the Deacon.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=roma&ct=Rome,%20VI-VII%20cent."
  },
  {
    id: "trani-1000",
    city: "Trani",
    country: "Italy",
    year: "11th Cent.",
    title: "Miracle of Trani",
    summary: "A woman stole a consecrated Host and fried it in a pan out of disbelief; instead of burning, the Host bled profusely, flooding the room with Blood.",
    scientificNote: "The relic of the Host is preserved in a silver reliquary inside the Cathedral of Trani.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=trani&ct=Trani,%20XI%20sec."
  },
  {
    id: "ferrara-1171",
    city: "Ferrara",
    country: "Italy",
    year: "1171",
    title: "Miracle of Ferrara",
    summary: "On Easter Sunday at the Basilica of Santa Maria in Vado, when Fr. Pietro da Verona broke the consecrated Host, Blood spurted upward and stained the vaulted ceiling above the altar.",
    scientificNote: "The bloodstains remain clearly visible on the stone vault of the Basilica in Ferrara today.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=ferrara&ct=Ferrara,%201171"
  },
  {
    id: "rimini-1227",
    city: "Rimini",
    country: "Italy",
    year: "1227",
    title: "Miracle of St. Anthony of Padua",
    summary: "Challenged by a skeptic named Bonovillo, St. Anthony brought forth the Blessed Sacrament; a mule starved for three days ignored fresh oats and knelt before the Eucharist.",
    scientificNote: "Recorded in the earliest Franciscan biographies of St. Anthony (L'Assidua) and commemorated at the Tempietto in Rimini.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=rimini&ct=Rimini,%201227"
  },
  {
    id: "alatri-1228",
    city: "Alatri",
    country: "Italy",
    year: "1228",
    title: "Miracle of Alatri",
    summary: "A young woman hid a consecrated Host in a cloth on the advice of a sorceress; three days later, she found the Host transformed into fragrant living Flesh.",
    scientificNote: "Authenticated by Pope Gregory IX in his bull Fraternitatis Tuae (1228); preserved in St. Paul's Cathedral, Alatri.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=alatri&ct=Alatri,%201228"
  },
  {
    id: "florence-1230",
    city: "Florence",
    country: "Italy",
    year: "1230 & 1595",
    title: "Miracles of Florence (Sant'Ambrogio)",
    summary: "In 1230, drops of wine left in a chalice after Mass turned into coagulated living Blood. In 1595, a fire destroyed the church altar while leaving the consecrated Hosts intact.",
    scientificNote: "The crystal ampoule containing the solidified Blood from 1230 is venerated in the Church of Sant'Ambrogio in Florence.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=firenze&ct=Florence,%201230-1595"
  },
  {
    id: "assisi-1240",
    city: "Assisi",
    country: "Italy",
    year: "1240",
    title: "Miracle of St. Clare of Assisi",
    summary: "When Saracen soldiers scaled the walls of San Damiano Convent, an ill St. Clare carried a silver pyx containing the Blessed Sacrament to the window, causing the attackers to flee in terror.",
    scientificNote: "Documented in the canonical process for St. Clare's canonization (1253) by eyewitness nuns.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=assisi&ct=Saint%20Clare%20of%20Assisi,%201240"
  },
  {
    id: "bolsena-1263",
    city: "Bolsena",
    country: "Italy",
    year: "1263–1264",
    title: "Miracle of Bolsena-Orvieto",
    summary: "A German priest celebrating Mass at St. Christina's Church saw Blood drip from the consecrated Host onto the altar corporal, inspiring Pope Urban IV to institute the Feast of Corpus Christi.",
    scientificNote: "Pope Urban IV examined the blood-stained corporal in Orvieto and issued the papal bull Transiturus de hoc mundo in 1264.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=bolsena&ct=Bolsena,%201264"
  },
  {
    id: "offida-1273",
    city: "Offida",
    country: "Italy",
    year: "1273–1280",
    title: "Miracle of Offida",
    summary: "A woman placed a consecrated Host on a hot tile over coals to use in a charm; the Host transformed into bleeding Flesh and could not be burned.",
    scientificNote: "Verified by multiple bishops and popes; the relic is housed in a silver cross reliquary in Offida.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=offida&ct=Offida,%201273-1280"
  },
  {
    id: "gruaro-1294",
    city: "Gruaro (Valvasone)",
    country: "Italy",
    year: "1294",
    title: "Miracle of Gruaro-Valvasone",
    summary: "A woman washing altar linens at a public fountain noticed fresh Blood staining a corporal where a consecrated Host had accidentally remained folded.",
    scientificNote: "The blood-stained tablecloth is preserved in the Church of the Most Holy Body of Christ in Valvasone.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=gruaro&ct=Gruaro%20(Valvasone),%201294"
  },
  {
    id: "cascia-1330",
    city: "Cascia",
    country: "Italy",
    year: "1330",
    title: "Miracle of Cascia",
    summary: "A priest carrying a consecrated Host inside his breviary to a sick farmer opened the book to find the Host transformed into a clot of fresh Blood staining both pages.",
    scientificNote: "The blood-stained breviary page shows the distinct profile of a suffering human face and is kept in the Basilica of St. Rita in Cascia.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=cascia&ct=Cascia,%201330"
  },
  {
    id: "macerata-1356",
    city: "Macerata",
    country: "Italy",
    year: "1356",
    title: "Miracle of Macerata",
    summary: "During Mass, a priest who doubted the Real Presence broke the Host and witnessed Blood gush forth onto the corporal and into the chalice.",
    scientificNote: "Canonical investigation opened immediately by Bishop Nicolò da San Martino; the corporal is preserved in Macerata Cathedral.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=macerata&ct=Macerata,%201356"
  },
  {
    id: "bagno-di-romagna-1412",
    city: "Bagno di Romagna",
    country: "Italy",
    year: "1412",
    title: "Miracle of Bagno di Romagna",
    summary: "While celebrating Mass, Fr. Lazzaro da Verona doubted the Real Presence; the consecrated wine in the chalice boiled over as living Blood onto the corporal.",
    scientificNote: "The blood-stained corporal is venerated in the Basilica of Santa Maria Assunta in Bagno di Romagna.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=bagno&ct=Bagno%20di%20Romagna,%201412"
  },
  {
    id: "turin-1453",
    city: "Turin",
    country: "Italy",
    year: "1453",
    title: "Miracle of Turin (1453)",
    summary: "Thieves stole a monstrance from Exilles; in Turin's square, the mule carrying the loot collapsed, and the consecrated Host rose miraculously into the air until Bishop Ludovico da Romagnano held up a chalice to receive it.",
    scientificNote: "Commemorated by the Basilica of Corpus Domini built on the exact site in Turin.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=torino&ct=Turin,%201453"
  },
  {
    id: "volterra-1472",
    city: "Volterra",
    country: "Italy",
    year: "1472",
    title: "Miracle of Volterra",
    summary: "During the sack of Volterra, a soldier stole an ivory pyx; when he opened it in terror, the consecrated Hosts rose into the air surrounded by blinding light.",
    scientificNote: "Documented by contemporaneous civic and diocesan records in Volterra.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=volterra&ct=Volterra,%201472"
  },
  {
    id: "asti-1535",
    city: "Asti",
    country: "Italy",
    year: "1535",
    title: "Miracle of Asti",
    summary: "At the Church of St. Secondo in Asti, Fr. Domenico Occelli broke the consecrated Host during Mass and saw drops of fresh Blood issue from the fracture.",
    scientificNote: "Verified by Bishop Scipione Roero and confirmed by Pope Paul III in a bull granting indulgences.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=asti&ct=Asti,%201535"
  },
  {
    id: "morrovalle-1560",
    city: "Morrovalle",
    country: "Italy",
    year: "1560",
    title: "Miracle of Morrovalle",
    summary: "A devastating fire destroyed the Franciscan church in Morrovalle; three days later, amid smoking ruins, the consecrated Host was found completely intact on a charred corporal.",
    scientificNote: "Recognized as miraculous by Pope Pius IV in 1560.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=morrovalle&ct=Morrovalle,%201560"
  },
  {
    id: "veroli-1570",
    city: "Veroli",
    country: "Italy",
    year: "1570",
    title: "Miracle of Veroli",
    summary: "During Forty Hours Devotion on Easter Sunday, the Infant Jesus appeared visibly inside the consecrated Host in the monstrance for over an hour, blessing the faithful.",
    scientificNote: "Sworn testimonies of dozens of witnesses recorded immediately by the Bishop of Veroli.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=veroli&ct=Veroli,%201570"
  },
  {
    id: "mogoro-1604",
    city: "Mogoro",
    country: "Italy",
    year: "1604",
    title: "Miracle of Mogoro",
    summary: "Two unrepentant men spat out their consecrated Hosts onto the stone floor because they felt burning hot; the Hosts left permanent, clear imprints in the hard stone.",
    scientificNote: "The imprinted stone slab is preserved behind the main altar in the parish church of Mogoro, Sardinia.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=mogoro&ct=Mogoro,%201604"
  },
  {
    id: "canosio-1630",
    city: "Canosio",
    country: "Italy",
    year: "1630",
    title: "Miracle of Canosio",
    summary: "When torrential floods from the Maira River threatened to wipe out the alpine village of Canosio, Fr. Antonio Reinardi blessed the waters with the Blessed Sacrament and the floodwaters immediately receded.",
    scientificNote: "Commemorated annually in Canosio since 1630 with diocesan approval.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=canosio&ct=Canosio,%201630"
  },
  {
    id: "dronero-1631",
    city: "Dronero",
    country: "Italy",
    year: "1631",
    title: "Miracle of Dronero",
    summary: "A raging wind-driven fire threatened to consume the town of Dronero until Capuchin friar Maurice da Ceva processed with the Blessed Sacrament, stopping the flames instantly.",
    scientificNote: "Verified by civil and ecclesiastical authorities of Dronero.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=dronero&ct=Dronero,%201631"
  },
  {
    id: "cava-dei-tirreni-1656",
    city: "Cava dei Tirreni",
    country: "Italy",
    year: "1656",
    title: "Miracle of Cava dei Tirreni",
    summary: "During a devastating plague epidemic, a Eucharistic procession up Monte Castello blessed the city with the Blessed Sacrament, immediately halting the contagion.",
    scientificNote: "Celebrated every year since 1657 as the Feast of the Castello.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=cava&ct=Cava%20dei%20Tirreni,%201656"
  },
  {
    id: "siena-1730",
    city: "Siena",
    country: "Italy",
    year: "1730",
    title: "The Incorrupt Hosts of Siena",
    summary: "Thieves stole a ciborium containing 351 consecrated Hosts from the Basilica of St. Francis. Days later, the Hosts were recovered intact and remain completely fresh and uncorrupted centuries later.",
    scientificNote: "1914 scientific commission under Pope Pius X confirmed the unleavened wheat Hosts showed zero mold, mites, or chemical decay after 184 years.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=siena&ct=Siena,%201730"
  },
  {
    id: "scala-1732",
    city: "Scala",
    country: "Italy",
    year: "1732",
    title: "Miracle of Scala",
    summary: "In the Redemptoristine monastery of Scala, in the presence of St. Alphonsus Liguori, the signs of Christ's Passion appeared clearly imprinted on the consecrated Host during Exposition.",
    scientificNote: "Documented by St. Alphonsus Liguori and verified by the Bishop of Scala.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=scala&ct=Scala,%201732"
  },
  {
    id: "patierno-1772",
    city: "Patierno (Naples)",
    country: "Italy",
    year: "1772",
    title: "Miracle of Patierno",
    summary: "Consecrated Hosts stolen from St. Peter's Church were discovered a month later buried under manure, glowing with mysterious lights and completely uncorrupted.",
    scientificNote: "Examined by a theological and medical commission appointed by Cardinal Sersale, Archbishop of Naples.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=patierno&ct=Patierno%20(Naples),%201772"
  },
  {
    id: "san-mauro-la-bruca-1969",
    city: "San Mauro La Bruca",
    country: "Italy",
    year: "1969",
    title: "Miracle of San Mauro La Bruca",
    summary: "Thieves broke into the parish church and scattered consecrated Hosts on the floor; recovered by a child, the Hosts have remained intact and uncorrupted since 1969.",
    scientificNote: "Officially recognized as miraculous by Bishop Biagio D'Agostino in 1994 after 25 years of preservation.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=sanmauro&ct=San%20Mauro%20La%20Bruca,%201969"
  },

  // --- ARGENTINA ---
  {
    id: "buenos-aires-1996",
    city: "Buenos Aires",
    country: "Argentina",
    year: "1992–1996",
    title: "Miracle of Buenos Aires",
    summary: "A discarded consecrated Host placed in water to dissolve transformed into a bloodied substance at St. Mary's Parish under then-Auxiliary Bishop Jorge Bergoglio.",
    scientificNote: "Blind forensic testing by Dr. Frederic Zugibe (Columbia University) identified living human left-ventricular heart tissue with white blood cells intact.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda_c.html?nat=argentina&wh=buenosaires&ct=Buenos%20Aires,%201992-1994-1996"
  },

  // --- AUSTRIA ---
  {
    id: "fiecht-1310",
    city: "Fiecht",
    country: "Austria",
    year: "1310",
    title: "Miracle of Fiecht",
    summary: "During Mass at St. Georgenberg Abbey, a priest doubted the Real Presence; the consecrated wine turned into boiling Blood and overflowed the chalice.",
    scientificNote: "The relic of the Blood is preserved in a crystal reliquary at St. Georgenberg-Fiecht Abbey.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=austria&wh=fiecht&ct=Fiecht,%201310"
  },
  {
    id: "seefeld-1384",
    city: "Seefeld",
    country: "Austria",
    year: "1384",
    title: "Miracle of Seefeld",
    summary: "A local nobleman demanded a large Host at Holy Thursday Mass out of pride; as he received it, the stone floor gave way beneath him and the Host turned blood-red.",
    scientificNote: "The blood-stained Host and the handprints left on the stone altar remain preserved in St. Oswald's Church, Seefeld.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=austria&wh=seefeld&ct=Seefeld,%201384"
  },
  {
    id: "weiten-raxendorf-1411",
    city: "Weiten-Raxendorf",
    country: "Austria",
    year: "1411",
    title: "Miracle of Weiten-Raxendorf",
    summary: "A thief stole a consecrated Host and hid it inside a hollow tree trunk; a mysterious radiant light drew passersby to find the Host divided into two parts joined by threads of living Blood.",
    scientificNote: "A chapel was built on the site and approved by ecclesiastical authorities.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=austria&wh=weiten&ct=Weiten-Raxendorf,%201411"
  },

  // --- BELGIUM ---
  {
    id: "bruges-1203",
    city: "Bruges",
    country: "Belgium",
    year: "1203",
    title: "Relic of the Holy Blood (Bruges)",
    summary: "Brought from Jerusalem after the Second Crusade, the relic of Christ's Precious Blood regularly liquefied on Fridays for centuries in Bruges.",
    scientificNote: "Confirmed by Pope Clement V in 1310; venerated annually in the Procession of the Holy Blood.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=belgio&wh=bruges&ct=Bruges,%201203"
  },
  {
    id: "herkenrode-hasselt-1317",
    city: "Herkenrode-Hasselt",
    country: "Belgium",
    year: "1317",
    title: "Miracle of Herkenrode-Hasselt",
    summary: "When a priest accidentally dropped a consecrated Host onto the floor while bringing Viaticum to a sick man, the Host bled and became permanently attached to the corporal.",
    scientificNote: "Preserved in St. Quentin's Cathedral in Hasselt.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=belgio&wh=herkenrode&ct=Herkenrode-Hasselt,%201317"
  },
  {
    id: "brussels-1370",
    city: "Brussels",
    country: "Belgium",
    year: "1370",
    title: "Miracle of the Blessed Sacrament (Brussels)",
    summary: "Consecrated Hosts stolen from St. Catherine's Chapel and pierced with knives on Good Friday bled profusely.",
    scientificNote: "Preserved for centuries in St. Michael and St. Gudula Cathedral in Brussels.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=belgio&wh=bruxelles&ct=Brussels,%201370"
  },
  {
    id: "middleburg-louvain-1374",
    city: "Middleburg-Louvain",
    country: "Belgium",
    year: "1374",
    title: "Miracle of Middleburg-Louvain",
    summary: "A nobleman receiving Communion irreverently felt the consecrated Host turn into bleeding Flesh in his mouth.",
    scientificNote: "A portion of the miraculous Host is preserved by the Augustinian Fathers in Louvain.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=belgio&wh=middleburg&ct=Middleburg-Lovanio,%201374"
  },
  {
    id: "bois-seigneur-isaac-1405",
    city: "Bois-Seigneur-Isaac",
    country: "Belgium",
    year: "1405",
    title: "Miracle of Bois-Seigneur-Isaac",
    summary: "During Mass, Blood flowed from the consecrated Host and soaked the altar corporal, remaining liquid for several days.",
    scientificNote: "Authenticated by Pierre d'Ailly, Bishop of Cambrai, in 1413.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=belgio&wh=boisseigneur&ct=Bois-Seigneur-Isaac,%201405"
  },
  {
    id: "herentals-1412",
    city: "Herentals",
    country: "Belgium",
    year: "1412",
    title: "Miracle of Herentals",
    summary: "Consecrated Hosts stolen from a parish church were found eight days later in a field completely intact despite heavy rain, arranged in the shape of a cross.",
    scientificNote: "Approved by the Bishop of Cambrai; a chapel was erected at the site.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=belgio&wh=herentals&ct=Herentals,%201412"
  },

  // --- COLOMBIA ---
  {
    id: "tumaco-1906",
    city: "Tumaco",
    country: "Colombia",
    year: "1906",
    title: "Miracle of Tumaco",
    summary: "After a massive 8.8 magnitude earthquake triggered an approaching tsunami wall of water, Fr. Gerardo Larrondo processed to the beach holding the Blessed Sacrament; the wave halted and receded.",
    scientificNote: "Documented by eyewitnesses and missionary accounts in 1906.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=colombia&wh=tumaco&ct=Tumaco,%201906"
  },

  // --- CROATIA ---
  {
    id: "ludbreg-1411",
    city: "Ludbreg",
    country: "Croatia",
    year: "1411",
    title: "Miracle of Ludbreg",
    summary: "While celebrating Mass in the castle chapel of Ludbreg, a priest who doubted transubstantiation saw the wine in the chalice transform into living Blood.",
    scientificNote: "Authenticated by Pope Leo X in a 1513 papal bull; the crystal ampoule of Blood is venerated in Ludbreg.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=croazia&wh=ludbreg&ct=Ludbreg,%201411"
  },

  // --- EGYPT ---
  {
    id: "scete-300",
    city: "Scete",
    country: "Egypt",
    year: "3rd–4th Cent.",
    title: "Miracle of the Desert of Scete",
    summary: "An elderly monk in the Egyptian desert doubted the Real Presence; during Mass, two fellow monks prayed with him and saw the consecrated bread appear as the Infant Jesus on the altar.",
    scientificNote: "Recorded in the Apophthegmata Patrum (Sayings of the Desert Fathers).",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=egitto&wh=scete&ct=Scete,%20III-V%20cent."
  },

  // --- FRANCE ---
  {
    id: "douai-1254",
    city: "Douai",
    country: "France",
    year: "1254",
    title: "Miracle of Douai",
    summary: "When a consecrated Host accidentally fell to the floor at St. Amé Church, it rose on its own onto the purificator and appeared as the living Child Jesus.",
    scientificNote: "Investigated immediately by Thomas de Cantimpré and the Bishop of Cambrai.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=francia&wh=douai&ct=Douai,%201254"
  },
  {
    id: "paris-1290",
    city: "Paris",
    country: "France",
    year: "1290",
    title: "Miracle of Paris (Billettes)",
    summary: "A consecrated Host pierced with a knife and thrown into boiling water bled continuously and rose unscathed above the pot.",
    scientificNote: "Confirmed by Pope Boniface VIII in 1295; commemorated by the Church of Les Billettes in Paris.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=francia&wh=parigi&ct=Paris,%201290"
  },
  {
    id: "blanot-1331",
    city: "Blanot",
    country: "France",
    year: "1331",
    title: "Miracle of Blanot",
    summary: "On Easter Sunday, a particle of a consecrated Host fell onto the altar cloth; when the priest tried to lift it, it turned into a drop of fresh Blood that stained the linen.",
    scientificNote: "Investigated by the Bishop of Autun in 1331; the blood-stained cloth is still venerated in Blanot.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=francia&wh=blanot&ct=Blanot,%201331"
  },
  {
    id: "dijon-1430",
    city: "Dijon",
    country: "France",
    year: "1430",
    title: "Miracle of Dijon",
    summary: "Pope Eugene IV sent a miraculous Host from Rome that bled whenever pierced, displaying the figure of Christ enthroned.",
    scientificNote: "Preserved in Dijon for over three centuries until the French Revolution.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=francia&wh=digione&ct=Dijon,%201430"
  },
  {
    id: "avignon-1433",
    city: "Avignon",
    country: "France",
    year: "1433",
    title: "Miracle of Avignon",
    summary: "During a catastrophic flood of the Rhône River, Franciscan friars entered their submerged church to rescue the Blessed Sacrament and found a dry pathway parting the waters up to the altar.",
    scientificNote: "Verified by hundreds of citizens and commemorated annually on November 30 in Avignon.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=francia&wh=avignone&ct=Avignon,%201433"
  },
  {
    id: "faverney-1608",
    city: "Faverney",
    country: "France",
    year: "1608",
    title: "Miracle of Faverney",
    summary: "A fire destroyed the wooden Pentecost repository in Faverney Abbey, but the monstrance containing two consecrated Hosts hovered suspended in mid-air above the ashes for 33 hours.",
    scientificNote: "Verified by 54 sworn eyewitnesses and approved by Archbishop Ferdinand de Rye.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=francia&wh=faverney&ct=Faverney,%201608"
  },
  {
    id: "les-ulmes-1668",
    city: "Les Ulmes",
    country: "France",
    year: "1668",
    title: "Miracle of Les Ulmes",
    summary: "During Benediction of the Blessed Sacrament in the parish of Les Ulmes, the consecrated Host in the monstrance transformed into the visible figure of a living man with flowing hair.",
    scientificNote: "Confirmed by Henri Arnauld, Bishop of Angers, after an exhaustive canonical inquiry.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=francia&wh=lesulmes&ct=Les%20Ulmes,%201668"
  },
  {
    id: "bordeaux-1822",
    city: "Bordeaux",
    country: "France",
    year: "1822",
    title: "Miracle of Bordeaux",
    summary: "During Benediction at the Chapel of the Holy Family in Bordeaux, Jesus appeared visibly inside the Host in the monstrance for over twenty minutes, blessing the congregation.",
    scientificNote: "Authenticated by Archbishop Charles-François d'Aviau after interviewing eyewitnesses.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=francia&wh=bordeaux&ct=Bordeaux,%201822"
  },

  // --- GERMANY ---
  {
    id: "bettbrunn-1125",
    city: "Bettbrunn",
    country: "Germany",
    year: "1125",
    title: "Miracle of Bettbrunn",
    summary: "A pious shepherd dropped a consecrated Host he had taken to his farm; nobody could lift it from the ground until the Bishop of Regensburg vowed to build a chapel on the spot.",
    scientificNote: "Approved by Bishop Hartwig I of Regensburg in 1125.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=germania&wh=bettbrunn&ct=Bettbrunn,%201125"
  },
  {
    id: "augsburg-1194",
    city: "Augsburg",
    country: "Germany",
    year: "1194",
    title: "Miracle of Augsburg (Wunderbarliches Gut)",
    summary: "A woman hid a consecrated Host in wax at home; five years later, upon confessing her sin, the Host was found transformed into bleeding Flesh.",
    scientificNote: "Venerated at Holy Cross Church in Augsburg for over 800 years.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=germania&wh=augsburg&ct=Augsburg,%201194"
  },
  {
    id: "walldurn-1330",
    city: "Walldürn",
    country: "Germany",
    year: "1330",
    title: "Miracle of Walldürn",
    summary: "Fr. Heinrich Otto accidentally knocked over the consecrated chalice onto the altar corporal; the spilled wine turned into Blood forming the distinct image of Christ Crucified surrounded by eleven smaller heads of Christ.",
    scientificNote: "Authenticated by Pope Eugene IV in 1445; the corporal is preserved in St. George's Basilica, Walldürn.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=germania&wh=walldurn&ct=Walld%C3%BCrn,%201330"
  },
  {
    id: "wilsnack-1383",
    city: "Wilsnack",
    country: "Germany",
    year: "1383",
    title: "Miracle of Wilsnack (Holy Blood)",
    summary: "After raiders burned the church of Wilsnack to ashes, the parish priest found three consecrated Hosts completely intact on the charred altar, each marked with a drop of fresh Blood.",
    scientificNote: "Confirmed by Pope Urban VI and Pope Eugene IV.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=germania&wh=wilsnack&ct=Wilsnack,%201383"
  },

  // --- INDIA ---
  {
    id: "chirattakonam-2001",
    city: "Chirattakonam (Kerala)",
    country: "India",
    year: "2001",
    title: "Miracle of Chirattakonam",
    summary: "During Eucharistic Adoration at St. Mary's Parish in Trivandrum, three red dots appeared on the Host in the monstrance and formed the clear image of a human face crowned with thorns.",
    scientificNote: "Examined and documented by the Syro-Malankara Catholic Archeparchy of Trivandrum.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=india&wh=chirattakonam&ct=Chirattakonam,%202001"
  },

  // --- MARTINIQUE & REUNION ISLANDS ---
  {
    id: "morne-rouge-1902",
    city: "Morne-Rouge",
    country: "Martinique",
    year: "1902",
    title: "Miracle of Morne-Rouge",
    summary: "Days before Mount Pelée erupted, the image of the Sacred Heart of Jesus crowned with thorns appeared visibly inside the consecrated Host during Exposition for several hours.",
    scientificNote: "Witnessed by the parish priest and parishioners on May 8, 1902.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=martinica&wh=mornerouge&ct=Morne-Rouge,%201902"
  },
  {
    id: "saint-andre-reunion-1902",
    city: "Saint-André",
    country: "Réunion Islands",
    year: "1902",
    title: "Miracle of Saint-André de la Réunion",
    summary: "During Benediction of the Blessed Sacrament, the luminous face of Jesus crowned with thorns appeared inside the consecrated Host in the monstrance.",
    scientificNote: "Confirmed by Bishop Jacques-Paul-Antonin Fabre after a canonical inquiry.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=reunion&wh=saintandre&ct=Saint-Andr%C3%A9%20de%20la%20R%C3%A9union,%201902"
  },

  // --- MEXICO ---
  {
    id: "tixtla-2006",
    city: "Tixtla",
    country: "Mexico",
    year: "2006",
    title: "Miracle of Tixtla",
    summary: "During a parish retreat Mass, a religious sister distributing Communion noticed a Host exuding a reddish substance.",
    scientificNote: "Forensic investigation (2009–2013) led by Dr. Ricardo Castañón Gómez found living human myocardial tissue and type AB blood emerging from inside the Host.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=messico&wh=tixtla&ct=Tixtla,%202006"
  },

  // --- NETHERLANDS (HOLLAND) ---
  {
    id: "meerssen-1222",
    city: "Meerssen",
    country: "Netherlands",
    year: "1222 & 1465",
    title: "Miracle of Meerssen",
    summary: "In 1222, living Blood and water flowed from a consecrated Host during Mass. In 1465, a farmer rescued the miraculous Host unharmed from a burning church.",
    scientificNote: "Venerated in the Basilica of the Blessed Sacrament in Meerssen.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=olanda&wh=meerssen&ct=Meerssen,%201222-1465"
  },
  {
    id: "amsterdam-1345",
    city: "Amsterdam",
    country: "Netherlands",
    year: "1345",
    title: "Miracle of Amsterdam",
    summary: "A dying man vomited after receiving Viaticum; the consecrated Host was placed into a hearth fire according to church custom, yet hovered unscathed amid the flames and was cool to the touch.",
    scientificNote: "Authenticated by the Bishop of Utrecht in 1346; commemorated annually by the silent Stille Omgang procession.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=olanda&wh=amsterdam&ct=Amsterdam,%201345"
  },
  {
    id: "alkmaar-1429",
    city: "Alkmaar",
    country: "Netherlands",
    year: "1429",
    title: "Miracle of Alkmaar",
    summary: "At his first Mass, Fr. Folkert accidentally spilled consecrated wine onto his chasuble; when washed, the stains turned into fresh Blood that could not be removed.",
    scientificNote: "Confirmed by the Bishop of Utrecht in 1433.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=olanda&wh=alkmaar&ct=Alkmaar,%201429"
  },

  // --- PERU ---
  {
    id: "eten-1649",
    city: "Eten",
    country: "Peru",
    year: "1649",
    title: "Miracle of Eten (Divino Niño)",
    summary: "During Exposition of the Blessed Sacrament on the feast of Corpus Christi and again on July 22, the Divine Child Jesus appeared inside the Host dressed in a purple tunic.",
    scientificNote: "Sworn testimonies recorded by Franciscan friars and approved by diocesan authorities in Trujillo.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=peru&wh=eten&ct=Eten,%201649"
  },

  // --- POLAND ---
  {
    id: "krakow-1345",
    city: "Kraków",
    country: "Poland",
    year: "1345",
    title: "Miracle of Kraków",
    summary: "Thieves stole a monstrance from All Saints Church and threw it into a marsh; bright beams of light shone from the swamp until clergy recovered the Host completely intact.",
    scientificNote: "King Casimir the Great built the Church of Corpus Christi in Kraków to honor the miracle.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=polonia&wh=cracovia&ct=Krakow,%201345"
  },
  {
    id: "poznan-1399",
    city: "Poznań",
    country: "Poland",
    year: "1399",
    title: "Miracle of Poznań",
    summary: "Three consecrated Hosts stolen from a Dominican church were pierced with knives and bled profusely; thrown into a marsh, they floated in the air surrounded by light.",
    scientificNote: "Venerated at the Church of Corpus Christi in Poznań.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=polonia&wh=poznan&ct=Poznan,%201399"
  },
  {
    id: "sokolka-2008",
    city: "Sokółka",
    country: "Poland",
    year: "2008",
    title: "Miracle of Sokółka",
    summary: "A consecrated Host dropped during Communion was placed in a vasculum of water and developed a red clot resembling living heart tissue.",
    scientificNote: "Independent pathology exams at the Medical University of Białystok showed myocardial muscle fibers seamlessly interwoven with the wheat bread structure.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=polonia&wh=sokolka&ct=Sok%C3%B3%C5%82ka%202008"
  },
  {
    id: "legnica-2013",
    city: "Legnica",
    country: "Poland",
    year: "2013",
    title: "Miracle of Legnica",
    summary: "On Christmas Day, a consecrated Host fell to the floor and was placed in water to dissolve, developing a distinct red coloration.",
    scientificNote: "Department of Forensic Medicine in Szczecin identified fragmented human heart muscle tissue undergoing signs of severe agony.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=polonia&wh=legnica&ct=Legnica,%202013"
  },

  // --- PORTUGAL ---
  {
    id: "santarem-1247",
    city: "Santarém",
    country: "Portugal",
    year: "1247",
    title: "Miracle of Santarém",
    summary: "A woman hid a consecrated Host in her veil to use in a love potion, but it began bleeding profusely and emitted bright rays of light inside a wooden chest at her home.",
    scientificNote: "The crystal ampoule containing the bleeding Host is preserved in the Church of St. Stephen in Santarém.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=portogallo&wh=santarem&ct=Santar%C3%A9m,%201247"
  },

  // --- SPAIN ---
  {
    id: "ivorra-1010",
    city: "Ivorra",
    country: "Spain",
    year: "1010",
    title: "Miracle of Ivorra",
    summary: "While Fr. Bernat Oliver doubted the Real Presence during Mass, the consecrated wine turned into living Blood and overflowed the chalice onto the altar.",
    scientificNote: "Authenticated by Pope Sergius IV in 1011.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=spagna&wh=ivorra&ct=Ivorra,%201010"
  },
  {
    id: "caravaca-1231",
    city: "Caravaca de la Cruz",
    country: "Spain",
    year: "1231",
    title: "Miracle of Caravaca de la Cruz",
    summary: "While a captive priest celebrated Mass before the Moorish ruler of Murcia without a cross on the altar, two angels descended bearing a patriarchal cross, and the Christ Child appeared in the Host.",
    scientificNote: "Confirmed by numerous popes; venerated at the Basilica of the Vera Cruz.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=spagna&wh=caravaca&ct=Caravaca%20de%20la%20Cruz,%201231"
  },
  {
    id: "daroca-1239",
    city: "Daroca",
    country: "Spain",
    year: "1239",
    title: "Miracle of Daroca",
    summary: "Six consecrated Hosts hidden in a corporal before a battle were found soaked in living Blood upon the troops' victorious return.",
    scientificNote: "The blood-stained corporal is preserved in the Collegiate Basilica of Santa María in Daroca.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=spagna&wh=daroca&ct=Daroca,%201239"
  },
  {
    id: "ocebreiro-1300",
    city: "O'Cebreiro",
    country: "Spain",
    year: "1300",
    title: "Miracle of O'Cebreiro",
    summary: "During a fierce winter snowstorm along the Camino de Santiago, a monk mocked a peasant who braved the blizzard for Mass; at the consecration, the Host turned into living Flesh and the wine into Blood.",
    scientificNote: "Authenticated by Pope Innocent VIII in 1487; preserved in the Sanctuary of O'Cebreiro.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=spagna&wh=ocebreiro&ct=O'Cebreiro,%201300"
  },
  {
    id: "alboraya-almacera-1348",
    city: "Alboraya-Almácera",
    country: "Spain",
    year: "1348",
    title: "Miracle of Alboraya-Almácera",
    summary: "When a priest bringing Viaticum fell into a flooded ravine, three fish emerged from the water holding the consecrated Hosts upright in their mouths until he retrieved them.",
    scientificNote: "Commemorated in both Alboraya and Almácera in Valencia.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=spagna&wh=alboraya&ct=Alboraya-Almac%C3%A9ra,%201348"
  },
  {
    id: "zaragoza-1427",
    city: "Zaragoza",
    country: "Spain",
    year: "1427",
    title: "Miracle of Zaragoza",
    summary: "A stolen consecrated Host hidden inside a woman's chest transformed into a radiant image of the Child Jesus surrounded by light.",
    scientificNote: "Preserved in the Cathedral of La Seo in Zaragoza.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=spagna&wh=zaragoza&ct=Zaragoza,%201427"
  },
  {
    id: "montserrat-1657",
    city: "Montserrat",
    country: "Spain",
    year: "1657",
    title: "Miracle of Montserrat",
    summary: "During Mass at the Monastery of Montserrat, a young girl saw a radiant crown and the Infant Jesus inside the consecrated Host, leading to her father's immediate conversion.",
    scientificNote: "Recorded in the archives of Montserrat Abbey.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=spagna&wh=montserrat&ct=Montserrat,%201657"
  },

  // --- SWITZERLAND ---
  {
    id: "ettiswil-1447",
    city: "Ettiswil",
    country: "Switzerland",
    year: "1447",
    title: "Miracle of Ettiswil",
    summary: "A stolen consecrated Host thrown into a nettle bush hovered in the air arranged in the shape of a glowing seven-petaled flower.",
    scientificNote: "Approved by the Bishop of Constance; venerated in the Chapel of the Sacrament in Ettiswil.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=svizzera&wh=ettiswil&ct=Ettiswil,%201447"
  },

  // --- VENEZUELA ---
  {
    id: "betania-1991",
    city: "Betania",
    country: "Venezuela",
    year: "1991",
    title: "Miracle of Betania",
    summary: "During Midnight Mass on December 8, 1991, Fr. Otty Ossa Aristizábal broke the consecrated Host and saw fresh Blood flowing from one half.",
    scientificNote: "Bishop Pio Bello Ricardo declared the miracle authentic after medical tests confirmed fresh human blood of type AB.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=venezuela&wh=betania&ct=Betania,%201991"
  },
  ,
  // --- ADDITIONAL NOTABLE MIRACLES ---
  {
    id: "alatri-1228",
    city: "Alatri",
    country: "Italy",
    year: "1228",
    title: "Miracle of Alatri",
    summary: "A young woman hid a consecrated Host in a cloth; three days later, she found the Host transformed into fragrant living Flesh.",
    scientificNote: "Authenticated by Pope Gregory IX in his bull Fraternitatis Tuae (1228); preserved in St. Paul's Cathedral, Alatri.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=alatri&ct=Alatri,%201228"
  },
  {
    id: "assisi-1240",
    city: "Assisi",
    country: "Italy",
    year: "1240",
    title: "Miracle of St. Clare of Assisi",
    summary: "When invading soldiers scaled the walls of San Damiano Convent, an ill St. Clare carried a silver pyx with the Blessed Sacrament to the window, causing the attackers to flee in terror.",
    scientificNote: "Documented in the canonical process for St. Clare's canonization (1253) by eyewitness nuns.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=assisi&ct=Saint%20Clare%20of%20Assisi,%201240"
  },
  {
    id: "offida-1273",
    city: "Offida",
    country: "Italy",
    year: "1273–1280",
    title: "Miracle of Offida",
    summary: "A woman placed a consecrated Host on a hot tile over coals; the Host transformed into bleeding Flesh and could not be burned.",
    scientificNote: "Verified by multiple bishops and popes; the relic is housed in a silver cross reliquary in Offida.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=offida&ct=Offida,%201273-1280"
  },
  {
    id: "cascia-1330",
    city: "Cascia",
    country: "Italy",
    year: "1330",
    title: "Miracle of Cascia",
    summary: "A priest carrying a consecrated Host inside his breviary to a sick farmer opened the book to find the Host transformed into a clot of fresh Blood staining both pages.",
    scientificNote: "The blood-stained breviary page shows the profile of a human face and is kept in the Basilica of St. Rita in Cascia.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=cascia&ct=Cascia,%201330"
  },
  {
    id: "macerata-1356",
    city: "Macerata",
    country: "Italy",
    year: "1356",
    title: "Miracle of Macerata",
    summary: "During Mass, a priest who doubted the Real Presence broke the Host and witnessed Blood gush forth onto the corporal and into the chalice.",
    scientificNote: "Canonical investigation opened immediately by Bishop Nicolò da San Martino; preserved in Macerata Cathedral.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=italia&wh=macerata&ct=Macerata,%201356"
  },
  {
    id: "blanot-1331",
    city: "Blanot",
    country: "France",
    year: "1331",
    title: "Miracle of Blanot",
    summary: "On Easter Sunday, a particle of a consecrated Host fell onto the altar cloth and turned into a drop of fresh Blood that stained the linen.",
    scientificNote: "Investigated by the Bishop of Autun in 1331; the blood-stained cloth is still venerated in Blanot.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=francia&wh=blanot&ct=Blanot,%201331"
  },
  {
    id: "faverney-1608",
    city: "Faverney",
    country: "France",
    year: "1608",
    title: "Miracle of Faverney",
    summary: "A fire destroyed the wooden Pentecost repository in Faverney Abbey, but the monstrance containing two consecrated Hosts hovered suspended in mid-air above the ashes for 33 hours.",
    scientificNote: "Verified by 54 sworn eyewitnesses and approved by Archbishop Ferdinand de Rye.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=francia&wh=faverney&ct=Faverney,%201608"
  },
  {
    id: "walldurn-1330",
    city: "Walldürn",
    country: "Germany",
    year: "1330",
    title: "Miracle of Walldürn",
    summary: "Spilled consecrated wine turned into Blood on the altar corporal, forming the distinct image of Christ Crucified surrounded by eleven smaller heads of Christ.",
    scientificNote: "Authenticated by Pope Eugene IV in 1445; preserved in St. George's Basilica, Walldürn.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=germania&wh=walldurn&ct=Walld%C3%BCrn,%201330"
  },
  {
    id: "amsterdam-1345",
    city: "Amsterdam",
    country: "Netherlands",
    year: "1345",
    title: "Miracle of Amsterdam",
    summary: "A consecrated Host placed into a hearth fire hovered unscathed amid the flames and remained cool to the touch.",
    scientificNote: "Authenticated by the Bishop of Utrecht in 1346; commemorated annually by the silent Stille Omgang procession.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=olanda&wh=amsterdam&ct=Amsterdam,%201345"
  },
  {
    id: "ivorra-1010",
    city: "Ivorra",
    country: "Spain",
    year: "1010",
    title: "Miracle of Ivorra",
    summary: "While Fr. Bernat Oliver doubted the Real Presence during Mass, the consecrated wine turned into living Blood and overflowed the chalice onto the altar.",
    scientificNote: "Authenticated by Pope Sergius IV in 1011.",
    officialLink: "https://www.miracolieucaristici.org/en/liste/scheda.html?nat=spagna&wh=ivorra&ct=Ivorra,%201010"
  }
];
