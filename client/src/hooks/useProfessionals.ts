import { useState, useEffect } from 'react';
import { Professional } from '@/types/professional';

export function useProfessionals() {
  const [professionals, setProfessionals] = useState<Professional[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProfessionals = async () => {
      try {
        setLoading(true);
        const response = await fetch('/data/professionals.json');
        if (!response.ok) {
          throw new Error('Erro ao carregar profissionais');
        }
        const data = await response.json();
        setProfessionals(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro desconhecido');
        setProfessionals([]);
      } finally {
        setLoading(false);
      }
    };

    loadProfessionals();
  }, []);

  return { professionals, loading, error };
}
