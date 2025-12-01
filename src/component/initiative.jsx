//Alte Website



// InitiativeSite.jsx (ohne TailwindCSS!)
// Komplett eigenes CSS, funktioniert in jedem normalen React‑Projekt.
// Du musst zusätzlich die untenstehende CSS-Datei in dein Projekt einfügen.

import React from "react";
import "/src/initiative.css";

const SIGNATURE_PDF = "https://www.sp-ps.ch/wp-content/uploads/2022/03/220303_sps_sammelbogen_kitainitiative_a4_de.pdf";

export default function InitiativeSite() {
    return (
        <div className="page">
            <header className="header">
                <div className="header-inner">
                    <div className="header-left">
                        <div className="header-icon">🎄</div>
                        <div>
                            <h1>Eine Woche mehr Weihnachtsferien</h1>
                            <p>Mehr Zeit zum Erholen — für bessere Weihnachtsstimmung</p>
                        </div>
                    </div>

                    <nav className="nav">
                        <a href="#about">Über die Initiative</a>
                        <a href="#vorteile">Vorteile</a>
                        <a href="#faq">FAQ</a>
                        <a href="#unterzeichnen" className="nav-btn">Unterschreiben</a>
                    </nav>
                </div>
            </header>

            <main className="content">
                {/* HERO */}
                <section className="hero">
                    <div>
                        <h2 className="hero-title">
                            Eine Woche mehr Weihnachtsferien —
                            <span className="red"> für Ruhe, Familie und Besinnlichkeit</span>
                        </h2>
                        <p className="hero-text">
                            Unsere Initiative fordert eine zusätzliche Woche Weihnachtsferien.
                            Mehr Erholungszeit = bessere Stimmung & weniger Stress.
                        </p>

                        <div className="button-row">
                            <a href="#unterzeichnen" className="btn-red">Unterschriftenbogen herunterladen</a>
                            <a href="#vorteile" className="btn-outline">Mehr erfahren</a>
                        </div>

                        <p className="info-text">
                            * Digitale Unterschriften sind ungültig. Bitte PDF herunterladen und bei der Gemeinde einreichen.
                        </p>
                    </div>

                    <div className="download-box">
                        <h3>Schnell-Download</h3>
                        <p>Offizieller Unterschriftenbogen als PDF.</p>

                        <div className="button-row">
                            <a href={SIGNATURE_PDF} target="_blank" rel="noopener noreferrer" download className="btn-green">📥 Download</a>
                            <button onClick={() => window.open(SIGNATURE_PDF, "_blank")} className="btn-outline">🔍 Öffnen</button>
                        </div>

                        <div className="small-info">Online‑Unterschriften sind ungültig.</div>
                    </div>
                </section>

                {/* ABOUT */}
                <section id="about" className="section">
                    <h3>Warum diese Initiative?</h3>
                    <div className="card-grid">
                        <div className="card">
                            <h4>Mehr Erholung</h4>
                            <p>Eine zusätzliche Woche reduziert Stress.</p>
                        </div>
                        <div className="card">
                            <h4>Stärkung des Familienlebens</h4>
                            <p>Mehr gemeinsame Zeit in der Adventszeit.</p>
                        </div>
                        <div className="card">
                            <h4>Bessere Vorbereitung</h4>
                            <p>Weniger Abschlussstress für Lehrpersonen.</p>
                        </div>
                    </div>
                </section>

                {/* BENEFITS */}
                <section id="vorteile" className="section">
                    <h3>Vorteile auf einen Blick</h3>
                    <ul className="benefits">
                        <li>Weniger Druck</li>
                        <li>Bessere Erholung</li>
                        <li>Mehr Zeit für Familie</li>
                        <li>Stärkung lokaler Traditionen</li>
                        <li>Entlastung der Haushalte</li>
                        <li>Bessere Lernbereitschaft</li>
                    </ul>
                </section>

                {/* SIGN GUIDE */}
                <section id="unterzeichnen" className="section sign-box">
                    <h3>So unterschreibst du</h3>
                    <ol className="steps">
                        <li>PDF herunterladen.</li>
                        <li>Formular ausdrucken.</li>
                        <li>Unterschreiben lassen.</li>
                        <li>Kontaktangaben ausfüllen.</li>
                        <li>Bei der Gemeinde einreichen.</li>
                    </ol>

                    <div className="button-row">
                        <a href={SIGNATURE_PDF} download className="btn-green">📥 PDF herunterladen</a>
                        <button onClick={() => window.print()} className="btn-outline">🖨️ Drucken</button>
                    </div>

                    <p className="info-text">Tipp: Drucke mehrere Kopien zum Sammeln!</p>
                </section>

                {/* FAQ */}
                <section id="faq" className="section">
                    <h3>Häufige Fragen</h3>
                    <details className="faq">
                        <summary>Sind Online‑Unterschriften gültig?</summary>
                        <p>Nein, es braucht handschriftliche Unterschriften.</p>
                    </details>

                    <details className="faq">
                        <summary>Wo reiche ich den Bogen ein?</summary>
                        <p>Bei deiner Gemeindeverwaltung.</p>
                    </details>

                    <details className="faq">
                        <summary>Wer darf unterschreiben?</summary>
                        <p>Stimmberechtigte Einwohnerinnen und Einwohner.</p>
                    </details>
                </section>

                <footer className="footer">
                    <p>Schulprojekt – Beispielseite</p>
                    <a href={SIGNATURE_PDF}>Offizieller Sammelbogen</a>
                </footer>
            </main>
        </div>
    );
}
