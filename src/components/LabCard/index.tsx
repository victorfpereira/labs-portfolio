import clsx from 'clsx';
import Link from '@docusaurus/Link';
import type {LabRepository} from '@site/plugins/github-labs-plugin';
import styles from './styles.module.css';

type LabCardProps = {
  lab: LabRepository;
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export default function LabCard({lab}: LabCardProps) {
  return (
    <article className={clsx('card', styles.labCard)}>
      <div className={styles.cardBody}>
        <h3 className={styles.title}>
          <Link href={lab.htmlUrl} className={styles.titleLink}>
            {lab.name}
          </Link>
        </h3>
        <p className={styles.description}>{lab.description}</p>
        <div className={styles.meta}>
          {lab.language ? (
            <span className={styles.badge}>{lab.language}</span>
          ) : null}
          <span className={styles.metaItem}>
            Atualizado em {formatDate(lab.updatedAt)}
          </span>
          {lab.stargazersCount > 0 ? (
            <span className={styles.metaItem}>★ {lab.stargazersCount}</span>
          ) : null}
        </div>
        <div className={styles.actions}>
          <Link
            className="button button--primary button--sm"
            href={lab.htmlUrl}>
            Ver no GitHub
          </Link>
          {lab.homepage ? (
            <Link
              className="button button--secondary button--sm"
              href={lab.homepage}>
              Demo
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}