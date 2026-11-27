// Automatisch generiert vom Vault 16 Escape Game Editor (Team-Edition ohne Tipps)
window.ESCAPE_DEFAULT_CONFIG = {
    "gameTitle": "Operation Vault 16",
    "gameSubtitle": "22 Sicherheitsstufen in maximal 40 Minuten: Knackt im Team die Codes, Logik-Paradoxa und Foto-Missionen, um den digitalen Tresor zu öffnen!",
    "youngerGuestsNote": "🤝 Hinweis für jüngere Gäste: Dieses Escape Game ist bewusst knifflig für 16-Jährige und Erwachsene gestaltet! Holt euch bei harten Nüssen jederzeit Hilfe bei den Erwachsenen auf der Feier – oder bildet direkt gemischte Teams.",
    "birthdayName": "Cyril",
    "birthdayAge": 16,
    "maxTimeMinutes": 40,
    "minGroupSize": 2,
    "maxGroupSize": 4,
    "passingPercentage": 73,
    "allowSkipAfterTries": 4,
    "supabaseUrl": "https://atlrevnrtltitzwpsxny.supabase.co",
    "supabaseAnonKey": "sb_publishable__O4mdY-996JOzyzfgBbVIw_z2_q-K6Y",
    "supabaseBucket": "escape-photos",
    "supabaseConfigId": "atlrevnrtltitzwpsxny",
    "ntfyTopic": "Cyril_16_GeburiEscape_Game",
    "ntfyEnabled": true,
    "treasure": {
        "style": "vault",
        "vaultCode": "7394",
        "title": "🔐 Hochsicherheits-Tresor «VAULT 16» entriegelt!",
        "storyMessage": "Chapeau, Team «{team}»! Ihr habt euch ohne Lösungstipps durch alle 4 Sicherheitssektoren geknobelt, messerscharf kombiniert und eure Foto-Beweise abgeliefert. Die Panzertür des digitalen Schatzes öffnet sich...",
        "imageUrl": "",
        "imageCaption": "Meisterleistung am 16. Geburtstag!"
    },
    "reward": {
        "badgeText": "🏆 OFFIZIELLER TEAM-GEWINNERPASS",
        "title": "🎁 Eure Team-Belohnung: Zugriff auf die echte Schatzbox & VIP-Privileg!",
        "description": "Zeigt diesen freigeschalteten Gewinner-Bildschirm gemeinsam beim Geburtstagskind oder Gastgeber vor!\n\nAuf euer Team wartet:\n• 🎁 Exklusiver Zugriff auf die echte Party-Schatztruhe\n• 🎵 Sofort-Wunschrecht für den nächsten Track auf der Playlist\n• 🏅 Eintrag in die Ruhmeshalle des 16. Geburtstags",
        "redeemCode": "VAULT16-MASTER-TEAM",
        "pickupHint": "📍 Einlöse-Ort: Meldet euch als komplettes Team beim Gastgeber mit dem Codewort «Sieben-Drei-Neun-Vier»!",
        "imageUrl": "",
        "imageCaption": "",
        "consolationTitle": "⚡ Stark gekämpft bis zur letzten Sekunde!",
        "consolationText": "Die Sicherheitsanlage war gnadenlos – für den Haupttresor hat es heute ganz knapp nicht gereicht. Meldet euch trotzdem beim Gastgeber für eine wohlverdiente Erfrischung!"
    },
    "selectedTaskIds": [
        "q_krypto_turing",
        "r_caesar_tresor",
        "b_seerosen_47",
        "p_foto_perspektive",
        "q_geografie_kanada",
        "r_mastermind_042",
        "b_maschinen_5min",
        "q_astrophysik_sonne",
        "r_uhrwinkel_75",
        "p_foto_bruecke",
        "b_bruecke_17min",
        "q_chemie_fluessig",
        "r_algebra_geschwister",
        "b_kisten_etiketten",
        "p_foto_skulptur_16",
        "q_geschichte_kalender",
        "r_sequenz_buchstabe",
        "b_zuendschnur_45",
        "q_monty_hall",
        "r_anagramm_12",
        "p_foto_teamfinale",
        "r_primzahl_73"
    ]
};

