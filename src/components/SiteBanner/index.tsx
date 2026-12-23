import type {ReactNode} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

const BANNER_ALT =
  'Victor Freire, Software Engineer — Building software that solves real problems. Java, Spring Boot, Software Architecture e Distributed Systems.';

export default function SiteBanner(): ReactNode {
  const darkSrc = useBaseUrl('/img/banner_mini_dark.webp');
  const lightSrc = useBaseUrl('/img/banner_mini_light.webp');

  return (
    <div className={styles.banner}>
      <img
        className={`${styles.image} ${styles.imageDark}`}
        src={darkSrc}
        alt={BANNER_ALT}
        width={1024}
        height={384}
      />
      <img
        className={`${styles.image} ${styles.imageLight}`}
        src={lightSrc}
        alt={BANNER_ALT}
        width={1024}
        height={384}
      />
    </div>
  );
}
