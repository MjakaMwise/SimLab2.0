export interface Service {
  id: string;
  title: string;
  icon: string;
  shortDescription: string;
  startingPrice: string;
  targetAudience: string[];
  overview: {
    description: string[];
    whoThisIsFor: string[];
    keyBenefits: string[];
    images: string[];
  };
  whatsIncluded: {
    features: Array<{ icon: string; title: string; description: string }>;
    accessDetails: string[];
    equipment?: string[];
    support: string[];
  };
  pricing: {
    tiers?: Array<{
      name: string;
      price: string;
      features: string[];
      recommended?: boolean;
    }>;
    singlePrice?: {
      amount: string;
      breakdown: string[];
    };
    paymentOptions: string[];
    policyLink?: string;
  };
  howToEnroll: {
    steps: Array<{ title: string; description: string }>;
    faqs: Array<{ question: string; answer: string }>;
  };
}

export interface TimelineStage {
  title: string;
  icon: string;
  description: string;
}
