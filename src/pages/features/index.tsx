import React from 'react';
import Layout from '@theme/Layout';
import FeaturesHeader from '@site/src/components/features/FeaturesHeader';
import FeaturesPage from '@site/src/components/features/FeaturesPage';

const TITLE = 'Features';
const DESCRIPTION =
  'Explore the cross-platform capabilities, GPU-accelerated graphics, fast debugging and profiling, Native Extensions, and flexible licensing of the AIR SDK.';

export default function Features() {
  return (
    <Layout title={TITLE} description={DESCRIPTION}>
      <FeaturesHeader />
      <main className="container margin-vert--xl">
        <FeaturesPage />
      </main>
    </Layout>
  );
}
