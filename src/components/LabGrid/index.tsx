import {usePluginData} from '@docusaurus/useGlobalData';
import LabCard from '@site/src/components/LabCard';
import type {LabRepository} from '@site/plugins/github-labs-plugin';
import {PLUGIN_NAME} from '@site/plugins/github-labs-plugin';
import styles from './styles.module.css';

type PluginGlobalData = {
  labs: LabRepository[];
};

export default function LabGrid() {
  const data = usePluginData(PLUGIN_NAME) as PluginGlobalData | undefined;
  const labs = data?.labs ?? [];

  if (labs.length === 0) {
    return (
      <div className="container padding-vert--lg">
        <p className={styles.empty}>
          Nenhum repositório <code>*-lab</code> encontrado no momento.
        </p>
      </div>
    );
  }

  return (
    <section className={styles.section}>
      <div className="container">
        <p className={styles.count}>
          {labs.length} {labs.length === 1 ? 'lab publicado' : 'labs publicados'}
        </p>
        <ul className={styles.grid}>
          {labs.map((lab) => (
            <li key={lab.name} className={styles.gridItem}>
              <LabCard lab={lab} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}