'use client';
import { useEffect } from 'react';
export function EnglishDocumentLanguage() {
  useEffect(() => {
    document.documentElement.lang = 'en';
    return () => { document.documentElement.lang = 'id'; };
  }, []);
  return null;
}
