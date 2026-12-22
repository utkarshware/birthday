interface BirthdayProgress {
  foundSecrets: string[];
  redeemedCoupons: string[];
  wishText: string;
  wishSubmitted: boolean;
}

export const EMPTY_PROGRESS: BirthdayProgress = {
  foundSecrets: [],
  redeemedCoupons: [],
  wishText: '',
  wishSubmitted: false,
};
