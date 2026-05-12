import type {Metadata} from 'next';
import { Montserrat } from 'next/font/google';
import './globals.css'; // Global styles

const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat' });

export const metadata: Metadata = {
  title: 'CoDIY - Robótica Educacional | Bett Brasil 2026',
  description: 'Toda escola ensina conteúdo. Poucas desenvolvem criadores. Conheça a metodologia da CoDIY.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={`${montserrat.variable} font-sans antialiased bg-[#000804] text-slate-50`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
