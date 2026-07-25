import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Lachini Vineyards | Artisanal Pinot Noir & Oregon Estate Winery',
  description: 'Artisanal Pinot Noir since 2001. Chehalem Mountains & Willamette Valley estate wines, tasting experiences, and wine club allocations.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Manrope:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning className="bg-[#F9F7F2] text-[#4A0E0E] selection:bg-[#B89B5E] selection:text-white antialiased font-['Manrope',sans-serif]">
        {children}
      </body>
    </html>
  );
}
