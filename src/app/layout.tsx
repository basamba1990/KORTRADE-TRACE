import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'KORTRADE-TRACE', description: 'Registre commercial vérifiable' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="fr"><body>{children}</body></html>; }
