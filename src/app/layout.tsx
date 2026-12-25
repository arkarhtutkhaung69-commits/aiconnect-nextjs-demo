import type { Metadata } from 'next';
import './globals.css';
import AiConnectShell from '@/components/AiConnectShell';

export const metadata: Metadata = {
  title: 'AI Connect Next.js Demo',
  description: 'Next.js App Router demo powered by @tensorpass/aiconnect',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AiConnectShell>{children}</AiConnectShell>
      </body>
    </html>
  );
}
