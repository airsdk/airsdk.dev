import React, { Component } from 'react';
import styles from './AIRSDKDownload.module.css';
import DownloadButton from './DownloadButton';

class APMDownload extends Component<{ platform?: string }> {
  apmGithubReleasesUrl = 'https://api.github.com/repos/airsdk/apm/releases';

  state = {
    loading: true,
    releases: [],
  };

  componentDidMount() {
    fetch(this.apmGithubReleasesUrl)
      .then((res) => res.json())
      .then((data) => {
        this.setState({
          loading: false,
          releases: Array.isArray(data) ? data : [],
        });
      })
      .catch(() => {
        this.setState({ loading: false, releases: [] });
      });
  }

  downloadURL = () => {
    const latestRelease = this.state.releases[0];
    if (!latestRelease) {
      return 'https://github.com/airsdk/apm/releases';
    }
    const version = latestRelease.name;
    const assetName = 'apm_' + version + '.zip';

    for (const asset of latestRelease.assets ?? []) {
      if (asset.name === assetName) {
        return asset.browser_download_url;
      }
    }

    return 'https://github.com/airsdk/apm/releases';
  };

  render() {
    return (
      <div className={styles.content}>
        {this.state.loading ? (
          <div>Loading ...</div>
        ) : (
          <DownloadButton downloadUrl={this.downloadURL()} label="Download APM" />
        )}
      </div>
    );
  }
}

export default APMDownload;
