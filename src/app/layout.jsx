import './globals.css';

export const metadata = {
  title: 'ARCONS — Architects, Engineers & Valuers | Prayagraj (Est. 1997)',
  description:
    'Established in 1997 on Taskent Marg, Prayagraj. Led by Senior Architect & Valuer Akhileshwar Singh (B.Arch., M.E., C.O.A.), ARCONS offers comprehensive architectural design, structural engineering, interior architecture, and property valuation.',
  keywords: [
    'ARCONS Prayagraj',
    'Architect Akhileshwar Singh',
    'Architects in Prayagraj',
    'Structural Engineers Prayagraj',
    'Architectural Firm Taskent Marg',
    'Valuer Prayagraj',
    'Institutional Architecture India',
    'Civil Lines Architect'
  ],
  icons: {
    icon: '/assets/arcons-logo.jpg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/assets/arcons-logo.jpg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Noto+Serif+Devanagari:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
        {/* Direct compiled Tailwind CSS link to guarantee 100% styled output */}
        <link rel="stylesheet" href="/assets/styles.css" />
        <meta name="theme-color" content="#FAF9F6" />
      </head>
      <body className="bg-[#FAF9F6] text-[#181715] antialiased selection:bg-[#B45A38] selection:text-[#FAF9F6]">
        {children}
      </body>
    </html>
  );
}
