import {useEffect, useState} from 'react';

export function useClock(): string {
  const format = () => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    return `${hh}:${mm}`;
  };

  const [clock, setClock] = useState<string>(format);

  useEffect(() => {
    const id = setInterval(() => {
      setClock(format());
    }, 15000);
    return () => clearInterval(id);
  }, []);

  return clock;
}
