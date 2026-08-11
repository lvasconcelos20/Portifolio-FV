import { skills } from '../../data/skills';
import { User } from 'lucide-react';
import './About.css';

/**
 * About — Seção Sobre + Habilidades
 * Apresentação pessoal + competências técnicas organizadas por categoria
 */
export function About() {
  return (
    <section
      id="sobre"
      className="section about"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <header className="section-header animate-fade-in-up">
          <p className="about__section-label" aria-hidden="true">
            <User size={16} aria-hidden="true" /> Sobre mim
          </p>
          <h2 id="about-heading">Quem sou eu</h2>
          <div className="section-divider" aria-hidden="true" />
        </header>

        <div className="about__layout">
          {/* Bio */}
          <div className="about__bio animate-fade-in-up">
            <p>
              Sou desenvolvedor com foco em backend — trabalho projetando e
              implementando APIs, modelagem de dados, integrações e infraestrutura
              para aplicações confiáveis e escaláveis.
            </p>
            <p>
              Também atuo com front-end quando necessário (React, Next.js,
              TypeScript e Angular), garantindo integração consistente entre cliente e
              servidor e entregando experiências de usuário coerentes.
            </p>
            <p>
              Atualmente trabalho com <strong>PHP</strong> 
              em projetos de backend; porém tenho também experiência com Node.js,
              FastAPI (Python), PostgreSQL, Oracle e Docker.
            </p>

            {/* Fatos rápidos */}
            <ul className="about__facts" role="list" aria-label="Fatos sobre mim">
              <li>
                <span className="about__fact-icon" aria-hidden="true">📍</span>
                Recife - PE, Brasil
              </li>
              <li>
                <span className="about__fact-icon" aria-hidden="true">💼</span>
                Disponível para freelance
              </li>
              <li>
                <span className="about__fact-icon" aria-hidden="true">🌐</span>
                Inglês intermediário (leitura e escrita técnica )
              </li>
              <li>
                <span className="about__fact-icon" aria-hidden="true">🎓</span>
                Cursando Sistemas de Informação na UFPE
              </li>
            </ul>
          </div>

          {/* Habilidades */}
          <div className="about__skills">
            <h3 className="about__skills-title sr-only">Habilidades técnicas</h3>

            <div className="about__skills-grid" role="list" aria-label="Habilidades técnicas por categoria">
              {skills.map((skillGroup, idx) => (
                <div
                  key={skillGroup.category}
                  className="about__skill-card animate-fade-in-up"
                  style={{ animationDelay: `${idx * 100}ms` }}
                  role="listitem"
                >
                  <div className="about__skill-header">
                    <span
                      className="about__skill-icon"
                      role="img"
                      aria-label={skillGroup.category}
                    >
                      {skillGroup.icon}
                    </span>
                    <h4 className="about__skill-category">
                      {skillGroup.category}
                    </h4>
                  </div>

                  <ul className="about__skill-list" role="list">
                    {skillGroup.items.map((skill) => (
                      <li key={skill} className="about__skill-item">
                        <span className="about__skill-dot" aria-hidden="true" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
