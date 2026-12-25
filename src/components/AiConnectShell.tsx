'use client';

import { useMemo } from 'react';
import { AiConnect } from '@tensorpass/aiconnect';
import { AiConnectProvider, AiChatPopup } from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';

const SYSTEM_PROMPT =
  'You are a helpful developer assistant built with TensorPass AI Connect. Keep answers clear and concise.';

export default function AiConnectShell({ children }: { children: React.ReactNode }) {
  const client = useMemo(
    () =>
      new AiConnect({
        siteKey: process.env.NEXT_PUBLIC_TENSORPASS_SITE_KEY ?? '',
      }),
    []
  );

  return (
    <AiConnectProvider client={client}>
      {children}
      <AiChatPopup
        system={SYSTEM_PROMPT}
        suggestions={[
          'Explain how AI Connect works',
          'Suggest a Next.js project idea',
          'Summarize React Server Components',
        ]}
      />
    </AiConnectProvider>
  );
}
