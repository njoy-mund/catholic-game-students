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
