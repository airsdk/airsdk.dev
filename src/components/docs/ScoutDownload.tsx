import React, { Component } from 'react';
import styles from './AIRSDKDownload.module.css';
import { Octokit } from 'octokit';
import DownloadButton from './DownloadButton';

class ScoutDownload extends Component<{ platform?: string }> {
  state = {
    loading: true,
    downloadUrl: '',
  };

  componentDidMount() {
    const octokit = new Octokit({});
    octokit.rest.repos
      .getLatestRelease({
        owner: 'airsdk',
        repo: 'Adobe-Scout',
      })
      .then((data) => {
        if (data.status !== 200) return;
        const {
          data: { assets },
        } = data;
        const assetExt = this.getExtForPlatform();
        const [platformAsset] = assets.filter((asset) => asset.name.endsWith(assetExt));
        this.setState({
          loading: false,
          downloadUrl:
            platformAsset?.browser_download_url ??
            'https://github.com/airsdk/Adobe-Scout/releases/latest',
        });
      })
      .catch(() => {
        this.setState({
          loading: false,
          downloadUrl: 'https://github.com/airsdk/Adobe-Scout/releases/latest',
        });
      });
  }

  getExtForPlatform = () => {
    switch (this.props.platform) {
      case 'macos':
        return 'dmg';
      case 'windows':
        return 'msi';
    }
    return '___';
  };

  render() {
    return (
      <div className={styles.content}>
        {this.state.loading ? (
          <div>Loading ...</div>
        ) : (
          <DownloadButton downloadUrl={this.state.downloadUrl} label="Download Scout" />
        )}
      </div>
    );
  }
}

export default ScoutDownload;
