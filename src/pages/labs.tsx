import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import LabGrid from '@site/src/components/LabGrid';

export default function LabsPage(): ReactNode {
  return (
    <Layout
      title="Labs"
      description="Catálogo de laboratórios de portfólio: RabbitMQ, Kafka, Spring Batch e mais.">
      <header className="container padding-top--lg">
        <Heading as="h1">Labs</Heading>
        <p>
          Repositórios públicos com sufixo <code>-lab</code>, descobertos
          automaticamente no GitHub a cada build.
        </p>
      </header>
      <main>
        <LabGrid />
      </main>
    </Layout>
  );
}
