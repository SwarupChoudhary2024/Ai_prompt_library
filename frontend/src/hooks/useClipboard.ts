import { useState } from 'react';

export const useClipboard = (timeout: number = 2000) => {
  const [copied, setCopied] = useState(false);

  const copy = async (text: string) => {
    if (!navigator?.clipboard) return false;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), timeout);
      return true;
    } catch (err) {
      console.error('Copy failed', err);
      return false;
    }
  };

  return { copied, copy };
};