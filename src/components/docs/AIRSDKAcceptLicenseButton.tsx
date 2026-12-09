import React, { Component } from 'react';
import styles from './AIRSDKAcceptLicenseButton.module.css';

class AIRSDKAcceptLicenseButton extends Component<{ handleAccept?: () => void }> {
  acceptButtonClick = () => {
    const { handleAccept } = this.props;
    handleAccept?.();
  };

  render() {
    return (
      <div className={styles.licenseCard}>
        <p className={styles.licenseText}>
          In order to download the AIR SDK you must accept the{' '}
          <a
            href="https://airsdk.harman.com/assets/pdfs/HARMAN%20AIR%20SDK%20License%20Agreement.pdf"
            target="_blank"
            rel="noreferrer noopener"
          >
            HARMAN AIR SDK License Agreement
          </a>
          .
        </p>
        <button
          type="button"
          className={`button button--primary ${styles.acceptButton}`}
          onClick={this.acceptButtonClick}
        >
          Accept License &amp; Show Downloads
        </button>
      </div>
    );
  }
}

export default AIRSDKAcceptLicenseButton;
