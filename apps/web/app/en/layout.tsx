import type { ReactNode } from 'react';
import { EnglishDocumentLanguage } from './language';
export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <><EnglishDocumentLanguage />{children}</>;
}
