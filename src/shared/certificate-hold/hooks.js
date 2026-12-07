import { useIntl } from '@edx/frontend-platform/i18n';

import { useModel } from '../../generic/model-store';
import messages from './messages';

/**
 * The text of the locked certificate of a learner on the free trial of the edX subscription, or null.
 *
 * The edx-subscription plugin holds the certificate of a learner on the free trial, in a course that the
 * subscription unlocked (LP-1525). It tells the course home metadata API about the hold in a top-level
 * certificate_hold field (LP-1527), next to extra_offer but not in it, as a learner whom the subscription upgraded
 * to verified has no offer:
 *
 *     { held: true, unlocks_on: <the end of the free trial, or null>, upgrade_subscription_url: <a link, or absent> }
 *
 * The field is only there when the certificate is held. unlocks_on is null when the end of the free trial is not
 * known, or when the certificate is held for another reason (the learner has not paid, or their subscription status
 * could not be read), so the message without a date does not say when the paid subscription starts.
 * upgrade_subscription_url is only there for a learner who cancelled the free trial before paying: it opens the
 * learner dashboard, where they manage their subscription (LP-1624).
 *
 * The certificate shows as locked when it is held and the learner passed, in place of the certificate status. A
 * certificate that was already issued is never hidden.
 *
 * Returns { header, body, upgradeSubscriptionUrl }, or null when the certificate is not locked. upgradeSubscriptionUrl
 * is null without the link.
 */
/**
 * The link of the Upgrade your subscription button, or null: only a learner who cancelled the free trial before paying
 * has one, in a course that the subscription upgraded (certificate_hold.upgrade_subscription_url, LP-1624). It does not
 * depend on the grade, so the pages that do not know it (the Dates tab) can use it too.
 */
export function useUpgradeSubscriptionUrl(courseId) {
  const { certificateHold } = useModel('courseHomeMeta', courseId);
  return (certificateHold?.held && certificateHold.upgradeSubscriptionUrl) || null;
}

export function useLockedCertificate(courseId, certStatus, userHasPassingGrade) {
  const intl = useIntl();
  const { certificateHold, userTimezone } = useModel('courseHomeMeta', courseId);
  const { held, unlocksOn } = certificateHold || {};
  const upgradeSubscriptionUrl = useUpgradeSubscriptionUrl(courseId);

  if (!held || !userHasPassingGrade || certStatus === 'downloadable') {
    return null;
  }

  const header = intl.formatMessage(messages.lockedCertificateHeader);

  if (!unlocksOn) {
    return { header, body: intl.formatMessage(messages.lockedCertificateBody), upgradeSubscriptionUrl };
  }

  const unlockDate = intl.formatDate(unlocksOn, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    ...(userTimezone ? { timeZone: userTimezone } : {}),
  });
  return {
    header,
    body: intl.formatMessage(messages.lockedCertificateBodyWithDate, { unlockDate }),
    upgradeSubscriptionUrl,
  };
}

export default useLockedCertificate;
