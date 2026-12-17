export type WaitlistRecord = {
  type: "signup" | "survey";
  email: string;
  refCode: string;
  form: string;
  idea: string;
  wouldPay: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmContent: string;
  utmTerm: string;
  referredBy: string;
  referrer: string;
  landing: string;
  country: string;
  createdAt: string;
};
