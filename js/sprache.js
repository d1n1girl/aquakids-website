// Zweisprachigkeit Deutsch und Englisch.
//
// So funktioniert es: Schlüssel ist der deutsche Text selbst, Wert die
// englische Übersetzung. Wird ein deutscher Text geändert, findet die
// Umschaltung ihn nicht mehr und lässt ihn auf Deutsch stehen. Lieber
// deutsch als falsch übersetzt. Mit pruefeUebersetzungen() in der Konsole
// lässt sich jederzeit auflisten, was noch keine Übersetzung hat.

const TEXTE_EN = {
  // Navigation und Kopfzeile
  "Startseite": "Home",
  "Über mich": "About me",
  "Unterricht": "Lessons",
  "Preise": "Prices",
  "Schwimmkurse": "Courses",
  "Kursorte": "Locations",
  "Kontakt": "Contact",
  "Kundenportal": "Client portal",
  "Neukunden buchen direkt online": "New clients book online",
  "Im Kundenportal registrierst du dich und buchst sofort einen Termin. Einen Platz buchen ist kostenlos.": "In the client portal you register and book a lesson right away. Booking a place is free of charge.",
  "Handynummer bei der Registrierung angeben": "Provide your mobile number when you register",
  "Kostenlos absagen bis 24 Stunden vorher": "Cancel free of charge up to 24 hours before",
  "Spätere Absagen: Kostenpauschale": "Later cancellations: flat fee applies",
  "Zum Kundenportal": "Go to the client portal",
  "Platz anfragen": "Request a place",
  "Kennenlernstunde 40 €": "Trial lesson €40",
  "Hauptnavigation": "Main navigation",
  "Menü öffnen": "Open menu",

  // Start
  "Schwimmen lernen mit Spaß in Mannheim & Heidelberg":
    "Learning to swim with fun in Mannheim and Heidelberg",
  "Privater 1:1-Schwimmunterricht für Kinder ab 6 Jahren.":
    "Private one to one swimming lessons for children aged 6 and up.",
  "Kennenlernstunde vereinbaren": "Book a first lesson",
  "Kontakt aufnehmen": "Get in touch",

  // Über mich
  "Ich bin Nadine, 22, aus Mannheim. Geduldig, spielerisch, durchsetzungsstark, energiegeladen und rücksichtsvoll. Ich habe ADHS, bin kreativ und liebe es, spielerisch Blödsinn zu machen.":
    "I am Nadine, 22, from Mannheim. Patient, playful, assertive, full of energy and considerate. I have ADHD, I am creative and I love being playfully silly.",
  "Schwimmabzeichen Bronze, Silber und Gold": "Swimming badges bronze, silver and gold",
  "Rettungsschwimmabzeichen Silber seit Dezember 2025, alle 2 Jahre aufgefrischt":
    "Silver lifesaving badge since December 2025, refreshed every 2 years",
  "Trainerlizenz bei der DLRG": "DLRG coaching licence",
  "Teil 1 und 2 von 8 abgeschlossen, voraussichtlich fertig im Dezember 2027":
    "Parts 1 and 2 of 8 completed, expected to finish in December 2027",
  "Teil 1 und 2 von 8 abgeschlossen, das sind 25 Prozent":
    "Parts 1 and 2 of 8 completed, that is 25 per cent",
  "Erste-Hilfe-Kurs, alle 2 Jahre aufgefrischt": "First aid course, refreshed every 2 years",
  "Erfahrung in einer Schwimmschule seit Juni 2025":
    "Working at a swimming school since June 2025",
  "Unterricht auf Deutsch und Englisch": "Lessons in German and English",
  "Bewertungen auf Google ansehen": "Read the reviews on Google",
  "Dieses Foto groß anzeigen": "View this photo larger",

  // Ablauf
  "So läuft der Unterricht ab": "How the lessons work",
  "Meist lernt dein Kind die Technik in zehn Stunden, bei ängstlichen Kindern kann es länger dauern. Danach folgt eine Pause, in der sich das Gelernte festigt.":
    "Most children learn the technique in ten lessons; anxious children may need longer. A break follows, in which what they learned settles in.",
  "Feedback": "Feedback",
  "Deutsch": "German",
  "English": "English",
  "Sprache wählen": "Choose language",
  "4. bis 6.": "4th to 6th",
  "Feedback zum Fortschritt": "Feedback on progress",
  "Zwischen der vierten und der sechsten Schwimmstunde bekommst du Feedback zum Fortschritt und zum Verhalten im Wasser. Dazu schätze ich ein, nach welcher Stunde die Pause sinnvoll ist.":
    "Between the fourth and the sixth lesson you get feedback on progress and on how your child behaves in the water. I also judge after which lesson the break makes sense.",
  "Absage bis 24 Std. vorher kostenfrei, danach wird die Stunde berechnet und kann nicht kostenfrei nachgeholt werden":
    "Free cancellation up to 24 hours before; after that the lesson is charged and cannot be made up free of charge",
  "Pause, anderthalb bis zwei Monate": "Break, one and a half to two months",
  "Stunde 0 bis 10. Tippe auf die Abschnitte für Details.":
    "Lesson 0 to 10. Tap a section for details.",
  "Kennenlernstunde": "First lesson",
  "Die Eltern kommen mit ins Wasser. Wir besprechen das Vorgehen, planen die nächsten Stunden und ich schätze grob ein, wo dein Kind gerade steht.":
    "Parents come into the water too. We talk through the plan, schedule the next lessons and I get a rough idea of where your child stands.",
  "4 bis 6": "4 to 6",
  "Du bekommst eine neue Rückmeldung zum Fortschritt und zum Verhalten im Wasser. Dazu schätze ich ein, nach welcher Stunde die Pause sinnvoll ist.":
    "You get fresh feedback on progress and on how your child behaves in the water. I also judge after which lesson the break makes sense.",
  "8 bis 10": "8 to 10",
  "Die Pause beginnt": "The break begins",
  "Nach der achten, neunten oder zehnten Stunde folgt eine Pause von etwa anderthalb bis zwei Monaten. Die Pause ist dafür da, dass ihr selbst ins Schwimmbad geht und übt. Ich empfehle, wöchentlich mit der gelernten Technik schwimmen zu gehen und dabei Ausdauer und Kraft aufzubauen. Die Technik sitzt dann, jetzt braucht es Strecke.":
    "After the eighth, ninth or tenth lesson there is a break of roughly one and a half to two months. The break is there for you to go to the pool yourselves and practise. I recommend swimming weekly using the technique learned, building up stamina and strength. The technique is there by then, now it needs distance.",
  "danach": "after",
  "Zurück im Wasser": "Back in the water",
  "Nach der Pause verbessern wir die Technik noch einmal, wenn nötig in weiteren Stunden. Außerdem bespreche ich, welches Abzeichen als Nächstes sinnvoll ist und wo du es abnehmen lassen kannst. Ab Ende 2027 nehme ich Abzeichen auch selbst ab.":
    "After the break we refine the technique once more, in further lessons if needed. I also advise which badge makes sense next and where you can take it. From the end of 2027 I will award badges myself as well.",
  "Kinder, die aus der Pause zurückkommen, bekommen bei mir bevorzugt einen Platz.":
    "Children returning from the break get priority for a place with me.",
  "Warum der Unterricht so aufgebaut ist": "Why the lessons are built this way",
  "Kinder sollen die Technik in zehn Schwimmstunden lernen, nicht in endlos laufenden Kursen.":
    "Children should learn the technique in ten lessons, not in courses that run on forever.",
  "So bleiben die Wartelisten kurz und mehr Kinder kommen an einen Platz.":
    "That keeps the waiting lists short and gets more children a place.",
  "Im Unterricht geht es nur um Technik, ohne gleichzeitig Ausdauer und Kraft leisten zu müssen.":
    "Lessons are about technique only, without having to deliver stamina and strength at the same time.",
  "Das spart Zeit, Geld und Nerven, auf beiden Seiten.":
    "That saves time, money and nerves, on both sides.",
  "1:1-Betreuung": "One to one teaching",
  "Direktes Feedback": "Direct feedback",
  "Sicherheit im Wasser": "Safety in the water",
  "Flexible Termine": "Flexible appointments",

  // Preise
  "🐳 Begrenzte Plätze": "🐳 Limited places",
  "✔ Festpreise.": "✔ Fixed prices.",
  "✔ Keine Fahrtkosten.": "✔ No travel costs.",
  "✔ Keine versteckten Kosten.": "✔ No hidden costs.",
  "Endpreise, keine Umsatzsteuer.": "Final prices, no VAT.",
  "30 Minuten · einmalig pro Kind": "30 minutes · once per child",
  "Wassergewöhnung und Levelcheck, ohne Verpflichtung.":
    "Getting used to the water and a level check, with no commitment.",
  "Per WhatsApp anfragen": "Ask via WhatsApp",
  "Privatunterricht": "Private lessons",
  "45 Minuten · 1:1": "45 minutes · one to one",
  "Bei guter Konzentration bis 50 Minuten.":
    "Up to 50 minutes when concentration is good.",
  "Zehnerkarte:": "Ten lesson card:",
  "💙 Günstiger zu zweit": "💙 Cheaper as a pair",
  "Duo-Unterricht": "Duo lessons",
  "45 Minuten · zwei Kinder": "45 minutes · two children",
  "pro Kind": "per child",
  "Zwei Kinder mit ähnlichem Können.": "Two children of similar ability.",
  "Kein zweites Kind zur Hand?": "No second child to hand?",
  "Ich suche ein passendes Partnerkind": "I will find a matching partner child",
  "Gut zu wissen": "Good to know",
  "Zehnerkarten und Gutscheine 3 Jahre gültig":
    "Ten lesson cards and vouchers valid for 3 years",
  "Absage bis 24 Std. vorher kostenfrei": "Free cancellation up to 24 hours before",
  "Zahlung per Überweisung": "Payment by bank transfer",
  "Badeintritt fürs Kind nicht im Preis enthalten, in Seckenheim fällt keiner an. Meinen eigenen Eintritt zahle ich selbst":
    "Pool entry for the child is not included; in Seckenheim there is none. I pay my own entry myself",
  "Alle Bedingungen im Einzelnen stehen in den": "All conditions in detail are in the",
  "AGB": "terms and conditions",
  "Extras": "Extras",
  "Weiterempfehlen lohnt sich": "Recommending pays off",
  "Schwimmstunden verschenken": "Give swimming lessons as a gift",
  "Gutschein anfragen": "Request a voucher",

  // Kurse
  "Meine Schwimmkurse": "My courses",
  "Technik in rund zehn Stunden": "Technique in about ten lessons",
  "Technikerlernkurs": "Technique course",
  "Sicher im Wasser fühlen und Auftrieb spüren":
    "Feeling safe in the water and sensing buoyancy",
  "Vorankommen im Wasser": "Moving forward in the water",
  "Saubere Schwimmtechnik aufbauen": "Building a clean swimming technique",
  "Meist sitzt die Technik nach zehn Schwimmstunden":
    "Usually the technique is there after ten lessons",
  "Danach folgt die Pause, in der ihr selbst ins Schwimmbad geht und übt.":
    "Then comes the break, in which you go to the pool yourselves and practise.",
  "Ab Dezember 2027": "From December 2027",
  "Abzeichenabnahme": "Badge assessment",
  "Seepferdchen, Bronze, Silber und Gold": "Seepferdchen, bronze, silver and gold",
  "Abnahme bei mir, sobald die Schwimmtrainer-Lizenz der DLRG abgeschlossen ist":
    "Assessed by me as soon as the DLRG swimming coach licence is complete",
  "Voraussichtlich ab Dezember 2027": "Expected from December 2027",
  "Anmeldung ist schon jetzt möglich": "You can register already",
  "Jetzt vormerken lassen": "Put your name down now",
  "Ferienkarte, Start April 2027": "Holiday card, starting April 2027",
  "Intensivkurs": "Intensive course",
  "In den Ferien bis zu 3 Termine pro Woche":
    "Up to 3 lessons per week during the holidays",
  "In Seckenheim, Mannheim, Privatpool, ohne Badeintritt":
    "In Seckenheim, Mannheim, private pool, no entry fee",
  "Als Ferienkarte buchbar": "Bookable as a holiday card",
  "Platz zum Zusehen für die Eltern": "Room for parents to watch",
  "Ferienzeiten:": "Holiday periods:",
  "Osterferien · Pfingstferien · Sommerferien":
    "Easter holidays · Whitsun holidays · summer holidays",
  "Die Intensivbetreuung gilt nur für die Dauer der Ferien. Außerhalb der Ferien findet der Unterricht einmal pro Woche statt.":
    "The intensive format applies only for the duration of the holidays. Outside the holidays lessons take place once a week.",
  "Start im April 2027 in den Osterferien":
    "Starting in April 2027 during the Easter holidays",
  "Tickets im Vorverkauf ab Mitte Dezember":
    "Tickets on advance sale from mid December",
  "Platz sichern oder Warteliste": "Secure a place or join the waiting list",
  "Schwimmbrillen, Tauchequipment und Schlori-Schwimmkissen stelle ich zu jeder Einheit.":
    "I provide goggles, diving equipment and swimming cushions for every lesson.",
  "Erwachsene unterrichte ich auf Anfrage.": "I teach adults on request.",

  // Abzeichen
  "Anforderungen der Abzeichen": "Badge requirements",
  "Die offizielle Abnahme übernimmt das Schwimmbad bzw. eine Prüfstelle.":
    "The official assessment is done by the pool or an examination centre.",
  "Sprung vom Beckenrand": "Jump from the poolside",
  "25 m Schwimmen in Bauch- oder Rückenlage": "25 m swimming on front or back",
  "Gegenstand aus schultertiefem Wasser holen":
    "Retrieving an object from shoulder deep water",
  "Baderegeln kennen": "Knowing the pool safety rules",
  "Bronze": "Bronze",
  "Silber": "Silver",
  "Gold": "Gold",
  "Kopfsprung": "Head first dive",
  "15 Minuten schwimmen, mindestens 200 m": "15 minutes swimming, at least 200 m",
  "Sprung vom 1-Meter-Brett": "Jump from the 1 metre board",
  "Ca. 2 m tief tauchen und Gegenstand holen":
    "Diving about 2 m deep and retrieving an object",
  "20 Minuten schwimmen, mindestens 400 m": "20 minutes swimming, at least 400 m",
  "Sprung aus 3 m Höhe (oder zwei 1-Meter-Sprünge)":
    "Jump from 3 m (or two jumps from 1 m)",
  "Zweimal ca. 2 m tief tauchen": "Diving about 2 m deep twice",
  "10 m Streckentauchen": "10 m underwater swimming",
  "Baderegeln und Grundlagen der Selbstrettung":
    "Pool safety rules and the basics of self rescue",
  "30 Minuten schwimmen, mindestens 800 m": "30 minutes swimming, at least 800 m",
  "Kraul-, Brust- und Rückenschwimmen": "Front crawl, breaststroke and backstroke",
  "10 m Streckentauchen ohne Abstoßen": "10 m underwater swimming without pushing off",
  "Dreimal ca. 2 m tief tauchen, innerhalb von 3 Minuten":
    "Diving about 2 m deep three times within 3 minutes",
  "50 m Transportschwimmen": "50 m towing another swimmer",
  "Baderegeln und Hilfe bei Bade-, Boots- und Eisunfällen":
    "Pool safety rules and helping in swimming, boating and ice accidents",
  "Rettungsschwimmabzeichen (DRSA)": "Lifesaving badge (DRSA)",
  "Voraussetzung: keine, ab ca. 12 Jahren": "Requirement: none, from about age 12",
  "200 m schwimmen in max. 10 Minuten": "200 m swimming in no more than 10 minutes",
  "100 m in Kleidung schwimmen, danach unter Wasser ausziehen":
    "100 m swimming in clothing, then undressing under water",
  "Zwei Tieftauchgänge, Ring aus 2 bis 3 m Tiefe holen":
    "Two deep dives, retrieving a ring from 2 to 3 m",
  "Befreiungsgriffe und Rettungstransport": "Release grips and rescue towing",
  "Grundlagen Wiederbelebung": "Basics of resuscitation",
  "Voraussetzung: Rettungsschwimmabzeichen Bronze, ab ca. 14 Jahren":
    "Requirement: bronze lifesaving badge, from about age 14",
  "400 m schwimmen in max. 15 Minuten": "400 m swimming in no more than 15 minutes",
  "300 m in Kleidung schwimmen, danach ausziehen":
    "300 m swimming in clothing, then undressing",
  "Sprung aus 3 m Höhe": "Jump from 3 m",
  "Drei Tieftauchgänge aus 3 bis 5 m Tiefe": "Three deep dives from 3 to 5 m",
  "50 m Transportschwimmen in unter 90 Sekunden":
    "50 m towing another swimmer in under 90 seconds",
  "Aktuelle Erste-Hilfe-Ausbildung nötig": "Current first aid training required",
  "Voraussetzung: Rettungsschwimmabzeichen Silber, ab ca. 16 Jahren":
    "Requirement: silver lifesaving badge, from about age 16",
  "300 m Flossenschwimmen in max. 6 Minuten, davon 50 m Schleppen in Kleidung":
    "300 m fin swimming in no more than 6 minutes, including 50 m towing in clothing",
  "300 m Schwimmen in Kleidung in max. 9 Minuten, danach im Wasser ausziehen":
    "300 m swimming in clothing in no more than 9 minutes, then undressing in the water",
  "30 m Streckentauchen, mind. 8 von 10 Ringen auf 20 m Strecke sammeln":
    "30 m underwater swimming, collecting at least 8 of 10 rings over 20 m",
  "Drei Tieftauchgänge in Kleidung (kopf- und fußwärts) in 3 Minuten, dabei zwei Ringe aus ca. 3 bis 5 m Tiefe holen":
    "Three deep dives in clothing (head first and feet first) in 3 minutes, retrieving two rings from about 3 to 5 m",
  "Aktuelle Erste-Hilfe-Ausbildung und ärztliches Attest nötig":
    "Current first aid training and a medical certificate required",

  // Kursorte
  "Montag": "Monday",
  "Dienstag": "Tuesday",
  "Mittwoch": "Wednesday",
  "Donnerstag": "Thursday",
  "Freitag": "Friday",
  "Samstag": "Saturday",
  "Intensivkurse": "Intensive courses",
  "Mannheim, Privatpool, ohne Badeintritt": "Mannheim, private pool, no entry fee",
  "Nach Absprache": "By arrangement",
  "Bei dir zu Hause": "At your home",
  "Im eigenen Pool, zum gleichen Festpreis": "In your own pool, at the same fixed price",
  "Die Uhrzeit stimmen wir bei der Anfrage ab. Der Badeintritt wird vor Ort bezahlt, außer in Seckenheim.":
    "We agree the time when you enquire. Pool entry is paid on site, except in Seckenheim.",

  // FAQ
  "Kurz & knapp": "In brief",
  "Ab welchem Alter kann mein Kind teilnehmen?": "From what age can my child join?",
  "Muss mein Kind bereits schwimmen können?": "Does my child need to swim already?",
  "Nein, die meisten starten bei mir ganz am Anfang.":
    "No, most children start with me right at the beginning.",
  "Was muss ich mitbringen?": "What should we bring?",
  "Badekleidung und ein Handtuch. Schwimmbrille und Zubehör stelle ich.":
    "Swimwear and a towel. I provide goggles and equipment.",
  "Wie viele Stunden werden ungefähr gebraucht?": "Roughly how many lessons are needed?",
  "Was passiert, wenn mein Kind krank ist?": "What happens if my child is ill?",
  "Bis 24 Stunden vorher per WhatsApp, Telefon oder E-Mail absagen, dann entstehen keine Kosten und wir finden einen Ersatztermin. Bei späterer Absage wird die Stunde berechnet. Ferienkurse werden nicht nachgeholt, den Platz kannst du aber an ein anderes Kind weitergeben.":
    "Cancel at least 24 hours ahead via WhatsApp, phone or email; then there is no charge and we find a new date. Later cancellations are charged. Holiday course sessions are not made up, but you can pass the place on to another child.",
  "Wie melde ich mich an?": "How do I sign up?",
  "Per WhatsApp, Anruf oder über das Formular unten.":
    "By WhatsApp, by phone or using the form below.",

  // Kontakt und Formulare
  "Bereit für die ersten Schwimmzüge? 🐳": "Ready for the first strokes? 🐳",
  "Schreib mir per WhatsApp oder nutze das Formular.":
    "Write to me on WhatsApp or use the form.",
  "Jetzt unkompliziert Kennenlernstunde anfragen":
    "Request a first lesson, quick and easy",
  "Du kannst mich jederzeit anrufen. Ich rufe so schnell wie möglich zurück.":
    "You can call me any time. I will call back as soon as I can.",
  "Per WhatsApp schreiben": "Write on WhatsApp",
  "Dein Name (Elternteil oder du selbst)": "Your name (parent or yourself)",
  "Name des Kindes (falls zutreffend)": "Child's name (if applicable)",
  "Gewünschter Kurs": "Preferred course",
  "Bitte wählen": "Please choose",
  "Abzeichenabnahme (ab Dezember 2027)": "Badge assessment (from December 2027)",
  "Intensivkurs in den Ferien": "Intensive course in the holidays",
  "Erwachsene/r": "Adult",
  "Alter": "Age",
  "Wunschort": "Preferred location",
  "Neckarau (Dienstag, Nov. bis März)": "Neckarau (Tuesday, Nov to March)",
  "Eppelheim (Mittwoch, Nov. bis März)": "Eppelheim (Wednesday, Nov to March)",
  "Heddesheim (Donnerstag, Nov. bis März)": "Heddesheim (Thursday, Nov to March)",
  "Weinheim (Freitag, Nov. bis März)": "Weinheim (Friday, Nov to March)",
  "Rohrbach (Samstag, Nov. bis März)": "Rohrbach (Saturday, Nov to March)",
  "Seckenheim (April bis Okt.)": "Seckenheim (April to Oct)",
  "Bei mir zu Hause (eigener Pool, Nov. bis März)": "At my home (own pool, Nov to March)",
  "Flexibel": "Flexible",
  "Wunschtermin": "Preferred date",
  "Einzel- oder Duo-Unterricht?": "Single or duo lessons?",
  "Einzelunterricht": "Single lessons",
  "Gewünschtes Angebot": "Preferred offer",
  "Noch unsicher / bitte beraten": "Not sure yet, please advise",
  "Nachricht (optional)": "Message (optional)",
  "Ich akzeptiere die": "I accept the",
  "und die": "and the",
  "Per WhatsApp senden": "Send via WhatsApp",
  "Schon bei mir gewesen? Scannen und auf Google bewerten.": "Had lessons with me? Scan and leave a Google review.",
  "Per E-Mail senden": "Send by email",
  "Wie ich mit deinen Angaben umgehe, steht in der": "How I handle your details is explained in the",
  "Beim Absenden öffnet sich WhatsApp oder dein E-Mail-Programm mit vorausgefüllter Nachricht. Erst wenn du sie dort abschickst, erreicht sie mich.":
    "Sending opens WhatsApp or your email app with a prepared message. It only reaches me once you send it there.",
  "Endpreise, keine Umsatzsteuer. Badeintritt kommt dazu, außer in Seckenheim.":
    "Final prices, no VAT. Pool entry is extra, except in Seckenheim.",
  "Ferienkurse haben feste Termine: Verpasste Einheiten werden nicht nachgeholt und nicht erstattet. Kann dein Kind nicht kommen, darfst du den Platz nach kurzer Nachricht an ein anderes Kind weitergeben.":
    "Holiday courses have fixed dates: missed sessions are not made up or refunded. If your child can't come, you may pass the place on to another child after letting me know.",
  "November bis März": "November to March",
  "April bis Oktober": "April to October",
  "Alle Kurse": "All courses",
  "Mannheim, beim Rathaus, Privatpool, ohne Badeintritt": "Mannheim, near the town hall, private pool, no entry fee",
  "Datenschutzerklärung": "privacy policy",
  "Anfrage senden": "Send enquiry",
  "Beim Absenden öffnet sich WhatsApp mit vorausgefüllter Nachricht. Erst wenn du sie dort abschickst, erreicht sie mich.":
    "Sending opens WhatsApp with a prepared message. It only reaches me once you send it there.",
  "Intensivkurs in den Ferien: Platz sichern oder Warteliste":
    "Intensive course in the holidays: secure a place or join the waiting list",
  "Start im April 2027 in den Osterferien, Kursort Seckenheim in Mannheim. Tickets im Vorverkauf ab Mitte Dezember.":
    "Starting in April 2027 during the Easter holidays, held in Seckenheim, Mannheim. Tickets on advance sale from mid December.",
  "Welche Ferien": "Which holidays",
  "Osterferien": "Easter holidays",
  "Pfingstferien": "Whitsun holidays",
  "Sommerferien": "Summer holidays",
  "Ich möchte": "I would like to",
  "Platz reservieren": "Reserve a place",
  "Auf die Warteliste": "Join the waiting list",
  "Dein Name": "Your name",
  "Name des Kindes": "Child's name",
  "Alter des Kindes": "Child's age",
  "Termine pro Woche": "Lessons per week",
  "2 Termine": "2 lessons",
  "3 Termine": "3 lessons",
  "Uhrzeit": "Time of day",
  "Vormittags": "Mornings",
  "Nachmittags": "Afternoons",
  "Beides möglich": "Either works",
  "Gewünschte Tage (mehrere möglich)": "Preferred days (several possible)",
  "Beim Absenden öffnet sich WhatsApp mit vorausgefüllter Nachricht. Erst wenn du sie dort abschickst, erreicht sie mich. Ein Platz ist erst nach meiner Bestätigung reserviert.":
    "Sending opens WhatsApp with a prepared message. It only reaches me once you send it there. A place is reserved only after I confirm it.",
  "Für Bäder, Schulen & Kindergärten": "For pools, schools and nurseries",
  "Name der Einrichtung / Ansprechperson (optional)":
    "Name of the organisation or contact person (optional)",
  "Deine Nachricht": "Your message",
  "Du hast einen Pool? Als Lernort anbieten": "Got a pool? Offer it as a teaching venue",
  "Wo ist der Pool?": "Where is the pool?",
  "Gewünschter Preis pro Stunde": "Preferred price per hour",
  "Wann steht der Pool zur Verfügung?": "When is the pool available?",
  "Fragen oder Notizen (optional)": "Questions or notes (optional)",

  // Fußzeile
  "Privater Schwimmunterricht für Kinder & Erwachsene":
    "Private swimming lessons for children and adults",
  "Für Bäder & Schulen": "For pools and schools",
  "Impressum": "Legal notice",
  "Datenschutz": "Privacy",
  "Widerruf": "Right of withdrawal",

  // Platzhalter in Formularfeldern
  "z. B. 6 Jahre": "e.g. 6 years",
  "z. B. 7 Jahre": "e.g. 7 years",
  "z. B. Dienstagnachmittag oder ein Datum": "e.g. Tuesday afternoon or a date",
  "Schwimmerfahrung, Ängste, sonstige Wünsche...":
    "Swimming experience, fears, any other wishes...",
  "Gewünschte Ferienwochen, Schwimmerfahrung, sonstige Wünsche...":
    "Preferred holiday weeks, swimming experience, any other wishes...",
  "Worum geht es? Feste Zeiten, Konditionen, allgemeines Interesse...":
    "What is it about? Fixed times, terms, general interest...",
  "Ort / ungefähre Lage": "Place or rough location",
  "z. B. 15 € / Stunde": "e.g. 15 € per hour",
  "z. B. Dienstag- und Freitagnachmittag": "e.g. Tuesday and Friday afternoon",
  "Größe/Tiefe des Pools, Beheizung, sonstige Hinweise...":
    "Size and depth of the pool, heating, any other notes...",

  // Seitentitel
  "Schwimmunterricht Heidelberg & Mannheim | AquaKids Rhein-Neckar":
    "Swimming lessons in Heidelberg and Mannheim | AquaKids Rhein-Neckar",

  // Nachgetragen
  "FAQ": "FAQ",
  "📍 Mannheim & Heidelberg": "📍 Mannheim and Heidelberg",
  "Strg + Mausrad zum Zoomen": "Ctrl and scroll wheel to zoom",
  "Anklicken zum Tauschen": "Click to swap",
  "Ab 6 Jahren. Für jüngere Kinder empfehle ich dir Illona von „Babys in Bewegung\", sie gibt Schwimmunterricht für Kinder unter 6 Jahren. Sprich mich an, ich stelle gerne den Kontakt her. Erwachsene unterrichte ich auf Anfrage.":
    "From age 6. For younger children I recommend Illona of „Babys in Bewegung\", who teaches swimming to children under 6. Just ask me and I will gladly put you in touch. I teach adults on request.",
  "Das hängt vom Kind ab. Nach der Kennenlernstunde gebe ich dir eine Einschätzung, die Zehnerkarte ist meist der beste Einstieg. Bei Kindern mit geistiger oder körperlicher Behinderung kann diese Einschätzung entfallen, hier zählt der individuelle Fortschritt, auch mit Zehnerkarte.":
    "That depends on the child. After the first lesson I give you an estimate; the ten lesson card is usually the best start. For children with a mental or physical disability this estimate may be left out, as individual progress is what counts, with a ten lesson card too.",
  "Das Kind selbst sollte schwimmen lernen wollen. Nur dann haben beide Spaß dabei.":
    "The child should want to learn to swim. Only then is it fun for both of us.",
};

