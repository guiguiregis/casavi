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
  features?: Feature[];
  featureTitle?: FeatureTitle;
  pricings?: {
    pricingItems: Pricing[];
    contact: LocaleStringField;
    ctaContact: LocaleStringField;
  };
  navItems?: MenuItem[];
  waitListForm?: any;
  sendMailModal?: any;
  footerItems?: FooterItem;
  faqs?: FaqProps[];
  setOpen?: any;
  open?: any;
  handleClose?: any;
  locale?: string;
  joinPageProps?: JoinPageProps;
}

// export interface joinPageProps {
//   _id: string;
//   title: {
//     en: string;
//     es: string;
//   };
//   description: {
//     en: string;
//     es: string;
//   };
//   supp
//   features: FeatureProps[];
//   featureTitle: FeatureTitleProps;
//   pricing: PricingProps[];
//   faqs: FaqProps[];
//   navItems: NavItemProps[];
//   waitlistForm: any;
//   sendMailModal: any;
//   footerItems: any;
// }

export interface LocaleStringField {
  en: string;
  es: string;
}

export interface LocaleImageField {
  en: any;
  es: any;
}

export interface MenuItem {
  name: LocaleStringField;
  link: string;
}

export interface CarouselItem {
  title: LocaleStringField;
  subtitle: LocaleStringField;
  image: LocaleImageField;
}

export interface FeatureTitle {
  title1: LocaleStringField;
  title2: LocaleStringField;
  descriptionLines: LocaleStringField[];
}

export interface FAQ {
  question: LocaleStringField;
  answer: LocaleStringField;
}

export interface Pricing {
  title: LocaleStringField;
  price: string;
  priceFrequency: LocaleStringField;
  priceDetails: LocaleStringField;
  description: LocaleStringField;
  features: LocaleStringField[];
  cta: LocaleStringField;
  link: string;
  type: string;
}

export interface Feature {
  title: LocaleStringField;
  points: LocaleStringField[];
  image: string;
}

export interface EmailField {
  title: LocaleStringField;
  name: LocaleStringField;
  email: LocaleStringField;
  message: LocaleStringField;
  placeHolder: LocaleStringField;
  send: LocaleStringField;
}

export interface WaitListFormField {
  title: LocaleStringField;
  firstName: LocaleStringField;
  lastName: LocaleStringField;
  email: LocaleStringField;
  company: LocaleStringField;
  cta: LocaleStringField;
}

export interface FooterItem {
  items: LocaleStringField[];
}

export interface Socials{
  items: {
    link: string;
    icon: any;
    name: string;
  }[];
}

export interface JoinPageProps {
  _id: string;
  title: LocaleStringField;
  description: LocaleStringField;
  SupportingCompany: {
    supportingCompanyTitle: LocaleStringField;
    companyImages: any[];
  };
  menu_items: MenuItem[];
  joinButton: LocaleStringField;
  right_carousel: CarouselItem[];
  featureTitles: FeatureTitle[];
  faqs: FAQ[];
  pricings: {
    pricingItems: Pricing[];
    contact: LocaleStringField;
    ctaContact: LocaleStringField;
  };
  features: Feature[];
  sendEmail: EmailField;
  waitListForm: WaitListFormField;
  footer: FooterItem;
  socialMedia: Socials;
}

export interface UserProfile {
  user_id: any;
  first_name: string;
  last_name: string;
  email: string;
  role: string;
  company: string;
  socials?: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
    twitter?: string;
  }
  contact_information: {
    phone_number: string;
    address: string;
    city: string;
    state: string;
    zip_code: string;
  };
  created_at: any;
  updated_at: any;
  avatar: string;
  favorite_properties: string[];
  subscription?: {
    plan: string;
    status: string;
    start_date: any;
    end_date: any;
  };
  is_admin?: boolean;
  properties?: string[];
}

export interface NotificationTag{
  id: string;
  created_at: any;
  user_id: string;
  message: {};
  is_read: boolean;

}

export interface Company {
  id: string;
  name: string;
  created_at: any;
  updated_at: any;
  team: string[];
  owner_id: string;
  tokens: number;
  contact_information: {
    phone_number: string;
    address: string;
    city: string;
    state: string;
    zip_code: string;
  };
  sold: string[];

}

export interface AuthContextType {
  userProfile: any | null;
  profile: UserProfile | null;
  updateUser: (userData: any) => void;
  loadingProfile: boolean;
  setLoadingProfile: (loading: boolean) => void;
}

export interface Property {
  title: string;
  id: string;
  created_at: string;
  updated_at: string|null;
  owner_id: string;
  geolocation: {lat: number, lng: number};
  description: string|null;
  price: number[];
  type: string[];
  images: {link:string,featured:boolean}[];
  draft: boolean;
  status: string|null;
  rental_option: string|null;
  state: string|null;
  address:{
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  bedrooms: number;
  bathrooms: number;
  size: number;
  amenities: string[];
  parking: boolean;
  sold: boolean;
  date_sold: string|null;
};