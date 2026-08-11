import { ExternalLink, GitBranch, Calendar } from 'lucide-react';
import { Tag } from '../ui/Tag';
import { Button } from '../ui/Button';
import './ProjectCard.css';

/**
 * ProjectCard — Card de projeto individual
 * Usa article semanticamente correto com heading hierárquico
 */
export function ProjectCard({ project, index }) {
  const {
    titulo,
    descricao,
    tags_tecnologias = [],
    link_github,
    link_deploy,
    data_criacao,
  } = project;

  const formattedDate = data_criacao
    ? new Date(data_criacao).toLocaleDateString('pt-BR', {
        month: 'long',
        year: 'numeric',
      })
    : null;

  return (
    <article
      className={`project-card animate-fade-in-up`}
      style={{ animationDelay: `${index * 80}ms` }}
      aria-labelledby={`card-title-${project.id}`}
    >
      {/* Barra de destaque decorativa */}
      <div className="project-card__accent-bar" aria-hidden="true" />

      {/* Cabeçalho do card */}
      <header className="project-card__header">
        <h3
          id={`card-title-${project.id}`}
          className="project-card__title"
        >
          {titulo}
        </h3>

        {formattedDate && (
          <time
            dateTime={data_criacao}
            className="project-card__date"
            aria-label={`Criado em ${formattedDate}`}
          >
            <Calendar size={12} aria-hidden="true" />
            {formattedDate}
          </time>
        )}
      </header>

      {/* Descrição */}
      <p className="project-card__description">{descricao}</p>

      {/* Tags de tecnologias */}
      {tags_tecnologias.length > 0 && (
        <ul
          className="project-card__tags"
          role="list"
          aria-label={`Tecnologias: ${tags_tecnologias.join(', ')}`}
        >
          {tags_tecnologias.map((tag) => (
            <li key={tag} role="listitem">
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>
      )}

      {/* Ações */}
      <div className="project-card__actions" role="group" aria-label={`Links do projeto ${titulo}`}>
        {link_github && (
          <Button
            href={link_github}
            variant="outline"
            size="sm"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver código de ${titulo} no GitHub — abre em nova aba`}
          >
            <GitBranch size={16} aria-hidden="true" />
            GitHub
          </Button>
        )}

        {link_deploy && (
          <Button
            href={link_deploy}
            variant="primary"
            size="sm"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver demo de ${titulo} — abre em nova aba`}
          >
            <ExternalLink size={16} aria-hidden="true" />
            Demo
          </Button>
        )}
      </div>
    </article>
  );
}
