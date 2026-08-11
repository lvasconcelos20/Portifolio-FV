import { useState, useEffect } from 'react';

// URL configurável via variável de ambiente — sem rebuild necessário
const PROJECTS_URL = import.meta.env.VITE_PROJECTS_URL || '/projects.json';

/**
 * Hook para carregar projetos do JSON externo
 * - Suporta qualquer URL: arquivo local, GitHub Gist, Supabase Storage, CDN
 * - Ordena por relevância (menor número = mais relevante)
 * - Retorna estado de loading e error acessível
 */
export function useProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const fetchProjects = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(PROJECTS_URL);

        if (!response.ok) {
          throw new Error(`Erro ao carregar projetos: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();

        if (!cancelled) {
          // Valida e ordena por relevância
          const sorted = data
            .filter((p) => p.id && p.titulo)
            .sort((a, b) => (a.relevancia ?? 99) - (b.relevancia ?? 99));

          setProjects(sorted);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Não foi possível carregar os projetos.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchProjects();

    return () => {
      cancelled = true;
    };
  }, []);

  // Extrai todas as tags únicas para os filtros
  const allTags = [...new Set(projects.flatMap((p) => p.tags_tecnologias || []))].sort();

  return { projects, loading, error, allTags };
}
