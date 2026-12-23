import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {usePluginData} from '@docusaurus/useGlobalData';
import useBaseUrl from '@docusaurus/useBaseUrl';
import LabCard from '@site/src/components/LabCard';
import {profile} from '@site/src/data/profile';
import type {LabRepository} from '@site/plugins/github-labs-plugin';
import {PLUGIN_NAME} from '@site/plugins/github-labs-plugin';

import styles from './index.module.css';

type PluginGlobalData = {
  labs: LabRepository[];
};

export default function Home(): ReactNode {
  const data = usePluginData(PLUGIN_NAME) as PluginGlobalData | undefined;
  const labs = data?.labs ?? [];
  const photoSrc = useBaseUrl('/img/foto.jpg');

  return (
    <Layout
      title={profile.name}
      description={`${profile.role}. Sistemas críticos, Java e Spring Boot, com labs de estudo em mensageria e arquitetura.`}>
      <header className={styles.hero}>
        <div className="container">
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <p className={styles.kicker}>{profile.role}</p>
              <Heading as="h1" className={styles.name}>
                {profile.name}
              </Heading>
              <p className={styles.intro}>{profile.intro}</p>
              <ul className={styles.facts}>
                <li>
                  <strong>{profile.years}</strong>
                  <span>anos de experiência</span>
                </li>
                <li>
                  <strong>Java</strong>
                  <span>Spring Boot e APIs</span>
                </li>
                <li>
                  <strong>{profile.location}</strong>
                  <span>base atual</span>
                </li>
              </ul>
              <div className={styles.actions}>
                <Link className="button button--primary button--lg" to="/labs">
                  Ver labs de estudo
                </Link>
                <a
                  className="button button--secondary button--lg"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer">
                  Abrir LinkedIn
                </a>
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
              Sobre
            </Heading>
            <div className={styles.about}>
              {profile.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sectionAlt}`}>
          <div className="container">
            <div className={styles.sectionHead}>
              <Heading as="h2" className={styles.sectionTitle}>
                Labs de estudo
              </Heading>
              <p className={styles.sectionLead}>
                Repositórios públicos em que registro experimentos de
                mensageria, arquitetura e back-end. Cada lab é um estudo, não um
                produto.
              </p>
            </div>
            {labs.length > 0 ? (
              <ul className={styles.labGrid}>
                {labs.map((lab) => (
                  <li key={lab.name}>
                    <LabCard lab={lab} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className={styles.emptyLabs}>
                Os labs aparecem aqui depois do próximo build, quando houver
                repositórios públicos com sufixo -lab.
              </p>
            )}
          </div>
        </section>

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
                  <div className={styles.jobBody}>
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

        <section className={`${styles.section} ${styles.sectionAlt}`}>
          <div className="container">
            <div className={styles.closeGrid}>
              <div>
                <Heading as="h2" className={styles.sectionTitle}>
                  Formação
                </Heading>
                <ul className={styles.plainList}>
                  {profile.education.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <ul className={styles.plainList}>
                  {profile.languages.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className={styles.contactCard}>
                <Heading as="h2" className={styles.sectionTitle}>
                  Contato
                </Heading>
                <p className={styles.sectionLead}>
                  Para conversar sobre trabalho, arquitetura ou os labs.
                </p>
                <div className={styles.contactLinks}>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer">
                    LinkedIn
                  </a>
                  <a href={profile.github}>GitHub</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
