import type { Metadata } from 'next';
import { Shell } from '@/components/shell';
import { demoMode,configured } from '@/lib/config';
import './globals.css';
import './theme.css';
import './dark.css';
export const metadata:Metadata={title:{default:'FindBack — A way back',template:'%s | FindBack'},description:'Missing people, lost belongings and trusted help across Pakistan.',robots:{index:false,follow:false},openGraph:{title:'FindBack',description:'Community reporting and guidance across Pakistan.'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Shell demo={demoMode} connected={configured}>{children}</Shell></body></html>}
