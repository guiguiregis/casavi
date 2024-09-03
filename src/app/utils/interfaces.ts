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
  listing_status: string;
  moving_date: string|null;
};

export interface LocaleString {
  [key: string]: string;
}

export interface FilterOption {
  label: LocaleString;
}

export interface Filter {
  filterTitle: LocaleString;
  propertySellingStatus: {
    title: LocaleString;
    options: FilterOption[];
  };
  rentalOptions: {
    title: LocaleString;
    options: FilterOption[];
  };
  propertyType: {
    title: LocaleString;
    options: FilterOption[];
  };
  status: {
    title: LocaleString;
    options: FilterOption[];
    tips : FilterOption[];
  };
  priceTitle: LocaleString;
  sizeTitle: LocaleString;
  bathroomTitle: LocaleString;
  bedroomTitle: LocaleString;
  amenities: {
    amenitiesTitle: LocaleString;
    options: FilterOption[];
  };
  movingDateTitle: LocaleString;
  custom_text: LocaleString;
  add_button_text: LocaleString;
  daysLeft: {
    dayLeftSingular: LocaleString;
    dayLeftPlural: LocaleString;
  };
  listedTitle: LocaleString;
}

interface PropertyErrorMessage {
  title: LocaleString;
  text: LocaleString;
}

interface ProfileDropdown {
  setting: LocaleString;
  profile: LocaleString;
  listing: LocaleString;
  logout: LocaleString;
}

interface NotificationText {
  notification_text: LocaleString;
}

interface TimeText {
  day_text: LocaleString;
  hour_text: LocaleString;
  minute_text: LocaleString;
  second_text: LocaleString;
}

interface Notifications {
  time_text: TimeText;
  view_all: LocaleString;
  notifications: NotificationText[];
}

interface NavBar {
  home: LocaleString;
  messages: LocaleString;
  favorites: LocaleString;
  teams: LocaleString;
  connection: LocaleString;
}

export interface Location {
  title: LocaleString;
  address: LocaleString;
  address_placeholder: LocaleString;
  city: LocaleString;
  city_placeholder: LocaleString;
  state: LocaleString;
  state_placeholder: LocaleString;
  zip: LocaleString;
  zip_placeholder: LocaleString;
  country: LocaleString;
}

interface AddPhoto {
  title: LocaleString;
  subtitle: LocaleString;
  error_message: LocaleString;
}

export interface AddPropertyModal {
  back_button_text: LocaleString;
  token_text: LocaleString;
  title: LocaleString;
  propertyName: LocaleString;
  location: Location;
  description: LocaleString;
  description_placeholder: LocaleString;
  add_photo: AddPhoto;
  contact_title: LocaleString;
  clear_button_text: LocaleString;
  preview_button_text: LocaleString;
  draft_text: LocaleString;
  submit_button_text: LocaleString;
}

export interface LoginModal {
  title: LocaleString;
  email: LocaleString;
  email_placeholder: LocaleString;
  password: LocaleString;
  password_placeholder: LocaleString;
  forgot_password: LocaleString;
  new_password_placeholder: LocaleString;
  reset_password_button: LocaleString;
  login_button_text: LocaleString;
  need_account_text: LocaleString;
  signup_button_text: LocaleString;
}

export interface SubscriptionPlan {
  title: LocaleString;
  plans: {
    plan: LocaleString;
    price: LocaleString;
    price_frequency: LocaleString;
    price_details: LocaleString;
    description: LocaleString;
    features: LocaleString[];
    cta: LocaleString;
    type: string;
    stripe: string;
  }[];
}

export interface SignupModal {
  title: LocaleString;
  user_type_selector: {
    title: LocaleString;
    user_type: LocaleString[];
  };
  first_name: LocaleString;
  first_name_placeholder: LocaleString;
  last_name: LocaleString;
  last_name_placeholder: LocaleString;
  company_name: LocaleString;
  email: LocaleString;
  email_placeholder: LocaleString;
  password: LocaleString;
  password_placeholder: LocaleString;
  confirm_password: LocaleString;
  confirm_password_placeholder: LocaleString;
  signup_button_text: LocaleString;
  have_account_text: LocaleString;
  login_button_text: LocaleString;
  subscription_plan: SubscriptionPlan;
}

export interface LayoutPageProps {
  app_name: string;
  search_placeholder: LocaleString;
  login_button: LocaleString;
  signup_button: LocaleString;
  listings_title: LocaleString;
  favorites_title: LocaleString;
  filters: Filter;
  apply_filters_button: LocaleString;
  clear_filters_button: LocaleString;
  show_map_button: LocaleString;
  hide_map_button: LocaleString;
  property_error_message: PropertyErrorMessage;
  profile_dropdown: ProfileDropdown;
  notifications: Notifications;
  nav_bar: NavBar;
  add_property_button: LocaleString;
  addPropertyModal: AddPropertyModal;
  loginModal: LoginModal;
  signupModal: SignupModal;
  filter_all_text: LocaleString;
  filter_listed_title: LocaleString;
  filter_delisted_title: LocaleString;
  filter_draft_title: LocaleString;
  filter_undraft_title: LocaleString;
}

export interface PropertyLayoutPageProps {
  app_name: string;
  back_button_text: LocaleString;
  favorite_button_text: LocaleString;
  share_button_text: LocaleString;
  property_options: {
    label: LocaleString;
  }[];
  view_button_text: LocaleString;
  keypoint_title: LocaleString;
  description_title: LocaleString;
  amenities_title: LocaleString;
  timeline_title: LocaleString;
  listing_date_title: LocaleString;
  moving_date_title: LocaleString;
  location_title: LocaleString;
  contact_title: LocaleString;
  book_button_text: LocaleString;
  send_button_text: LocaleString;
  info_title: LocaleString;
}

export interface ProfileLayoutPageProps {
  app_name: string;
  profile_title: LocaleString;
  change_picture_button_text: LocaleString;
  first_name_title: LocaleString;
  last_name_title: LocaleString;
  phone_number_title: LocaleString;
  adress_title: LocaleString;
  city_title: LocaleString;
  state_title: LocaleString;
  zip_title: LocaleString;
  socials: {
    title: LocaleString;
    facebook_title: LocaleString;
    twitter_title: LocaleString;
    instagram_title: LocaleString;
    linkedin_title: LocaleString;
  };
  update_button_text: LocaleString;
  password_title: LocaleString;
  email_title: LocaleString;
  new_password_title: LocaleString;
  confirm_password_title: LocaleString;
  password_button_text: LocaleString;
}
