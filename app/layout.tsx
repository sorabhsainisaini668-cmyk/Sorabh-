import './globals.css';import { Inter } from 'next/font/google';import { Providers } from '@/components/providers';import { Shell } from '@/components/shell';
const inter=Inter({subsets:['latin']});export const metadata={title:'NiftyPaper Pro',description:'TradingView-style paper trading app'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body className={inter.className}><Providers><Shell>{children}</Shell></Providers></body></html>}
