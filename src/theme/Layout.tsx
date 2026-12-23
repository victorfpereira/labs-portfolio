import type {ReactNode} from 'react';
import Layout from '@theme-original/Layout';
import type {Props} from '@theme/Layout';
import SiteBanner from '@site/src/components/SiteBanner';

export default function LayoutWrapper(props: Props): ReactNode {
  const {children, ...layoutProps} = props;

  return (
    <Layout {...layoutProps}>
      <SiteBanner />
      {children}
    </Layout>
  );
}
