import React, { memo } from 'react';
import styles from './styles.module.css';
import Image from '@theme/IdealImage';
import { Application } from '../../../data/applications';
import { Tag, TagType, Tags, TagList } from '../../../data/tags';
import { sortBy } from '../../../utils/jsUtils';

function TagBadge({ label, description, icon }: Tag) {
  return (
    <span className={styles.tagBadge} title={`${label}: ${description}`}>
      <span className={styles.tagIconWrap} aria-hidden="true">
        {icon}
      </span>
      <span className={styles.tagLabel}>{label}</span>
    </span>
  );
}

function ShowcaseCardTags({ tags }: { tags: TagType[] }) {
  const tagObjects = tags
    .map((tag) => ({ tag, ...Tags[tag] }))
    .filter((tagObject) => !!tagObject.label);

  const tagObjectsSorted = sortBy(tagObjects, (tagObject) =>
    TagList.indexOf(tagObject.tag)
  );

  return (
    <div className={styles.tagRow}>
      {tagObjectsSorted.map((tagObject) => (
        <TagBadge key={tagObject.tag} {...tagObject} />
      ))}
    </div>
  );
}

const ShowcaseCard = memo(function ShowcaseCard({
  application,
}: {
  application: Application;
}) {
  const isHighlighted = application.tags.includes('highlight');

  return (
    <article className={styles.showcaseCard}>
      <div className={styles.showcaseCardImage}>
        <Image img={application.preview} alt={application.title} />
        {isHighlighted && <span className={styles.featuredBadge}>Featured</span>}
      </div>

      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{application.title}</h3>
        <ShowcaseCardTags tags={application.tags} />
        <p className={styles.cardDescription}>{application.description}</p>
      </div>

      {(application.website || application.appStoreUrl || application.playStoreUrl) && (
        <div className={styles.cardFooter}>
          {(application.appStoreUrl || application.playStoreUrl) && (
            <div className={styles.storeButtons}>
              {application.appStoreUrl && (
                <a
                  className={styles.storeLink}
                  href={application.appStoreUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <img
                    src="/images/appstore.svg"
                    alt={`Download ${application.title} on the App Store`}
                    loading="lazy"
                  />
                </a>
              )}
              {application.playStoreUrl && (
                <a
                  className={styles.storeLink}
                  href={application.playStoreUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <img
                    src="/images/playstore.png"
                    alt={`Get ${application.title} on Google Play`}
                    loading="lazy"
                  />
                </a>
              )}
            </div>
          )}

          {application.website && (
            <a
              className={styles.websiteButton}
              href={application.website}
              target="_blank"
              rel="noreferrer noopener"
            >
              Visit Website &rarr;
            </a>
          )}
        </div>
      )}
    </article>
  );
});

export default ShowcaseCard;