// Texte mit Zahlen darin. Die Preise ändern sich, deshalb lässt sich der
// ganze Satz nicht als fester Schlüssel hinterlegen. Hier steht das Muster,
// $1 und $2 übernehmen die Beträge unverändert. Reihenfolge zählt: das
// genauere Muster muss vor dem allgemeineren stehen.
const MUSTER_EN = [
  [/^Du sparst (.+?) pro Kind$/, "You save $1 per child"],
  [/^Du sparst (.+)$/, "You save $1"],
  [
    /^Abrechnung: (.+?) je Stunde für beide Kinder\.$/,
    "Billed as $1 per lesson for both children.",
  ],
  [/^Abrechnung: (.+?) für beide Kinder\.$/, "Billed as $1 for both children."],
  [/^([\d.,]+\s*€) pro Kind$/, "$1 per child"],
  [
    /^Duo-Unterricht für zwei Kinder, (.+?) pro Kind je (\d+) Minuten Schwimmzeit$/,
    "Duo lessons for two children, $1 per child for $2 minutes in the water",
  ],
  [
    /^Empfiehlst du mich weiter und die neue Familie bucht eine Zehnerkarte, bekommst du (.+?) Rabatt auf deine nächste Buchung und die empfohlene Familie (.+?) auf ihre Zehnerkarte\. Ab der zweiten Empfehlung sind es (.+?) für dich\. Sie muss bei der Anfrage nur deinen Namen nennen\.$/,
    "Recommend me and, once the new family books a ten lesson card, you get $1 off your next booking and the family you recommended gets $2 off theirs. From the second recommendation onwards it is $3 for you. They only need to give your name when they enquire.",
  ],
  [
    /^Gutschein über einen frei wählbaren Betrag ab (.+?), anrechenbar auf jedes Angebot\. Schön von Großeltern, zum Geburtstag oder zur Einschulung\.$/,
    "Voucher for an amount of your choice from $1, usable for any offer. Lovely from grandparents, for a birthday or for starting school.",
  ],
  [/^Kennenlernstunde \((\d+) Min\., (.+?)\)$/, "First lesson ($1 min, $2)"],
  [
    /^Kennenlernstunde \((\d+) Min\., (.+?) pro Kind\)$/,
    "First lesson ($1 min, $2 per child)",
  ],
  [/^Privatunterricht \((\d+) Min\., (.+?)\)$/, "Private lesson ($1 min, $2)"],
  [
    /^Duo-Unterricht \((\d+) Min\., (.+?) pro Kind\)$/,
    "Duo lesson ($1 min, $2 per child)",
  ],
  [/^Zehnerkarte Privat \((.+?)\)$/, "Ten lesson card, private ($1)"],
  [/^Zehnerkarte Duo \((.+?) pro Kind\)$/, "Ten lesson card, duo ($1 per child)"],
];

