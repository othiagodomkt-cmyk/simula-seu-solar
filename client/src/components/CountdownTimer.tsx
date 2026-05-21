import { useEffect, useState } from 'react';

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<string>('24:00:00');

  useEffect(() => {
    // Pega o tempo de expiração do localStorage ou cria um novo
    const getExpirationTime = () => {
      const stored = localStorage.getItem('offerExpiration');
      if (stored) {
        const expiration = new Date(stored);
        if (expiration > new Date()) {
          return expiration;
        }
      }
      // Se não existe ou expirou, cria novo (24 horas a partir de agora)
      const newExpiration = new Date(Date.now() + 24 * 60 * 60 * 1000);
      localStorage.setItem('offerExpiration', newExpiration.toISOString());
      return newExpiration;
    };

    const expirationTime = getExpirationTime();

    const updateTimer = () => {
      const now = new Date();
      const difference = expirationTime.getTime() - now.getTime();

      if (difference <= 0) {
        setTimeLeft('00:00:00');
        return;
      }

      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / (1000 * 60)) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft(
        `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
      );
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-lg font-bold">
      <span className="text-sm">⏱️ Oferta válida por:</span>
      <span className="font-mono text-lg">{timeLeft}</span>
    </div>
  );
}
