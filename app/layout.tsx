import './globals.css'
import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Beer OS | Beer para Vivir', description: 'Sistema integral de gestión de Beer para Vivir' }
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="es"><body>{children}</body></html> }