// Eigennamen und Ortsnamen bleiben bewusst deutsch. Nur damit die Prüfung
// sie nicht jedes Mal als fehlende Übersetzung meldet.
const BLEIBT_DEUTSCH = new Set([
  "DE",
  "EN",
  "AquaKids Rhein-Neckar",
  "© 2026 AquaKids Rhein-Neckar",
  "Seepferdchen",
  "Neckarau",
  "Mannheim",
  "Eppelheim",
  "Heddesheim",
  "Weinheim",
  "Rohrbach",
  "Heidelberg",
  "Seckenheim",
]);

// Übersetzung für einen Text suchen: erst das Wörterbuch, dann die Muster.
function englischFuer(text) {
  if (TEXTE_EN[text]) return TEXTE_EN[text];
  for (let i = 0; i < MUSTER_EN.length; i++) {
    const [muster, ersatz] = MUSTER_EN[i];
    if (muster.test(text)) return text.replace(muster, ersatz);
  }
  return null;
}

// ---------------------------------------------------------------------
// Umschaltung. Der deutsche Originaltext wird beim ersten Wechsel
// gemerkt, damit das Zurückschalten verlustfrei ist.

const SPRACHE_SPEICHER = "aquakids-sprache";
const deutscheTexte = new WeakMap();
const deutscheAttribute = new WeakMap();

