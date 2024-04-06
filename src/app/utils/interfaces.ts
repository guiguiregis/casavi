export interface FeatureProps {
  title: string;
  points: string[];
  image: string;
}

export interface FeatureTitleProps {
    title1: string,
    title2: string,
    description: string[],
}

export interface PricingProps {
    title: string,
    price: string,
    priceFrequency: string,
    priceDetails: string,
    description: string,
    features: string[],
    cta: string,
    type: string,
}

export interface FaqProps {
    question: string,
    answer: string,
}

export interface HomeProps {
  features?: FeatureProps[];
  featureTitle?: FeatureTitleProps;
  pricings?: PricingProps[];
  faqs?: FaqProps[];
  setOpen?: any;
}