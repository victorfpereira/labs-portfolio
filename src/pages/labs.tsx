import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import LabGrid from '@site/src/components/LabGrid';
import styles from './labs.module.css';

export default function LabsPage(): ReactNode {
  return (
    <Layout
      title="Labs"
      description="Laboratórios públicos de estudo em Java, mensageria, arquitetura e back-end.">
      <header className={styles.hero}>
        <div className="container">
          <p className={styles.kicker}>Estudo público</p>
          <Heading as="h1" className={styles.title}>
            Labs
          </Heading>
          <p className={styles.lead}>
            Cada repositório com sufixo -lab é um experimento em que eu estudo
            um tema: mensageria, lotes, arquitetura ou APIs. Não são produtos
            comerciais.
          </p>
        </div>
      </header>
      <main>
        <LabGrid />
      </main>
    </Layout>
  );
}
