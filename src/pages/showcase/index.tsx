import React, { useState, useMemo, useCallback, useEffect } from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import ShowcaseCard from '@site/src/components/showcase/ShowcaseCard';
import ShowcaseHeader from '@site/src/components/showcase/ShowcaseHeader';
import { useHistory, useLocation } from '@docusaurus/router';
import { toggleListItem } from '../../utils/jsUtils';
import { SortedApplications, Application } from '../../data/applications';
import { TagType, Tags, TagList } from '../../data/tags';
import styles from './index.module.css';

type Operator = 'OR' | 'AND';

const TITLE = 'AIR Application Showcase';
const DESCRIPTION =
  'Explore production games, creative tools, utilities, and enterprise apps shipped across desktop and mobile with the AIR SDK.';
const EDIT_URL =
  'https://github.com/airsdk/airsdk.dev/edit/main/src/data/applications.tsx';

function filterApplications(
  applications: Application[],
  selectedTags: TagType[],
  operator: Operator,
  searchQuery: string
) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return applications.filter((application) => {
    if (normalizedQuery.length > 0) {
      const matchesQuery =
        application.title.toLowerCase().includes(normalizedQuery) ||
        application.description.toLowerCase().includes(normalizedQuery);
      if (!matchesQuery) {
        return false;
      }
    }

    if (selectedTags.length === 0) {
      return true;
    }

    if (application.tags.length === 0) {
      return false;
    }

    if (operator === 'AND') {
      return selectedTags.every((tag) => application.tags.includes(tag));
    }
    return selectedTags.some((tag) => application.tags.includes(tag));
  });
}

const TagQueryStringKey = 'tags';

function readSearchTags(search: string) {
  return new URLSearchParams(search).getAll(TagQueryStringKey) as TagType[];
}

function replaceSearchTags(search: string, newTags: TagType[]) {
  const searchParams = new URLSearchParams(search);
  searchParams.delete(TagQueryStringKey);
  newTags.forEach((tag) => searchParams.append(TagQueryStringKey, tag));
  return searchParams.toString();
}

function useSelectedTags() {
  const location = useLocation();
  const { push } = useHistory();
  const [selectedTags, setSelectedTags] = useState<TagType[]>([]);

  useEffect(() => {
    const tags = readSearchTags(location.search);
    setSelectedTags(tags);
  }, [location]);

  const toggleTag = useCallback(
    (tag: TagType) => {
      const tags = readSearchTags(location.search);
      const newTags = toggleListItem(tags, tag);
      const newSearch = replaceSearchTags(location.search, newTags);
      push({ ...location, search: newSearch });
    },
    [location, push]
  );

  const clearTags = useCallback(() => {
    const newSearch = replaceSearchTags(location.search, []);
    push({ ...location, search: newSearch });
  }, [location, push]);

  return { selectedTags, toggleTag, clearTags };
}

function Showcase() {
  const { selectedTags, toggleTag, clearTags } = useSelectedTags();
  const [operator, setOperator] = useState<Operator>('OR');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredApplications = useMemo(
    () => filterApplications(SortedApplications, selectedTags, operator, searchQuery),
    [selectedTags, operator, searchQuery]
  );

  const hasFilters = selectedTags.length > 0 || searchQuery.trim().length > 0;

  return (
    <Layout title={TITLE} description={DESCRIPTION}>
      <ShowcaseHeader
        title={TITLE}
        description={DESCRIPTION}
        linkText="Add your application"
        linkUrl={EDIT_URL}
        totalCount={SortedApplications.length}
      />

      <main className={styles.showcaseMain}>
        <div className="container">
          <section className={styles.filterPanel} aria-label="Filter showcase applications">
            <div className={styles.filterTopRow}>
              <div className={styles.searchField}>
                <label htmlFor="showcase-search" className={styles.srOnly}>
                  Search applications
                </label>
                <input
                  id="showcase-search"
                  type="search"
                  className={styles.searchInput}
                  placeholder="Search apps and games..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className={styles.filterMeta}>
                <span className={styles.resultCount} aria-live="polite">
                  Showing <strong>{filteredApplications.length}</strong> of{' '}
                  {SortedApplications.length}
                </span>

                {selectedTags.length > 1 && (
                  <div className={styles.operatorGroup} role="group" aria-label="Tag matching mode">
                    <button
                      type="button"
                      className={clsx(
                        styles.operatorBtn,
                        operator === 'OR' && styles.operatorBtnActive
                      )}
                      aria-pressed={operator === 'OR'}
                      onClick={() => setOperator('OR')}
                    >
                      Match any
                    </button>
                    <button
                      type="button"
                      className={clsx(
                        styles.operatorBtn,
                        operator === 'AND' && styles.operatorBtnActive
                      )}
                      aria-pressed={operator === 'AND'}
                      onClick={() => setOperator('AND')}
                    >
                      Match all
                    </button>
                  </div>
                )}

                {hasFilters && (
                  <button
                    type="button"
                    className={styles.clearButton}
                    onClick={() => {
                      clearTags();
                      setSearchQuery('');
                    }}
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </div>

            <div className={styles.tagFilterList} role="group" aria-label="Filter by category or platform">
              {TagList.map((tag) => {
                const tagInfo = Tags[tag];
                const isSelected = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    className={clsx(
                      styles.filterChip,
                      isSelected && styles.filterChipActive
                    )}
                    aria-pressed={isSelected}
                    title={tagInfo.description}
                    onClick={() => toggleTag(tag)}
                  >
                    <span className={styles.chipIcon} aria-hidden="true">
                      {tagInfo.icon}
                    </span>
                    <span>{tagInfo.label}</span>
                    {isSelected && (
                      <span className={styles.chipCheck} aria-hidden="true">
                        &#10003;
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          <section className={styles.cardsSection}>
            {filteredApplications.length > 0 ? (
              <div className={styles.cardsGrid}>
                {filteredApplications.map((app) => (
                  <ShowcaseCard key={app.title} application={app} />
                ))}
              </div>
            ) : (
              <div className={styles.emptyState}>
                <h3>No matching applications</h3>
                <p>Try clearing a tag filter or broadening your search term.</p>
                <button
                  type="button"
                  className="button button--primary"
                  onClick={() => {
                    clearTags();
                    setSearchQuery('');
                  }}
                >
                  Reset filters
                </button>
              </div>
            )}
          </section>
        </div>
      </main>
    </Layout>
  );
}

export default Showcase;
