import ReactDOM from 'react-dom';

import PremiumUpgradeModal from '@/components/PremiumUpgradeModal';

class PremiumModalManager {
  private static instance: PremiumModalManager;
  private modalContainer: HTMLDivElement | null = null;

  static getInstance(): PremiumModalManager {
    if (!PremiumModalManager.instance) {
      PremiumModalManager.instance = new PremiumModalManager();
    }
    return PremiumModalManager.instance;
  }

  showPremiumModal(): void {
    if (this.modalContainer) {
      // Modal is already open
      return;
    }

    // Create container
    this.modalContainer = document.createElement('div');
    document.body.appendChild(this.modalContainer);

    const handleClose = () => {
      this.hidePremiumModal();
    };

    // Render modal
    ReactDOM.render(
      <PremiumUpgradeModal visible={true} onClose={handleClose} />,
      this.modalContainer,
    );
  }

  hidePremiumModal(): void {
    if (this.modalContainer) {
      ReactDOM.unmountComponentAtNode(this.modalContainer);
      document.body.removeChild(this.modalContainer);
      this.modalContainer = null;
    }
  }
}

export default PremiumModalManager;
