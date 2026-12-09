import React from 'react';
import Layout from '@theme/Layout';
import CommunityHeader from '../../components/community/CommunityHeader';
import FullWidthCard from '../../components/general/FullWidthCard';
import Link from '@docusaurus/Link';
import styles from './index.module.css';

const TITLE = 'AIR Community';
const DESCRIPTION =
  'Connect with fellow ActionScript and AIR developers, ask questions, report issues, and stay up to date across the AIR ecosystem.';

const CHANNELS = [
  {
    id: 'discussions',
    eyebrow: 'Q&A & Ideas',
    title: 'GitHub Discussions',
    description:
      'Get involved with the AIR community in the official discussion forum on GitHub. Ask questions, share architecture patterns, and learn from experienced AIR developers.',
    cta: 'Join Discussions',
    url: 'https://github.com/airsdk/Adobe-Runtime-Support/discussions',
    logo: '/images/discussions.svg',
    logoAlt: 'GitHub Discussions',
    screenshot: '/images/github_discussions_screen.png',
    screenshotAlt: 'Preview of AIR SDK GitHub Discussions forum',
  },
  {
    id: 'issues',
    eyebrow: 'Bug Reports & Feature Requests',
    title: 'Issue Tracker',
    description:
      'Run into a runtime bug or want to propose a new platform feature for AIR? Head to the official HARMAN AIR Runtime Support issue tracker on GitHub.',
    cta: 'Open Issue Tracker',
    url: 'https://github.com/airsdk/Adobe-Runtime-Support/issues',
    logo: '/images/GitHub_Logo.png',
    logoAlt: 'GitHub',
    screenshot: '/images/github_issuetracker_screen.png',
    screenshotAlt: 'Preview of AIR SDK GitHub Issue Tracker',
  },
  {
    id: 'starling',
    eyebrow: 'Game & GPU Framework',
    title: 'Starling Forum',
    description:
      'Starling is one of the most widely used GPU rendering frameworks for AIR. Its active community forum covers Starling, Feathers UI, and general AIR development.',
    cta: 'Visit Starling Forum',
    url: 'https://forum.starling-framework.org/',
    logo: '/images/starling_logo.png',
    logoAlt: 'Starling Framework',
    screenshot: '/images/starling_forum_screen.png',
    screenshotAlt: 'Preview of the Starling Framework developer forum',
  },
  {
    id: 'discord',
    eyebrow: 'Real-Time Chat',
    title: 'AIR SDK Discord',
    description:
      'Join fellow AIR developers on the community Discord server to chat in real time, share showcase work-in-progress, and get quick troubleshooting help.',
    cta: 'Join Discord Server',
    url: 'https://discord.gg/pxbfJTqMZt',
    logo: '/images/discord_logo.svg',
    logoAlt: 'Discord',
    screenshot: '/images/discord_screen.png',
    screenshotAlt: 'Preview of the AIR SDK Discord community server',
  },
];

function Community() {
  return (
    <Layout title={TITLE} description={DESCRIPTION}>
      <CommunityHeader title={TITLE} description={DESCRIPTION} />
      <main className={styles.communityMain}>
        <div className="container">
          {CHANNELS.map((channel) => (
            <FullWidthCard
              key={channel.id}
              left={
                <div className={styles.channelCopy}>
                  <div className={styles.logoBadge}>
                    <img src={channel.logo} alt={channel.logoAlt} />
                  </div>
                  <span className={styles.eyebrow}>{channel.eyebrow}</span>
                  <h2 className={styles.channelTitle}>{channel.title}</h2>
                  <p className={styles.channelDescription}>{channel.description}</p>
                  <Link className="button button--primary" to={channel.url}>
                    {channel.cta} &rarr;
                  </Link>
                </div>
              }
              right={
                <div className={styles.screenshotFrame}>
                  <div className={styles.browserBar} aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <img
                    src={channel.screenshot}
                    alt={channel.screenshotAlt}
                    loading="lazy"
                    className={styles.screenshotImg}
                  />
                </div>
              }
            />
          ))}
        </div>
      </main>
    </Layout>
  );
}

export default Community;
