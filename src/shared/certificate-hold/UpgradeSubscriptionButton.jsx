import PropTypes from 'prop-types';
import { sendTrackEvent } from '@edx/frontend-platform/analytics';
import { getAuthenticatedUser } from '@edx/frontend-platform/auth';
import { useIntl } from '@edx/frontend-platform/i18n';
import { Button } from '@openedx/paragon';

import { useModel } from '../../generic/model-store';
import messages from './messages';

/**
 * Upgrade your subscription, for a learner who cancelled the free trial before paying (LP-1624). It opens the learner
 * dashboard, where they manage their subscription. location names the page in the click event, as in
 * edx.ui.lms.course_outline.upgrade_subscription.clicked.
 *
 * It is the brand (orange) button on every page (LP-1656), as the other Upgrade buttons are. The pages that show it
 * through their own button (the Progress tab and the course exit page) use the same variant.
 */
const UpgradeSubscriptionButton = ({
  courseId, url, location, ...buttonProps
}) => {
  const intl = useIntl();
  const { org } = useModel('courseHomeMeta', courseId);

  return (
    <Button
      variant="brand"
      href={url}
      onClick={() => sendTrackEvent(`edx.ui.lms.${location}.upgrade_subscription.clicked`, {
        org_key: org,
        courserun_key: courseId,
        is_staff: getAuthenticatedUser().administrator,
      })}
      {...buttonProps}
    >
      {intl.formatMessage(messages.upgradeSubscriptionButton)}
    </Button>
  );
};

UpgradeSubscriptionButton.propTypes = {
  courseId: PropTypes.string.isRequired,
  url: PropTypes.string.isRequired,
  location: PropTypes.string.isRequired,
};

export default UpgradeSubscriptionButton;
