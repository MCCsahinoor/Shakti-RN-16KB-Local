export type DealerFeedbackEligibilityProps = {
  feedback_allowed?: string;
  [key: string]: any;
};

export class DealerFeedbackEligibility {
  private readonly allowed: string;
  private readonly raw: DealerFeedbackEligibilityProps;

  constructor(props: DealerFeedbackEligibilityProps) {
    this.allowed = props?.feedback_allowed || 'N';
    this.raw = props || {};
  }

  get IsAllowed(): boolean {
    return this.allowed === 'Y';
  }

  get Raw(): DealerFeedbackEligibilityProps {
    return this.raw;
  }
}
