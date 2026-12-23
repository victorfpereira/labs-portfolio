import type {ReactNode} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

export default function SiteBanner(): ReactNode {
  const bannerSrc = useBaseUrl('/img/banner.jpg');

  return (
    <div className={styles.banner}>
      <img
        className={styles.image}
        src={bannerSrc}
        alt="Victor Freire — Building scalable solutions with clean code and modern technologies. Java, Spring Boot, Angular, Docker e PostgreSQL."
        width={1024}
        height={381}
      />
    </div>
  );
}
