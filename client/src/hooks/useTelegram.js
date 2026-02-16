import { useState, useEffect } from 'react';

const tg = window.Telegram.WebApp;

export function useTelegram() {
  // Initialize state directly from the source to avoid cascading renders
  const [user] = useState(tg.initDataUnsafe?.user || null);

  useEffect(() => {
    if (tg) {
      tg.ready();
      tg.expand();
    }
  }, []);

  const onClose = () => tg.close();

  const triggerHaptic = (style = 'medium') => {
    if (tg.HapticFeedback) {
      tg.HapticFeedback.impactOccurred(style);
    }
  };

  return {
    onClose,
    triggerHaptic,
    tg,
    user,
    queryId: tg.initDataUnsafe?.query_id,
  };
}