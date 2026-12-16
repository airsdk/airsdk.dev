import React, { useEffect } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import { useHistory } from '@docusaurus/router';

export default function DocsFeaturesRedirect() {
  const history = useHistory();

  useEffect(() => {
    history.replace('/features');
  }, [history]);

  return (
    <>
      <Head>
        <meta httpEquiv="refresh" content="0; url=/features" />
        <link rel="canonical" href="https://airsdk.dev/features" />
        <title>Redirecting to Features | AIR SDK</title>
      </Head>
      <main className="container margin-vert--xl">
        <p>
          This page has moved to <Link to="/features">/features</Link>.
        </p>
      </main>
    </>
  );
}