function istUebersetzbar(text) {
  return text.length > 1 && /\p{L}/u.test(text);
}

function textKnoten(wurzel) {
  const knoten = [];
  const lauf = document.createTreeWalker(wurzel, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = lauf.nextNode())) {
    if (n.parentElement && n.parentElement.closest("script, style")) continue;
    if (istUebersetzbar(n.nodeValue.replace(/\s+/g, " ").trim())) knoten.push(n);
  }
  return knoten;
}

const UEBERSETZTE_ATTRIBUTE = ["placeholder", "aria-label", "title"];

function spracheSetzen(sprache) {
  const nachEnglisch = sprache === "en";

  textKnoten(document.body).forEach((knoten) => {
    if (!deutscheTexte.has(knoten)) deutscheTexte.set(knoten, knoten.nodeValue);
    const deutsch = deutscheTexte.get(knoten);
    if (!nachEnglisch) {
      knoten.nodeValue = deutsch;
      return;
    }
    const schluessel = deutsch.replace(/\s+/g, " ").trim();
    const englisch = englischFuer(schluessel);
    // Ohne Übersetzung bleibt der deutsche Text stehen.
    // Einrückung und Zeilenumbrüche drumherum bleiben erhalten; der Text
    // selbst wird komplett ersetzt. Ein deutscher Text aus mehreren Zeilen
    // käme sonst nie an, weil er zusammengeschoben nicht mehr vorkommt.
    if (englisch) {
      const vorne = deutsch.match(/^\s*/)[0];
      const hinten = deutsch.match(/\s*$/)[0];
      knoten.nodeValue = vorne + englisch + hinten;
    }
  });

  UEBERSETZTE_ATTRIBUTE.forEach((attribut) => {
    document.querySelectorAll("[" + attribut + "]").forEach((el) => {
      if (!deutscheAttribute.has(el)) deutscheAttribute.set(el, {});
      const merker = deutscheAttribute.get(el);
      if (!(attribut in merker)) merker[attribut] = el.getAttribute(attribut);
      const deutsch = merker[attribut];
      if (!nachEnglisch) {
        el.setAttribute(attribut, deutsch);
        return;
      }
      const englisch = englischFuer(deutsch.replace(/\s+/g, " ").trim());
      if (englisch) el.setAttribute(attribut, englisch);
    });
  });

  const titel = TEXTE_EN[document.title];
  if (nachEnglisch && titel) {
    if (!deutscheTexte.has(document)) deutscheTexte.set(document, document.title);
    document.title = titel;
  } else if (!nachEnglisch && deutscheTexte.has(document)) {
    document.title = deutscheTexte.get(document);
  }

  document.documentElement.lang = nachEnglisch ? "en" : "de";
  document.querySelectorAll(".sprach-knopf").forEach((knopf) => {
    const aktiv = knopf.dataset.sprache === sprache;
    knopf.classList.toggle("aktiv", aktiv);
    knopf.setAttribute("aria-pressed", aktiv ? "true" : "false");
  });

  try {
    localStorage.setItem(SPRACHE_SPEICHER, sprache);
  } catch (fehler) {
    // Privater Modus o. Ä.: dann merkt sich die Seite die Wahl eben nicht.
  }
}