window.ESCAPE_TASK_POOL = [
    {
        "id": "q_krypto_turing",
        "type": "quiz",
        "stage": "Sektor 1: Das Krypto-Portal",
        "title": "Codeknacker der Geschichte",
        "question": "Welcher Mathematiker spielte im Zweiten Weltkrieg im britischen Bletchley Park eine entscheidende Rolle bei der Entschlüsselung der Chiffriermaschine «Enigma» und legte theoretische Grundlagen der modernen Informatik?",
        "options": [
            "Alan Turing",
            "John von Neumann",
            "Claude Shannon",
            "Konrad Zuse"
        ],
        "correctAnswer": 0,
        "praise": "Korrekt! Alan Turing und sein Team knackten in Bletchley Park die Enigma.",
        "correction": "Falsch – gesucht war Alan Turing.",
        "points": 10
    },
    {
        "id": "r_caesar_tresor",
        "type": "riddle",
        "stage": "Sektor 1: Das Krypto-Portal",
        "title": "🔐 Abgefangene Caesar-Chiffre",
        "question": "Im Nachrichtenspeicher wurde jedes Zeichen im Alphabet um exakt 3 Positionen nach vorne verschoben (aus A wurde D, aus B wurde E, aus C wurde F).\n\nEntschlüsselt diesen Geheimtext zu einem deutschen Hauptwort:\n\nW  U  H  V  R  U",
        "inputPlaceholder": "Entschlüsseltes Wort eingeben...",
        "acceptedAnswers": [
            "tresor",
            "der tresor"
        ],
        "praise": "Sauber entschlüsselt! W-U-H-V-R-U ergibt rückwärts verschoben TRESOR.",
        "correction": "Die Entschlüsselung um 3 Stellen zurück im Alphabet lautet: TRESOR.",
        "points": 15
    },
    {
        "id": "b_seerosen_47",
        "type": "brainteaser",
        "answerMode": "text",
        "stage": "Sektor 1: Das Krypto-Portal",
        "title": "🧠 Exponentielles Wachstum",
        "question": "Auf einem See breitet sich ein Seerosenteppich aus. Jeden Tag verdoppelt sich die bedeckte Wasserfläche. Nach exakt 48 Tagen ist der gesamte See komplett bedeckt.\n\nNach wie vielen Tagen war der See exakt zur Hälfte bedeckt?",
        "inputPlaceholder": "Anzahl der Tage eingeben...",
        "acceptedAnswers": [
            "47",
            "47 tage",
            "47 tagen",
            "siebenundvierzig"
        ],
        "praise": "Exzellent! Da sich die Fläche täglich verdoppelt, war der See einen Tag vor Tag 48 – also an Tag 47 – genau halb voll!",
        "correction": "Klassische Denkfalle: Nicht 24, sondern 47 Tage! Von Tag 47 auf Tag 48 verdoppelt sich die Hälfte auf das Ganze.",
        "points": 15
    },
    {
        "id": "p_foto_perspektive",
        "type": "photo",
        "stage": "Sektor 1: Das Krypto-Portal",
        "title": "📸 Foto-Mission 1: Optische Täuschung",
        "question": "Inszeniert im Team ein Foto mit erzwungener Perspektive: Eine Person nah an der Kamera hält z.B. zwei Finger, einen Löffel oder ein Glas so ins Bild, dass eine weiter entfernte Person aus eurem Team scheinbar darauf steht, darin sitzt oder zwischen den Fingern schwebt!",
        "photoPrompt": "Prüft vor dem Absenden in der Vorschau, ob die optische Illusion sitzt!",
        "requireCaption": false,
        "praise": "Starke Perspektiven-Illusion! Sektor-Freigabe läuft.",
        "points": 20
    },
    {
        "id": "q_geografie_kanada",
        "type": "quiz",
        "stage": "Sektor 1: Das Krypto-Portal",
        "title": "🌍 Geografische Dimensionen",
        "question": "Welcher Staat der Erde besitzt mit über 200'000 Kilometern die mit Abstand längste natürliche Küstenlinie der Welt?",
        "options": [
            "Kanada",
            "Russland",
            "Australien",
            "Indonesien"
        ],
        "correctAnswer": 0,
        "praise": "Richtig! Durch seine zehntausenden Inseln und Fjorde hat Kanada die längste Küstenlinie der Erde.",
        "correction": "Tatsächlich liegt Kanada dank seiner riesigen Arktis-Inselwelt mit rund 202'080 km unangefochten auf Platz 1.",
        "points": 10
    },
    {
        "id": "r_mastermind_042",
        "type": "riddle",
        "stage": "Sektor 1: Das Krypto-Portal",
        "title": "🔐 Das dreistellige Logik-Schloss",
        "question": "Knackt den 3-stelligen Zahlencode allein durch scharfe Logik anhand dieser fünf Prüfprotokolle:\n\n• 6 8 2 ➔ Eine Ziffer ist richtig und steht am richtigen Platz.\n• 6 1 4 ➔ Eine Ziffer ist richtig, steht aber am falschen Platz.\n• 2 0 6 ➔ Zwei Ziffern sind richtig, stehen aber beide am falschen Platz.\n• 7 3 8 ➔ Keine einzige dieser Ziffern kommt im Code vor.\n• 7 8 0 ➔ Eine Ziffer ist richtig, steht aber am falschen Platz.\n\nWie lautet der exakte 3-stellige Code?",
        "inputPlaceholder": "3 Ziffern eingeben...",
        "acceptedAnswers": [
            "042",
            "0 4 2",
            "0-4-2"
        ],
        "praise": "Meisterhaft kombiniert! 0-4-2 entriegelt das Logik-Schloss von Sektor 1!",
        "correction": "Die logisch eindeutige Kombination lautet 042.",
        "points": 20
    },
    {
        "id": "b_maschinen_5min",
        "type": "brainteaser",
        "answerMode": "text",
        "stage": "Sektor 2: Das Paradox-Labor",
        "title": "🧠 Taktzeit im Sicherheitswerk",
        "question": "In einer Produktionshalle benötigen 5 identische Maschinen exakt 5 Minuten, um zusammen 5 Zahnräder herzustellen.\n\nWie viele Minuten benötigen 100 dieser Maschinen, um 100 Zahnräder herzustellen?",
        "inputPlaceholder": "Minuten als Zahl eingeben...",
        "acceptedAnswers": [
            "5",
            "5 minuten",
            "fünf",
            "fuenf"
        ],
        "praise": "Kühlen Kopf bewahrt! Jede einzelne Maschine braucht 5 Minuten für 1 Zahnrad – 100 Maschinen gleichzeitig sind ebenfalls in 5 Minuten fertig.",
        "correction": "Nicht 100, sondern 5 Minuten! Da alle 100 Maschinen parallel arbeiten, braucht jede weiterhin 5 Minuten für ihr einzelnes Zahnrad.",
        "points": 15
    },
    {
        "id": "q_astrophysik_sonne",
        "type": "quiz",
        "stage": "Sektor 2: Das Paradox-Labor",
        "title": "☀️ Kosmische Laufzeit",
        "question": "Mit rund 300'000 km/s rast das Licht durch das Vakuum des Alls. Wie lange ist ein Lichtstrahl von der Sonnenoberfläche bis zur Erde ungefähr unterwegs?",
        "options": [
            "Rund 8 Minuten und 20 Sekunden",
            "Rund 1,3 Sekunden",
            "Rund 42 Minuten und 10 Sekunden",
            "Rund 2 Stunden und 15 Minuten"
        ],
        "correctAnswer": 0,
        "praise": "Punktlandung! Bei ca. 150 Millionen Kilometern Abstand dauert die Reise rund 500 Sekunden (8 Min. 20 Sek.).",
        "correction": "1,3 Sekunden braucht das Licht vom Mond – von der Sonne zur Erde sind es rund 8 Minuten und 20 Sekunden.",
        "points": 10
    },
    {
        "id": "r_uhrwinkel_75",
        "type": "riddle",
        "stage": "Sektor 2: Das Paradox-Labor",
        "title": "🔐 Präzisions-Uhrwerk",
        "question": "Auf einer präzisen analogen Turmuhr ist es exakt 03:15 Uhr.\n\nWie viel Grad beträgt in diesem Moment der genaue Winkel zwischen dem Stundenzeiger und dem Minutenzeiger?",
        "inputPlaceholder": "Gradzahl eingeben...",
        "acceptedAnswers": [
            "7,5",
            "7.5",
            "7,5 grad",
            "7.5 grad",
            "7,5°",
            "7.5°"
        ],
        "praise": "Stark berechnet! Um 03:15 Uhr ist der Stundenzeiger bereits ein Viertel des Weges zur 4 weitergerückt (30° ÷ 4 = 7,5°).",
        "correction": "Nicht 0°! Da der Stundenzeiger in einer Stunde um 30° vorrückt, steht er um 03:15 Uhr exakt 7,5° hinter der 3.",
        "points": 20
    },
    {
        "id": "p_foto_bruecke",
        "type": "photo",
        "stage": "Sektor 2: Das Paradox-Labor",
        "title": "📸 Foto-Mission 2: Freitragende Brückenkonstruktion",
        "question": "Ingenieurs-Aufgabe für euer Team: Baut aus vorhandenen Party- oder Tischgegenständen (z.B. Besteck, Servietten, Bierdeckel, Stifte) eine freitragende Brücke zwischen zwei Gläsern/Bechern, die in der Mitte ein drittes Objekt frei über der Tischplatte trägt! Fotografiert euer Bauwerk von der Seite.",
        "photoPrompt": "Beschreibt in einem kurzen Satz, welche Materialien eure Brücke getragen hat!",
        "requireCaption": true,
        "praise": "Statik-Prüfung bestanden! Beeindruckende Team-Konstruktion.",
        "points": 20
    },
    {
        "id": "b_bruecke_17min",
        "type": "brainteaser",
        "answerMode": "text",
        "stage": "Sektor 2: Das Paradox-Labor",
        "title": "🧠 Die nächtliche Hängebrücke",
        "question": "Vier Personen müssen bei Dunkelheit über eine schmale Brücke. Maximal 2 Personen passen gleichzeitig auf die Brücke, und bei JEDER Überquerung (auch auf dem Rückweg!) muss die einzige Taschenlampe mitgetragen werden. Gehen zwei gemeinsam, bestimmt der Langsamere das Tempo:\n• Person A benötigt 1 Minute\n• Person B benötigt 2 Minuten\n• Person C benötigt 5 Minuten\n• Person D benötigt 10 Minuten\n\nWie viele Minuten dauert es im optimalen, schnellstmöglichen Fall mindestens, bis alle vier auf der anderen Seite sind?",
        "inputPlaceholder": "Minimale Minutenanzahl eingeben...",
        "acceptedAnswers": [
            "17",
            "17 minuten",
            "siebzehn"
        ],
        "praise": "Brillant optimiert! A+B hin (2), A zurück (1), C+D gemeinsam hin (10), B zurück (2), A+B hin (2) = exakt 17 Minuten!",
        "correction": "19 Minuten ist die häufigste Falle – optimal sind 17 Minuten, wenn die beiden Langsamsten (5 & 10) gemeinsam gehen!",
        "points": 20
    },
    {
        "id": "q_chemie_fluessig",
        "type": "quiz",
        "stage": "Sektor 2: Das Paradox-Labor",
        "title": "🧪 Periodensystem unter Normalbedingungen",
        "question": "Welche sind die einzigen BEIDEN chemischen Elemente des gesamten Periodensystems, die bei exakt 20 °C Raumtemperatur und Normaldruck flüssig sind?",
        "options": [
            "Quecksilber und Brom",
            "Quecksilber und Gallium",
            "Brom und Chlor",
            "Cäsium und Quecksilber"
        ],
        "correctAnswer": 0,
        "praise": "Absolut richtig! Nur das Metall Quecksilber und das Nichtmetall Brom sind bei 20 °C flüssig (Gallium und Cäsium schmelzen erst knapp unter 30 °C).",
        "correction": "Bei 20 °C sind ausschliesslich Quecksilber und Brom flüssig (Gallium schmilzt erst ab 29,8 °C).",
        "points": 15
    },
    {
        "id": "r_algebra_geschwister",
        "type": "riddle",
        "stage": "Sektor 3: Die Deduktions-Kammer",
        "title": "🔐 Drei Lebensalter",
        "question": "Drei Geschwister stellen euch folgendes Zahlenrätsel:\n• Zusammengezählt sind wir heute exakt 31 Jahre alt.\n• Das älteste Geschwisterkind ist doppelt so alt wie das jüngste.\n• Das mittlere Geschwisterkind ist 3 Jahre älter als das jüngste.\n\nWie alt ist das ÄLTESTE der drei Geschwister?",
        "inputPlaceholder": "Alter in Jahren eingeben...",
        "acceptedAnswers": [
            "14",
            "14 jahre",
            "vierzehn"
        ],
        "praise": "Perfekt gerechnet! Die Geschwister sind 7, 10 und 14 Jahre alt (7 + 10 + 14 = 31) – das älteste ist also 14!",
        "correction": "Aus x + (x+3) + 2x = 31 folgt x = 7 (jüngstes Kind). Das älteste Kind (2x) ist somit 14 Jahre alt.",
        "points": 15
    },
    {
        "id": "b_kisten_etiketten",
        "type": "brainteaser",
        "answerMode": "choice",
        "stage": "Sektor 3: Die Deduktions-Kammer",
        "title": "🧠 Drei falsch beschriftete Kisten",
        "question": "Vor euch stehen drei blickdichte Kisten:\n• Etikett auf Kiste 1: «Äpfel»\n• Etikett auf Kiste 2: «Orangen»\n• Etikett auf Kiste 3: «Äpfel & Orangen gemischt»\n\nBekannt ist: JEDES EINZELNE der drei Etiketten klebt garantiert auf der falschen Kiste! Ihr dürft blind nur eine einzige Frucht aus einer einzigen Kiste ziehen. Aus welcher Kiste müsst ihr ziehen, um danach den Inhalt aller drei Kisten zweifelsfrei zu kennen?",
        "options": [
            "Aus der Kiste mit dem Etikett «Äpfel & Orangen gemischt»",
            "Aus der Kiste mit dem Etikett «Äpfel»",
            "Aus der Kiste mit dem Etikett «Orangen»",
            "Mit nur einer gezogenen Frucht ist keine eindeutige Zuordnung möglich"
        ],
        "correctAnswer": 0,
        "praise": "Messerscharfe Deduktion! Da «Gemischt» falsch beschriftet ist, enthält diese Kiste rein eine Sorte – ein einziger Griff entlarvt sie und per Ausschluss sofort auch die anderen beiden!",
        "correction": "Man muss aus der Kiste «Äpfel & Orangen gemischt» ziehen! Weil ihr Etikett garantiert lügt, enthält sie nur eine reine Fruchtsorte, woraus sofort alle drei Kisten folgen.",
        "points": 15
    },
    {
        "id": "p_foto_skulptur_16",
        "type": "photo",
        "stage": "Sektor 3: Die Deduktions-Kammer",
        "title": "📸 Foto-Mission 3: Lebende Zahl oder Lichtschatten «XVI»",
        "question": "stellt die römische Zahl XVI (oder 16) OHNE Stift und Papier dar: Entweder geformt mit euren Armen/Händen/Körpern im Team ODER als scharfes Schattenbild an einer Wand mithilfe einer Smartphone-Taschenlampe!",
        "photoPrompt": "Achtet darauf, dass die XVI bzw. 16 auf dem Foto klar erkennbar ist!",
        "requireCaption": false,
        "praise": "Kreativ umgesetzt! Der Scanner akzeptiert eure XVI.",
        "points": 20
    },
    {
        "id": "q_geschichte_kalender",
        "type": "quiz",
        "stage": "Sektor 3: Die Deduktions-Kammer",
        "title": "📜 Historisches Paradoxon",
        "question": "Aus welchem Grund fand die berühmte russische «Oktoberrevolution» des Jahres 1917 nach unserem heutigen Kalender erst am 7. November statt?",
        "options": [
            "Russland verwendete 1917 noch den julianischen Kalender, der 13 Tage hinter dem gregorianischen lag",
            "Die Revolution begann im Oktober in Sibirien und erreichte St. Petersburg erst im November",
            "Der Name bezieht sich auf ein politisches Manifest aus dem Oktober 1905",
            "Bei der Umstellung auf Weltzeit (UTC) wurden im 20. Jahrhundert nachträglich Tage gestrichen"
        ],
        "correctAnswer": 0,
        "praise": "Exakt! Nach dem damals in Russland gültigen julianischen Kalender war es der 25. Oktober 1917.",
        "correction": "Der Grund ist die Kalenderdifferenz: Russland nutzte bis 1918 noch den julianischen Kalender.",
        "points": 10
    },
    {
        "id": "r_sequenz_buchstabe",
        "type": "riddle",
        "stage": "Sektor 3: Die Deduktions-Kammer",
        "title": "🔐 Die verschlüsselte Buchstabenreihe",
        "question": "Welcher einzelne Buchstabe setzt diese logische Folge zwingend fort?\n\nE  –  Z  –  D  –  V  –  F  –  S  –  S  –  A  –  ?",
        "inputPlaceholder": "Einzelnen Buchstaben eingeben...",
        "acceptedAnswers": [
            "n",
            "neun"
        ],
        "praise": "Genial erkannt! Eins, Zwei, Drei, Vier, Fünf, Sechs, Sieben, Acht ➔ Neun (N)!",
        "correction": "Es sind die Anfangsbuchstaben der Zahlwörter Eins bis Acht – als Nächstes folgt N (für Neun).",
        "points": 15
    },
    {
        "id": "b_zuendschnur_45",
        "type": "brainteaser",
        "answerMode": "choice",
        "stage": "Sektor 3: Die Deduktions-Kammer",
        "title": "🧠 Zwei unregelmässige Zündschnüre",
        "question": "Ihr besitzt ein Feuerzeug und zwei Zündschnüre. Jede Schnur brennt insgesamt exakt 60 Minuten lang – allerdings völlig ungleichmässig (manche Stücke brennen schnell, andere langsam; eine halbe Schnurlänge dauert also NICHT 30 Minuten!).\n\nMit welchem Verfahren messt ihr trotzdem auf die Sekunde genau 45 Minuten ab?",
        "options": [
            "Schnur 1 an beiden Enden gleichzeitig und Schnur 2 an einem Ende anzünden; sobald Schnur 1 abgebrannt ist, das zweite Ende von Schnur 2 anzünden",
            "Schnur 1 an einem Ende anzünden und Schnur 2 in vier gleich lange Viertel falten, wovon man eines abschneidet",
            "Beide Schnüre im exakt rechten Winkel übereinanderlegen und an jeweils einem Ende entzünden",
            "Schnur 1 an beiden Enden anzünden (30 Min.) und anschliessend Schnur 2 exakt in der Mitte durchschneiden und anzünden"
        ],
        "correctAnswer": 0,
        "praise": "Herausragend! Schnur 1 ist nach exakt 30 Min. weg; Schnur 2 hat dann noch genau 30 Min. Restbrennzeit, die beidseitig entzündet in exakt 15 Min. abbrennt (30 + 15 = 45)!",
        "correction": "Zündet man Schnur 1 beidseitig und Schnur 2 einseitig an, vergehen bis zum Ende von Schnur 1 genau 30 Minuten – der Rest von Schnur 2 brennt beidseitig in 15 Minuten ab.",
        "points": 20
    },
    {
        "id": "q_monty_hall",
        "type": "quiz",
        "stage": "Sektor 4: Der Tresorraum",
        "title": "🎲 Das Wahrscheinlichkeits-Dilemma",
        "question": "Hinter einer von 3 verschlossenen Türen wartet der Hauptgewinn, hinter den anderen beiden jeweils eine Niete. Du wählst anfangs Tür 1. Der Spielleiter (der genau weiss, wo der Gewinn steckt) öffnet daraufhin eine der beiden anderen Türen, zeigt dir dahinter eine Niete und bietet dir an, auf die verbliebene verschlossene Tür zu wechseln. Wie gross ist deine Gewinnwahrscheinlichkeit, wenn du wechselst?",
        "options": [
            "2/3 (rund 66,7 %)",
            "1/2 (exakt 50,0 %)",
            "1/3 (rund 33,3 %)",
            "3/4 (exakt 75,0 %)"
        ],
        "correctAnswer": 0,
        "praise": "Volltreffer beim berühmten Monty-Hall-Problem! Durch das Vorwissen des Spielleiters verdoppelt ein Wechsel die Chance von 1/3 auf 2/3.",
        "correction": "Überraschend, aber mathematisch bewiesen: Durch den Wechsel steigt die Gewinnwahrscheinlichkeit von 1/3 auf 2/3 (66,7 %)!",
        "points": 15
    },
    {
        "id": "r_anagramm_12",
        "type": "riddle",
        "stage": "Sektor 4: Der Tresorraum",
        "title": "🔤 Das 12-Buchstaben-Anagramm",
        "question": "Verwendet ALLE 12 angegebenen Buchstaben genau einmal, um daraus ein einziges gebräuchliches deutsches Hauptwort zu bilden:\n\nP  •  L  •  A  •  N  •  M  •  A  •  C  •  H  •  T  •  E  •  S  •  E",
        "inputPlaceholder": "Deutsches Hauptwort (12 Buchstaben)...",
        "acceptedAnswers": [
            "taschenlampe",
            "die taschenlampe",
            "eine taschenlampe"
        ],
        "praise": "Stark entschlüsselt! Aus P-L-A-N-M-A-C-H-T-E-S-E entsteht die TASCHENLAMPE!",
        "correction": "Die 12 Buchstaben ergeben zusammengesetzt das Wort TASCHENLAMPE.",
        "points": 20
    },
    {
        "id": "p_foto_teamfinale",
        "type": "photo",
        "stage": "Sektor 4: Der Tresorraum",
        "title": "📸 Foto-Mission 4: Das offizielle Tresorknacker-Teamporträt",
        "question": "Letzter Kamera-Check vor dem Hauptschloss! Bringt euer gesamtes Team (2–4 Personen) gemeinsam auf ein filmreifes Agenten- oder Jubel-Foto für das Erinnerungsalbum von {name} und tragt unten euren Geburtstagsgruss ein!",
        "photoPrompt": "Alle Teammitglieder müssen auf dem Abschlussfoto zu sehen sein!",
        "requireCaption": true,
        "praise": "Grossartiges Teamporträt! Jetzt fehlt nur noch der allerletzte Riegel.",
        "points": 20
    },
    {
        "id": "r_primzahl_73",
        "type": "riddle",
        "stage": "Sektor 4: Der Tresorraum",
        "title": "🔐 Der letzte mathematische Riegel",
        "question": "Findet die eindeutig bestimmte zweistellige Zahl, die ALLE vier Bedingungen erfüllt:\n\n1. Sie ist eine Primzahl.\n2. Vertauscht man ihre beiden Ziffern, entsteht ebenfalls eine Primzahl.\n3. Die Quersumme (Summe beider Ziffern) beträgt exakt 10.\n4. Ihre erste Ziffer ist grösser als ihre zweite Ziffer.\n\nWelche Zahl öffnet den Weg zum Tresor-Tastenfeld?",
        "inputPlaceholder": "Zweistellige Zahl eingeben...",
        "acceptedAnswers": [
            "73",
            "dreiundsiebzig"
        ],
        "praise": "BRILLANT! 91 scheidet aus (7 × 13 = 91), aber 73 und 37 sind beide echte Primzahlen mit Quersumme 10!",
        "correction": "Gesucht war die 73 (91 ist keine Primzahl, da 7 × 13 = 91; 73 und 37 sind hingegen beide Primzahlen mit 7 + 3 = 10).",
        "points": 25
    },
    {
        "id": "b_waage_9muenzen",
        "type": "brainteaser",
        "answerMode": "text",
        "stage": "Bonus-Sektor: Meister-Logik",
        "title": "⚖️ Die gefälschte Goldmünze",
        "question": "Unter 9 äusserlich identischen Goldmünzen befindet sich genau eine Fälschung, die minimal schwerer ist als die 8 echten Münzen. Euch steht eine klassische Balkenwaage (ohne Gewichtssteine, nur Links-Rechts-Vergleich) zur Verfügung.\n\nWie viele Wägungen benötigt ihr im ungünstigsten Fall mindestens, um die schwerere Münze mit 100 % Garantie zu identifizieren?",
        "inputPlaceholder": "Minimale Anzahl Wägungen...",
        "acceptedAnswers": [
            "2",
            "zwei",
            "2 waegungen",
            "2 wägungen"
        ],
        "praise": "Exakt! Man teilt in drei 3er-Gruppen (3 gegen 3 wiegen), identifiziert das schwerere Trio und wiegt daraus 1 gegen 1 = maximal 2 Wägungen!",
        "correction": "Es genügen 2 Wägungen: Zuerst 3 gegen 3 Münzen wiegen, danach aus der schwereren Dreiergruppe 1 gegen 1.",
        "points": 20
    },
    {
        "id": "q_physik_schall",
        "type": "quiz",
        "stage": "Bonus-Sektor: Physik",
        "title": "🔊 Schallgeschwindigkeit",
        "question": "In welchem der folgenden Medien breitet sich eine Schallwelle physikalisch am schnellsten aus?",
        "options": [
            "In massivem Stahl",
            "In flüssigem Meerwasser",
            "In warmer Sommerluft (35 °C)",
            "Im Hochvakuum des Weltraums"
        ],
        "correctAnswer": 0,
        "praise": "Richtig! In Stahl rast Schall mit über 5'000 m/s dahin (Wasser ca. 1'500 m/s, Luft ca. 350 m/s, Vakuum 0 m/s).",
        "correction": "Je dichter und elastischer gekoppelt der Festkörper, desto schneller: In Stahl beträgt die Schallgeschwindigkeit rund 5'900 m/s.",
        "points": 10
    },
    {
        "id": "r_socken_schublade",
        "type": "riddle",
        "stage": "Bonus-Sektor: Kombinatorik",
        "title": "🧦 Stromausfall an der Kommode",
        "question": "In einer völlig dunklen Schublade liegen einzeln und unsortiert 14 schwarze und 14 dunkelblaue Socken. Wie viele einzelne Socken musst du blind mindestens herausgreifen, um garantiert ein farblich passendes Paar zu besitzen?",
        "inputPlaceholder": "Anzahl Socken eingeben...",
        "acceptedAnswers": [
            "3",
            "drei",
            "3 socken"
        ],
        "praise": "Richtig nach dem Schubfachprinzip! Bei 2 Farben ist spätestens die 3. gezogene Socke ein Treffer.",
        "correction": "Es reichen 3 Socken! Da es nur 2 Farben gibt, müssen unter 3 Socken mindestens 2 dieselbe Farbe haben.",
        "points": 15
    },
    {
        "id": "b_drohne_schacht",
        "type": "brainteaser",
        "answerMode": "text",
        "stage": "Bonus-Sektor: Denkfalle",
        "title": "🧠 Aufstieg im Wartungsschacht",
        "question": "Ein Kletterroboter steigt in einem exakt 10 Meter tiefen Schacht tagsüber jeweils 4 Meter nach oben, rutscht aber jede Nacht im Lademodus wieder 3 Meter nach unten.\n\nAm wievielten Tag erreicht er erstmals den oberen Schachtrand (Start am Morgen von Tag 1 am Boden bei 0 m)?",
        "inputPlaceholder": "Tag als Zahl eingeben...",
        "acceptedAnswers": [
            "7",
            "am 7. tag",
            "7. tag",
            "siebten",
            "7 tage"
        ],
        "praise": "Aufgepasst und nicht in die 10-Tage-Falle getappt! Nach 6 Nächten startet er auf 6 m Höhe und erreicht am 7. Tag (+4 m) direkt die 10-Meter-Kante!",
        "correction": "Am 7. Tag! Nach 6 vollen Tagen und Nächten ist er bei 6 Metern – am 7. Tag steigt er 4 Meter hoch und hat den Rand bei 10 m erreicht.",
        "points": 15
    },
    {
        "id": "q_insider_custom",
        "type": "quiz",
        "stage": "Bonus-Sektor: Persönliches",
        "title": "🎂 Insider-Check über {name} (Vorlage für Autor)",
        "question": "Welche dieser Aussagen über {name} stimmt tatsächlich? (Im Editor mit echten Fakten über das Geburtstagskind anpassbar!)",
        "options": [
            "Aussage A (im Editor anpassen – richtige Antwort)",
            "Plausible falsche Aussage B (im Editor anpassen)",
            "Plausible falsche Aussage C (im Editor anpassen)",
            "Plausible falsche Aussage D (im Editor anpassen)"
        ],
        "correctAnswer": 0,
        "praise": "Stark! Ihr kennt {name} wirklich in- und auswendig!",
        "correction": "Knapp daneben – da kannte jemand anders {name} noch ein bisschen besser!",
        "points": 15
    },
    {
        "id": "p_foto_freeze",
        "type": "photo",
        "stage": "Bonus-Sektor: Action-Foto",
        "title": "📸 Bonus-Foto: Synchron-Freeze in der Luft",
        "question": "Timing ist alles: Nehmt ein Action-Foto auf, bei dem mindestens zwei Mitglieder eures Teams im exakt selben Moment mit beiden Füssen in der Luft sind!",
        "photoPrompt": "Kurze Belichtungszeit / gutes Licht hilft für ein gestochen scharfes Sprungfoto!",
        "requireCaption": false,
        "praise": "Perfektes Timing! Starkes Action-Bild.",
        "points": 20
    }
];
