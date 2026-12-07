import { defineMessages } from '@edx/frontend-platform/i18n';

const messages = defineMessages({
  lockedCertificateHeader: {
    id: 'certificateHold.lockedCertificate.header',
    defaultMessage: 'Certificate is pending',
    description: 'Header shown to a learner who passed the course during the free trial of their subscription, whose certificate is held until the paid subscription starts',
  },
  lockedCertificateBodyWithDate: {
    id: 'certificateHold.lockedCertificate.body.withDate',
    defaultMessage: 'Your certificate will be issued automatically on {unlockDate} when your paid edX Plus subscription starts.',
    description: 'Shown to a learner who passed the course during the free trial of their subscription. {unlockDate} is the date the free trial ends, for example "December 1, 2026"',
  },
  lockedCertificateBody: {
    id: 'certificateHold.lockedCertificate.body',
    defaultMessage: 'Your certificate will be issued automatically once your paid edX Plus subscription is active.',
    description: 'Shown to a learner whose certificate is held without a known date: the date the free trial ends is not known, the learner cancelled during the free trial, or their subscription status could not be read',
  },
  upgradeSubscriptionButton: {
    id: 'certificateHold.upgradeSubscriptionButton',
    defaultMessage: 'Upgrade your subscription',
    description: 'Button for a learner who cancelled the free trial of the edX Plus subscription before paying. It opens the learner dashboard, where they manage their subscription',
  },
  cancelledTrialBody: {
    id: 'certificateHold.cancelledTrial.body',
    defaultMessage: 'You cancelled your edX Plus free trial. Upgrade your subscription to keep access to graded assignments and earn your verified certificate.',
    description: 'Banner on the course pages of a learner who cancelled the free trial of the edX Plus subscription before paying, in a course that the subscription upgraded',
  },
});

export default messages;
