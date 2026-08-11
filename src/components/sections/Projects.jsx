import { useState } from 'react';
import { useProjects } from '../../hooks/useProjects';
import { ProjectCard } from './ProjectCard';
import { Tag } from '../ui/Tag';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { ErrorMessage } from '../common/ErrorMessage';
import { Layers } from 'lucide-react';
import './Projects.css';

/**
 * Projects — Seção de projetos com filtros por tecnologia
 * Filtros implementados como radiogroup para acessibilidade total
 */
export function Projects() {
  const { projects, loading, error, allTags } = useProjects();
  const [selectedTag, setSelectedTag] = useState('all');

  const filteredProjects =
    selectedTag === 'all'
      ? projects
      : projects.filter((p) => p.tags_tecnologias?.includes(selectedTag));

  return (
    <section
      id="projetos"
      className="section projects"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        {/* Cabeçalho da seção */}
        <header className="section-header animate-fade-in-up">
          <p className="projects__section-label" aria-hidden="true">
            <Layers size={16} aria-hidden="true" /> Portfólio
          </p>
          <h2 id="projects-heading">Meus Projetos</h2>
          <div className="section-divider" aria-hidden="true" />
          <p>
            Projetos que desenvolvi com foco em qualidade, acessibilidade e boas
            práticas de engenharia.
          </p>
        </header>

        {/* Filtros por tecnologia */}
        {!loading && !error && allTags.length > 0 && (
          <div
            role="radiogroup"
            aria-label="Filtrar projetos por tecnologia"
            className="projects__filters animate-fade-in"
          >
            <Tag
              interactive
              active={selectedTag === 'all'}
              onClick={() => setSelectedTag('all')}
              aria-checked={selectedTag === 'all'}
            >
              Todos ({projects.length})
            </Tag>

            {allTags.map((tag) => (
              <Tag
                key={tag}
                interactive
                active={selectedTag === tag}
                onClick={() => setSelectedTag(tag)}
                aria-checked={selectedTag === tag}
              >
                {tag}
              </Tag>
            ))}
          </div>
        )}

        {/* Estados de loading/error */}
        {loading && <LoadingSpinner message="Carregando projetos..." />}

        {error && !loading && (
          <ErrorMessage
            message={error}
            onRetry={() => window.location.reload()}
          />
        )}

        {/* Grid de projetos */}
        {!loading && !error && (
          <>
            {filteredProjects.length === 0 ? (
              <p
                className="projects__empty"
                role="status"
                aria-live="polite"
              >
                Nenhum projeto encontrado com a tecnologia{' '}
                <strong>"{selectedTag}"</strong>.
              </p>
            ) : (
              <div
                className="projects__grid"
                aria-label={`${filteredProjects.length} projeto${filteredProjects.length !== 1 ? 's' : ''} encontrado${filteredProjects.length !== 1 ? 's' : ''}`}
                aria-live="polite"
                aria-atomic="false"
              >
                {filteredProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
