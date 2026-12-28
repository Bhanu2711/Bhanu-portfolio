import { useEffect, useRef, useState } from 'react';
import { LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Flame, LockKeyhole, Mail, BriefcaseBusiness } from 'lucide-react';
import type { Project } from '../data/portfolio';
import { SketchBot } from './SketchBot';

const icons = [Flame, LockKeyhole, Mail, BriefcaseBusiness];

export function ProjectShowcase({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = window.matchMedia('(hover: none), (pointer: coarse)');
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!media.matches || !grid.current) return;
      const articles = Array.from(grid.current.querySelectorAll('article'));
      const middle = window.innerHeight * .54;
      const visible = articles.map((article, index) => ({ index, rect: article.getBoundingClientRect() }))
        .filter(({ rect }) => rect.bottom > 110 && rect.top < window.innerHeight)
        .sort((a, b) => Math.abs((a.rect.top + a.rect.bottom) / 2 - middle) - Math.abs((b.rect.top + b.rect.bottom) / 2 - middle));
      if (visible[0]) setActive(visible[0].index);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    media.addEventListener('change', schedule);
    schedule();
    return () => { window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); media.removeEventListener('change', schedule); cancelAnimationFrame(frame); };
  }, []);
  return (
    <LayoutGroup id="project-mascot">
      <div className="project-grid paper-project-grid" ref={grid}>
        {projects.map((project, index) => {
          const Icon = icons[index % icons.length];
          return (
            <article className={project.githubUrl ? 'project-card project-card--linked paper-project' : 'project-card paper-project'}
              key={project.title} onPointerEnter={() => setActive(index)} onPointerDown={() => setActive(index)} onFocusCapture={() => setActive(index)}
              tabIndex={project.githubUrl ? undefined : 0} data-active={active === index}>
              {active === index && <motion.span className="project-bot" layoutId="card-hopper" transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 25 }}>
                <SketchBot variant="blue" />
              </motion.span>}
              <div className="project-card-top"><span className="window-dots" aria-hidden="true"><i/><i/><i/></span><span>project_{String(index+1).padStart(2,'0')}</span><ArrowUpRight aria-hidden="true" size={16}/></div>
              <div className="project-card-body">
                <div className="project-emblem"><Icon aria-hidden="true" size={30} strokeWidth={1.8}/><span>{project.eyebrow}</span></div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list" aria-label={project.title + ' technology stack'}>{project.stack.map(item => <span key={item}>{item}</span>)}</div>
                {project.githubUrl ? <a className="project-status" href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={'View ' + project.title + ' on GitHub (opens in a new tab)'}>View on GitHub ↗</a> : <p className="project-status">{project.status}</p>}
              </div>
            </article>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
