import PropTypes from 'prop-types';
import { useIntl } from '@edx/frontend-platform/i18n';
import { Alert } from '@openedx/paragon';

import { useUpgradeSubscriptionUrl } from './hooks';
import messages from './messages';
import UpgradeSubscriptionButton from './UpgradeSubscriptionButton';

/**
 * The banner of a learner who cancelled the free trial before paying, in a course that the subscription upgraded
 * (LP-1624): passed or not, their certificate is only issued once they pay. Nothing for anyone else.
 */
const UpgradeSubscriptionAlert = ({ courseId, location, className }) => {
  const intl = useIntl();
  const upgradeSubscriptionUrl = useUpgradeSubscriptionUrl(courseId);

  if (!upgradeSubscriptionUrl) {
    return null;
  }

  return (
    <Alert
      variant="info"
      className={className}
      data-testid="upgrade-subscription-alert"
      actions={[
        <UpgradeSubscriptionButton
          key="upgrade-subscription"
          courseId={courseId}
          url={upgradeSubscriptionUrl}
          location={location}
        />,
      ]}
    >
      {intl.formatMessage(messages.cancelledTrialBody)}
    </Alert>
  );
};

UpgradeSubscriptionAlert.propTypes = {
  courseId: PropTypes.string.isRequired,
  location: PropTypes.string.isRequired,
  className: PropTypes.string,
};

UpgradeSubscriptionAlert.defaultProps = {
  className: undefined,
};

export default UpgradeSubscriptionAlert;
