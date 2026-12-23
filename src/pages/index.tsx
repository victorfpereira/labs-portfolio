import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {usePluginData} from '@docusaurus/useGlobalData';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {profile} from '@site/src/data/profile';
import type {LabRepository} from '@site/plugins/github-labs-plugin';
import {PLUGIN_NAME} from '@site/plugins/github-labs-plugin';

import styles from './index.module.css';

type PluginGlobalData = {
  labs: LabRepository[];
};

export default function Home(): ReactNode {
  const data = usePluginData(PLUGIN_NAME) as PluginGlobalData | undefined;
  const labCount = data?.labs.length ?? 0;
  const photoSrc = useBaseUrl('/img/foto.jpg');

  return (
    <Layout
      title={profile.name}
      description={`${profile.role}. Portfólio com labs em Java, mensageria e arquitetura.`}>
      <header className={styles.hero}>
        <div className="container">
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <Heading as="h1" className={styles.name}>
                {profile.name}
              </Heading>
              <p className={styles.role}>{profile.role}</p>
              <p className={styles.summary}>{profile.summary}</p>
              <p className={styles.meta}>
                <span>{profile.location}</span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <a href={profile.linkedin}>LinkedIn</a>
                <a href={profile.github}>GitHub</a>
              </p>
              <div className={styles.actions}>
                <Link className="button button--primary button--lg" to="/labs">
                  Ver labs{labCount > 0 ? ` (${labCount})` : ''}
                </Link>
                <Link
                  className="button button--secondary button--lg"
                  href={profile.cvPath}>
                  Baixar currículo
                </Link>
              </div>
            </div>
            <img
              className={styles.portrait}
              src={photoSrc}
              alt={profile.name}
              width={1024}
              height={1024}
            />
          </div>
        </div>
      </header>

      <main>
        <section className={styles.section}>
          <div className="container">
            <Heading as="h2" className={styles.sectionTitle}>
              Especialidades
            </Heading>
            <p className={styles.sectionLead}>
              O recorte que mais aparece no trabalho e nos laboratórios.
            </p>
            <div className={styles.skillGrid}>
              {profile.skills.map((group) => (
                <div key={group.group} className={styles.skillGroup}>
                  <h3>{group.group}</h3>
                  <ul className={styles.chips}>
                    {group.items.map((item) => (
                      <li key={item} className={styles.chip}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sectionAlt}`}>
          <div className="container">
            <Heading as="h2" className={styles.sectionTitle}>
              Experiência
            </Heading>
            <p className={styles.sectionLead}>
              Trajetória recente em sistemas críticos, liderança técnica e
              back-end Java.
            </p>
            <ol className={styles.timeline}>
              {profile.experience.map((job) => (
                <li key={`${job.company}-${job.period}`} className={styles.job}>
                  <p className={styles.period}>{job.period}</p>
                  <div>
                    <h3>{job.role}</h3>
                    <p className={styles.jobMeta}>
                      {job.company} · {job.place}
                    </p>
                    <ul>
                      {job.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
            <p className={styles.earlier}>{profile.earlier}</p>
          </div>
        </section>

        <section className={styles.section}>
          <div className="container">
            <Heading as="h2" className={styles.sectionTitle}>
              Formação
            </Heading>
            <div className={styles.eduGrid}>
              <ul>
                {profile.education.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <ul>
                {profile.languages.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
