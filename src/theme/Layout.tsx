import type {ReactNode} from 'react';
import Layout from '@theme-original/Layout';
import type {Props} from '@theme/Layout';

export default function LayoutWrapper(props: Props): ReactNode {
  return <Layout {...props} />;
}
