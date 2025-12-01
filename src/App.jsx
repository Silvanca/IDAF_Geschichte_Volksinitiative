import React, { useState, useEffect, useCallback } from 'react';
// Die Hauptkomponente für die Volksinitiative "5 Tage mehr Weihnachtsferien"
// Wir verwenden Tailwind CSS für das Styling, um ein modernes und festliches Aussehen zu gewährleisten.

// --- Hilfsfunktionen und Logik ---

// Berechnet das Zieldatum für den Countdown: den 18. Dezember des nächsten möglichen Jahres.
const getTargetDate = () => {
    const now = new Date();
    let targetYear = now.getFullYear();
    // Dezember ist Monat 11 (0-basiert)
    let targetDate = new Date(targetYear, 11, 12);

    // Wenn der 18. Dezember dieses Jahres bereits vergangen ist, zähle zum nächsten Jahr.
    if (now.getTime() > targetDate.getTime()) {
        targetYear++;
        targetDate = new Date(targetYear, 11, 12);
    }
    return targetDate;
};

// Funktion zur Formatierung des Countdowns
const formatCountdown = (timeDiff) => {
    const totalSeconds = Math.floor(timeDiff / 1000);
    const days = Math.floor(totalSeconds / (3600 * 24));
    const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (totalSeconds <= 0) {
        return "Die Ferien sind da!";
    }

    return `${days} Tage ${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

// --- Komponenten ---

// 1. Countdown-Komponente
const CountdownTimer = ({ targetDate }) => {
    const [timeDiff, setTimeDiff] = useState(targetDate.getTime() - new Date().getTime());

    useEffect(() => {
        const interval = setInterval(() => {
            setTimeDiff(targetDate.getTime() - new Date().getTime());
        }, 1000);

        return () => clearInterval(interval);
    }, [targetDate]);

    const countdownText = formatCountdown(timeDiff);

    return (
        <div className="flex flex-col items-center justify-center p-4 bg-white/10 backdrop-blur-sm rounded-xl shadow-lg mt-6 border border-yellow-400">
            <p className="text-sm font-semibold text-yellow-300 uppercase tracking-widest">
                Bis zum Start der erweiterten Weihnachtsferien:
            </p>
            <div className="text-4xl sm:text-5xl font-extrabold text-white mt-1">
                {countdownText}
            </div>
        </div>
    );
};

// 2. Header-Komponente
const Header = ({ scrollToSection }) => (
    <header className="fixed top-0 left-0 w-full bg-red-800 text-white shadow-xl z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
            <div className="text-2xl font-serif font-bold tracking-wider text-yellow-300">
                🎄 5 MEHR TAGE
            </div>
            <nav className="hidden md:flex space-x-6">
                {['Argumente', 'Prozess', 'Mitmachen'].map((item) => (
                    <button
                        key={item}
                        onClick={() => scrollToSection(item.toLowerCase())}
                        className="text-white hover:text-yellow-300 transition-colors duration-200 font-medium"
                    >
                        {item}
                    </button>
                ))}
            </nav>
            <button
                onClick={() => scrollToSection('mitmachen')}
                className="px-4 py-2 bg-yellow-400 text-red-900 font-bold rounded-full shadow-lg hover:bg-yellow-300 transition-transform duration-200 transform hover:scale-105 hidden sm:block"
            >
                Jetzt Unterschreiben
            </button>
        </div>
    </header>
);

// 3. Hero-Sektion
const HeroSection = ({ targetDate, scrollToSection }) => (
    <section
        className="relative h-screen flex items-center justify-center text-center p-4"
        style={{
            backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url('https://placehold.co/1920x1080/065f46/ffffff?text=Verschneite+Gemütlichkeit')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        }}
    >
        <div className="z-10 max-w-4xl">
            <p className="text-xl sm:text-2xl font-serif italic text-yellow-300 mb-2">FÜR EINE WAHRE WEIHNACHTSZEIT:</p>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight">
                5 TAGE MEHR FERIEN.
                <br className="hidden sm:inline" /> NACHHALTIGE FREUDE.
            </h1>
            <p className="text-lg sm:text-xl text-gray-200 mt-6 max-w-3xl mx-auto">
                Die Volksinitiative für eine Woche zusätzliche Weihnachtsferien zur Förderung von Achtsamkeit, Familie und echter Besinnlichkeit.
            </p>
            <CountdownTimer targetDate={targetDate} />
            <button
                onClick={() => scrollToSection('mitmachen')}
                className="mt-10 px-10 py-4 bg-red-600 text-white text-xl font-bold rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105 hover:bg-red-700 border-4 border-yellow-400"
            >
                INITIATIVE JETZT UNTERSTÜTZEN
            </button>
        </div>
    </section>
);

// 4. Argumente-Sektion
const ArgumentSection = () => {
    const argumentsData = [
        {
            icon: '🧠',
            title: 'Mentale Erholung',
            text: 'Echte Entspannung ist die Basis für besseres Lernen. Die zusätzliche Woche reduziert den Vorweihnachtsstress und maximiert die Erholung.',
            color: 'bg-green-100 text-green-800',
        },
        {
            icon: '👨‍👩‍👧‍👦',
            title: 'Stärkung der Familie',
            text: 'Qualitätszeit ohne Zeitdruck. Ermöglicht Besuche bei entfernten Verwandten und die bewusste Pflege familiärer Traditionen.',
            color: 'bg-red-100 text-red-800',
        },
        {
            icon: '🕯️',
            title: 'Nachhaltige Stimmung',
            text: 'Zeit, die Vorweihnachtszeit bewusst zu gestalten: Geschenke basteln, Plätzchen backen und die kulturelle Tiefe des Festes erleben.',
            color: 'bg-yellow-50 text-yellow-800',
        },
    ];

    return (
        <section id="argumente" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Warum wir 5 Tage mehr brauchen</h2>
                <p className="text-xl text-gray-600 mb-12">Mehr Zeit ist mehr Qualität. Unsere zentralen Argumente für die Verlängerung.</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {argumentsData.map((arg, index) => (
                        <div
                            key={index}
                            className={`p-8 rounded-2xl shadow-xl transition-transform duration-300 hover:shadow-2xl hover:scale-[1.02] ${arg.color}`}
                        >
                            <div className="text-5xl mb-4">{arg.icon}</div>
                            <h3 className="text-2xl font-bold mb-3">{arg.title}</h3>
                            <p className="text-gray-700">{arg.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// 5. Fortschritts- und Aktions-Sektion
const ActionSection = ({ signatures, requiredSignatures, handleSign }) => {
    const progress = Math.min(100, (signatures / requiredSignatures) * 100);
    const SIGNATURE_SHEET_URL = 'https://livingdocs-ch-ch-prod.imgix.net/2021/06/31/7a8565e3-b64e-4a14-af88-5eae481b51bb.jpeg '; // Platzhalter-URL

    // Funktion zur Formatierung großer Zahlen (z.B. 92.345)
    const formatNumber = (num) => new Intl.NumberFormat('de-CH').format(num);

    return (
        <section id="mitmachen" className="py-20 bg-red-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Fortschrittsanzeige */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-extrabold text-yellow-400 mb-3">Die Initiative läuft!</h2>
                    <p className="text-2xl font-bold mb-6">{formatNumber(signatures)} von {formatNumber(requiredSignatures)} Unterschriften gesammelt!</p>

                    <div className="w-full bg-red-800 rounded-full h-4 mb-2">
                        <div
                            className="h-4 bg-yellow-400 rounded-full transition-all duration-1000 ease-out shadow-inner"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                    <p className="text-sm text-yellow-300">{progress.toFixed(2)}% des Ziels erreicht.</p>
                </div>

                {/* Unterschriften/Aktions-Bereich */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">

                    {/* 5A. Download des offiziellen Bogens */}
                    <div className="p-8 bg-green-700 rounded-2xl shadow-2xl border-4 border-yellow-400">
                        <h3 className="text-3xl font-bold mb-4 text-white">1. Offiziell Unterschreiben (Wichtig!)</h3>
                        <p className="text-gray-200 mb-6">
                            Online-Einträge sind ungültig! Laden Sie hier den offiziellen Unterschriftenbogen herunter, drucken Sie ihn aus und senden Sie ihn unterschrieben an die Komitee-Adresse.
                        </p>
                        <a
                            href={SIGNATURE_SHEET_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full inline-flex justify-center items-center py-3 px-6 bg-yellow-400 text-green-900 font-extrabold text-lg rounded-lg shadow-lg hover:bg-yellow-300 transition-transform duration-200 transform hover:scale-[1.01]"
                        >
                            <span className="mr-2">⬇️</span> OFFIZIELLEN BOGEN DOWNLOADEN
                        </a>
                        <p className="text-xs text-gray-300 mt-3">Download des Bogens.</p>
                    </div>


                    {/* 5B. Online Interessensbekundung (Simuliert den Zähler) */}
                    <div className="p-8 bg-red-800 rounded-2xl shadow-2xl border-4 border-red-700">
                        <h3 className="text-3xl font-bold mb-4 text-white">2. Online Interessensbekundung</h3>
                        <p className="text-center text-gray-300 mb-6">Tragen Sie sich hier ein, um den Fortschrittszähler zu erhöhen und Updates zu erhalten.</p>

                        <form onSubmit={handleSign} className="space-y-4">
                            <div>
                                <label htmlFor="name" className="sr-only">Name</label>
                                <input type="text" id="name" required
                                       className="mt-1 block w-full px-4 py-3 border border-red-600 rounded-lg shadow-sm focus:ring-yellow-500 focus:border-yellow-500 bg-red-700 text-white placeholder-gray-400"
                                       placeholder="Ihr Name"
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="sr-only">E-Mail</label>
                                <input type="email" id="email" required
                                       className="mt-1 block w-full px-4 py-3 border border-red-600 rounded-lg shadow-sm focus:ring-yellow-500 focus:border-yellow-500 bg-red-700 text-white placeholder-gray-400"
                                       placeholder="Ihre E-Mail (für Updates)"
                                />
                            </div>
                            <div className="flex items-start">
                                <input id="consent" type="checkbox" required className="mt-1 h-5 w-5 text-yellow-500 rounded border-red-600 focus:ring-yellow-400 bg-red-700" />
                                <label htmlFor="consent" className="ml-3 text-sm text-gray-300">
                                    Ich stimme der Kontaktaufnahme zu.
                                </label>
                            </div>
                            <button
                                type="submit"
                                className="w-full mt-6 py-3 bg-yellow-400 text-red-900 font-extrabold text-lg rounded-lg shadow-lg hover:bg-yellow-300 transition-transform duration-200 transform hover:scale-[1.01]"
                            >
                                FORTSCHRITT ERHÖHEN & UPATES ERHALTEN
                            </button>
                        </form>
                    </div>

                </div> {/* Ende Grid */}
            </div>
        </section>
    );
};

// 6. Prozess-Sektion
const ProcessSection = () => {
    const steps = [
        { id: 1, title: "Unterschriften sammeln", detail: "Wir erreichen das Ziel von 100'000 *gültigen* Unterschriften auf Papierbögen." },
        { id: 2, title: "Einreichung und Prüfung", detail: "Die Initiative wird beim fiktiven 'Parlamentsdienst' zur Gültigkeitsprüfung eingereicht. Hier zählt nur der Papierstapel!" },
        { id: 3, title: "Volksabstimmung", detail: "Die gesamte Bevölkerung stimmt über die Verlängerung der Weihnachtsferien ab. Zeit, unsere Argumente zu verbreiten!" },
        { id: 4, title: "Gesetzesanpassung", detail: "Bei Annahme wird die Schulverordnung angepasst und die längeren Ferien treten in Kraft!" },
    ];

    return (
        <section id="prozess" className="py-20 bg-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-4xl font-extrabold text-gray-900 mb-12">Der Weg zur Besinnlichkeit: Der Prozess</h2>
                <div className="relative flex flex-col items-center">
                    {steps.map((step, index) => (
                        <React.Fragment key={step.id}>
                            <div className="relative z-10 w-full max-w-2xl bg-white p-6 rounded-xl shadow-lg transition-transform duration-300 hover:scale-[1.03] border-l-4 border-red-600 mb-8">
                                <span className="absolute -left-6 top-1/2 transform -translate-y-1/2 h-10 w-10 flex items-center justify-center bg-red-600 text-white rounded-full text-xl font-bold shadow-xl">{step.id}</span>
                                <h3 className="text-2xl font-bold text-red-700 mb-2 text-left">{step.title}</h3>
                                <p className="text-gray-600 text-left">{step.detail}</p>
                            </div>
                            {index < steps.length - 1 && (
                                <div className="h-10 w-1 bg-green-700 mb-8"></div> // Verbindungslinie
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </section>
    );
};


// 7. Footer-Komponente
const Footer = () => (
    <footer className="bg-green-800 text-white p-10 mt-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
                <h4 className="text-xl font-bold mb-3 text-yellow-300">Die Initiative</h4>
                <ul className="space-y-2 text-gray-300">
                    <li><a href="#argumente" className="hover:text-white transition-colors">Unsere Gründe</a></li>
                    <li><a href="#prozess" className="hover:text-white transition-colors">Der politische Prozess</a></li>
                    <li><a href="#mitmachen" className="hover:text-white transition-colors">Jetzt unterstützen</a></li>
                </ul>
            </div>
            <div>
                <h4 className="text-xl font-bold mb-3 text-yellow-300">Kontakt & Rechtliches</h4>
                <ul className="space-y-2 text-gray-300">
                    <li>Komitee "5 Tage mehr"</li>
                    <li><a href="#" className="hover:text-white transition-colors">Kontakt E-Mail</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Impressum</a></li>
                </ul>
            </div>
            <div>
                <h4 className="text-xl font-bold mb-3 text-yellow-300">Folge uns</h4>
                <div className="flex justify-center md:justify-start space-x-4">
                    <a href="#" className="text-3xl hover:text-white transition-colors">🎅</a>
                    <a href="#" className="text-3xl hover:text-white transition-colors">🎁</a>
                    <a href="#" className="text-3xl hover:text-white transition-colors">❄️</a>
                </div>
            </div>
        </div>
        <div className="mt-10 pt-6 border-t border-green-700 text-center text-sm text-gray-400">
            © {new Date().getFullYear()} Initiative "5 Tage mehr". Ein Schulprojekt zur Förderung der politischen Teilhabe.
        </div>
    </footer>
);


// 8. Hauptanwendung
const App = () => {
    const targetDate = getTargetDate();
    const requiredSignatures = 100000;
    // State für die simulierte Anzahl an Unterschriften
    const [signatures, setSignatures] = useState(92345); // Startwert für den Fortschritt

    // Handler für die fiktive Unterschrift / Interessensbekundung
    const handleSign = (e) => {
        e.preventDefault();
        // Simuliert eine erfolgreiche Unterschrift und erhöht den Zähler
        setSignatures(prev => Math.min(requiredSignatures, prev + 1));
        // Hier müsste man eine Modal-Nachricht anzeigen, nicht alert()
        // Statt alert() verwenden wir console.log und eine visuelle Bestätigung.
        console.log('Interessensbekundung eingereicht. Zähler erhöht.');
        alert('Vielen Dank! Ihre Interessensbekundung wurde registriert und der Zähler erhöht. Bitte denken Sie daran, den offiziellen Bogen herunterzuladen!');
        // Formular zurücksetzen (optional)
        e.target.reset();
    };

    // Funktion zum reibungslosen Scrollen zu Sektionen
    const scrollToSection = useCallback((id) => {
        const element = document.getElementById(id);
        if (element) {
            // Offset für den fixierten Header berücksichtigen
            const offset = 80;
            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = element.getBoundingClientRect().top;
            const elementPosition = elementRect - bodyRect;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    }, []);


    return (
        <div className="min-h-screen bg-gray-50 font-sans antialiased">
            {/* Setzt die Tailwind-Klassen als Basis */}
            <style jsx global>{`
        body {
          margin-top: 80px; /* Platz für den fixierten Header */
        }
        .cta-button {
          transition: background-color 0.2s, transform 0.2s;
        }
      `}</style>

            <Header scrollToSection={scrollToSection} />

            <main>
                <HeroSection targetDate={targetDate} scrollToSection={scrollToSection} />
                <ArgumentSection />
                <ActionSection
                    signatures={signatures}
                    requiredSignatures={requiredSignatures}
                    handleSign={handleSign}
                />
                <ProcessSection />
            </main>

            <Footer />

        </div>
    );
};

export default App;