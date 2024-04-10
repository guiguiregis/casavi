export interface FeatureProps {
  title: {
    en: string;
    es: string;
  };
  points: {
    en: string;
    es: string;
  }[];
  image: string;
}

export interface FeatureTitleProps {
  title1: {
      en: string;
      es: string;
  };
  title2: {
      en: string;
      es: string;
  };
  description: {
      en: string;
      es: string;
  }[];
}

export interface PricingProps {
  title: {
      en: string,
      es: string,
  },
  price: string,
  priceFrequency: {
      en: string,
      es: string,
  },
  priceDetails: {
      en: string,
      es: string,
  },
  description: {
      en: string,
      es: string,
  },
  features: {
      en: string,
      es: string,
  }[],
  cta: {
      en: string,
      es: string,
  },
  type: string,
}


export interface FaqProps {
    question: {
        en: string,
        es: string,
    },
    answer: {
        en: string,
        es: string,
    },
}

export interface NavItemProps {
  en: string;
  es: string;
}

export interface HomeProps {
  features?: FeatureProps[];
  featureTitle?: FeatureTitleProps;
  pricings?: PricingProps[];
  navItems?: NavItemProps[];
  waitListForm?: any;
  sendMailModal?: any;
  footerItems?: any;
  faqs?: FaqProps[];
  setOpen?: any;
  locale?: string;
}