function setupSprache() {
  const schalter = document.querySelectorAll(".sprach-knopf");
  if (!schalter.length) return;

  schalter.forEach((knopf) => {
    knopf.addEventListener("click", () => spracheSetzen(knopf.dataset.sprache));
  });

  let gewaehlt = null;
  try {
    gewaehlt = localStorage.getItem(SPRACHE_SPEICHER);
  } catch (fehler) {
    gewaehlt = null;
  }
  if (!gewaehlt && (navigator.language || "").toLowerCase().startsWith("en")) {
    gewaehlt = "en";
  }
  spracheSetzen(gewaehlt === "en" ? "en" : "de");
}

// In der Konsole aufrufbar: listet alles, was auf Englisch noch deutsch
// dasteht. Geprüft wird der tatsächliche Zustand der Seite, nicht nur ob
// im Wörterbuch etwas steht: Eine Übersetzung, die nicht ankommt, ist
// genauso eine Lücke wie eine fehlende.
function pruefeUebersetzungen() {
  if (document.documentElement.lang !== "en") spracheSetzen("en");

  const fehlend = new Set();
  const fehlt = (t) =>
    istUebersetzbar(t) && !BLEIBT_DEUTSCH.has(t) && !englischFuer(t);

  textKnoten(document.body).forEach((k) => {
    const deutsch = (deutscheTexte.get(k) || k.nodeValue)
      .replace(/\s+/g, " ")
      .trim();
    const jetzt = k.nodeValue.replace(/\s+/g, " ").trim();
    const englisch = englischFuer(deutsch);
    // Noch deutsch im Dokument, obwohl es anders lauten müsste? Wörter, die
    // in beiden Sprachen gleich sind (FAQ, Feedback), zählen nicht als Lücke.
    if (
      istUebersetzbar(deutsch) &&
      !BLEIBT_DEUTSCH.has(deutsch) &&
      jetzt === deutsch &&
      englisch !== deutsch
    ) {
      fehlend.add(deutsch);
    }
  });
  UEBERSETZTE_ATTRIBUTE.forEach((a) => {
    document.querySelectorAll("[" + a + "]").forEach((el) => {
      const merker = deutscheAttribute.get(el);
      const t = ((merker && merker[a]) || el.getAttribute(a) || "")
        .replace(/\s+/g, " ")
        .trim();
      if (fehlt(t)) fehlend.add(t);
    });
  });
  const liste = [...fehlend];
  console.log("Ohne Übersetzung: " + liste.length);
  liste.forEach((t) => console.log("  " + JSON.stringify(t)));
  return liste;
}
