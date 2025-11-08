import type { Schema, Struct } from '@strapi/strapi';

export interface AboutVissionMission extends Struct.ComponentSchema {
  collectionName: 'components_about_vission_missions';
  info: {
    displayName: 'VissionMission';
  };
  attributes: {
    Mission: Schema.Attribute.Component<'featured.featured', true>;
    Title: Schema.Attribute.String;
    Vission: Schema.Attribute.Text;
  };
}

export interface BookingBookingData extends Struct.ComponentSchema {
  collectionName: 'components_booking_booking_data';
  info: {
    displayName: 'bookingData';
  };
  attributes: {
    departureDate: Schema.Attribute.Date;
    Package: Schema.Attribute.String;
    specialRequest: Schema.Attribute.Text;
    totalGuest: Schema.Attribute.Integer;
  };
}

export interface BookingCustomer extends Struct.ComponentSchema {
  collectionName: 'components_booking_customers';
  info: {
    displayName: 'Customer';
  };
  attributes: {
    email: Schema.Attribute.Email;
    emergencyContact: Schema.Attribute.String;
    emergencyForm: Schema.Attribute.String;
    name: Schema.Attribute.String;
    phone: Schema.Attribute.String;
  };
}

export interface BookingPaymentData extends Struct.ComponentSchema {
  collectionName: 'components_booking_payment_data';
  info: {
    displayName: 'paymentData';
  };
  attributes: {
    amount: Schema.Attribute.BigInteger;
    PaymentMethod: Schema.Attribute.String;
    statusTransaction: Schema.Attribute.String;
    transactionId: Schema.Attribute.String;
  };
}

export interface ContactInformation extends Struct.ComponentSchema {
  collectionName: 'components_contact_information';
  info: {
    displayName: 'Information';
  };
  attributes: {
    Description: Schema.Attribute.Text;
    DetailInformation: Schema.Attribute.Component<'featured.featured', true>;
    Title: Schema.Attribute.String;
  };
}

export interface FeaturedFeatured extends Struct.ComponentSchema {
  collectionName: 'components_featured_featureds';
  info: {
    displayName: 'Featured';
  };
  attributes: {
    Description: Schema.Attribute.Text;
    Title: Schema.Attribute.String;
  };
}

export interface FooterCompanyInfo extends Struct.ComponentSchema {
  collectionName: 'components_footer_company_infos';
  info: {
    displayName: 'CompanyInfo';
  };
  attributes: {
    CompanyName: Schema.Attribute.String;
    Description: Schema.Attribute.Text;
    Logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface FooterContactInfo extends Struct.ComponentSchema {
  collectionName: 'components_footer_contact_infos';
  info: {
    displayName: 'ContactInfo';
  };
  attributes: {
    Address: Schema.Attribute.Text;
    Email: Schema.Attribute.String;
    Phone: Schema.Attribute.String;
    WorkingHours: Schema.Attribute.Text;
  };
}

export interface FooterCopyright extends Struct.ComponentSchema {
  collectionName: 'components_footer_copyrights';
  info: {
    displayName: 'Copyright';
  };
  attributes: {
    Text: Schema.Attribute.Text;
  };
}

export interface FooterQuickLinks extends Struct.ComponentSchema {
  collectionName: 'components_footer_quick_links';
  info: {
    displayName: 'QuickLinks';
  };
  attributes: {
    Href: Schema.Attribute.String;
    Label: Schema.Attribute.String;
    Order: Schema.Attribute.Integer;
  };
}

export interface FooterSocialMedia extends Struct.ComponentSchema {
  collectionName: 'components_footer_social_medias';
  info: {
    displayName: 'SocialMedia';
  };
  attributes: {
    Order: Schema.Attribute.Integer;
    Platform: Schema.Attribute.String;
    Url: Schema.Attribute.String;
  };
}

export interface HeroHero extends Struct.ComponentSchema {
  collectionName: 'components_hero_heroes';
  info: {
    displayName: 'Hero';
  };
  attributes: {
    Background: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    Description: Schema.Attribute.Text;
    Title: Schema.Attribute.String;
  };
}

export interface HomeExperience extends Struct.ComponentSchema {
  collectionName: 'components_home_experiences';
  info: {
    displayName: 'Experience';
  };
  attributes: {
    Description: Schema.Attribute.Text;
    Image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    Title: Schema.Attribute.String;
  };
}

export interface HomeExplore extends Struct.ComponentSchema {
  collectionName: 'components_home_explores';
  info: {
    displayName: 'Explore';
  };
  attributes: {
    Image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    Subtitle: Schema.Attribute.String;
    Title: Schema.Attribute.String;
  };
}

export interface HomePopular extends Struct.ComponentSchema {
  collectionName: 'components_home_populars';
  info: {
    displayName: 'Popular';
  };
  attributes: {
    Image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    Subtitle: Schema.Attribute.String;
    Title: Schema.Attribute.String;
  };
}

export interface HomeTestimonials extends Struct.ComponentSchema {
  collectionName: 'components_home_testimonials';
  info: {
    displayName: 'Testimonials';
  };
  attributes: {
    Description: Schema.Attribute.Text;
    Image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    Logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    LogoName: Schema.Attribute.String;
    LogoText: Schema.Attribute.String;
    Title: Schema.Attribute.String;
  };
}

export interface NavbarCtaButton extends Struct.ComponentSchema {
  collectionName: 'components_navbar_cta_buttons';
  info: {
    displayName: 'CTAButton';
  };
  attributes: {
    Href: Schema.Attribute.String;
    Label: Schema.Attribute.String;
  };
}

export interface NavbarNavbarItem extends Struct.ComponentSchema {
  collectionName: 'components_navbar_navbar_items';
  info: {
    displayName: 'NavbarItem';
  };
  attributes: {
    Href: Schema.Attribute.String;
    Label: Schema.Attribute.String;
    Order: Schema.Attribute.Integer;
  };
}

export interface NavbarNavbarLogo extends Struct.ComponentSchema {
  collectionName: 'components_navbar_navbar_logos';
  info: {
    displayName: 'NavbarLogo';
  };
  attributes: {
    HomeHref: Schema.Attribute.String;
    Logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface PackageActivity extends Struct.ComponentSchema {
  collectionName: 'components_package_activities';
  info: {
    displayName: 'Activity';
  };
  attributes: {
    Description: Schema.Attribute.Text;
    Duration: Schema.Attribute.String;
    Location: Schema.Attribute.String;
    Time: Schema.Attribute.Time;
    Title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PackageExclusionItem extends Struct.ComponentSchema {
  collectionName: 'components_package_exclusion_items';
  info: {
    displayName: 'Exclusion Item';
  };
  attributes: {
    Text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PackageGalleryItem extends Struct.ComponentSchema {
  collectionName: 'components_package_gallery_items';
  info: {
    displayName: 'Gallery Item';
  };
  attributes: {
    AltText: Schema.Attribute.String;
    Description: Schema.Attribute.Text;
    Image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    Order: Schema.Attribute.Integer & Schema.Attribute.Required;
    Title: Schema.Attribute.String;
  };
}

export interface PackageHeroSection extends Struct.ComponentSchema {
  collectionName: 'components_package_hero_sections';
  info: {
    displayName: 'Hero Section';
  };
  attributes: {
    HeroImages: Schema.Attribute.Media<'images', true> &
      Schema.Attribute.Required;
    Highlights: Schema.Attribute.Component<'package.highlight', true>;
  };
}

export interface PackageHighlight extends Struct.ComponentSchema {
  collectionName: 'components_package_highlights';
  info: {
    displayName: 'Highlight';
  };
  attributes: {
    Text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PackageImportantNote extends Struct.ComponentSchema {
  collectionName: 'components_package_important_notes';
  info: {
    displayName: 'Important Note';
  };
  attributes: {
    Text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PackageInclusion extends Struct.ComponentSchema {
  collectionName: 'components_package_inclusions';
  info: {
    displayName: 'Inclusion';
  };
  attributes: {
    Exclusions: Schema.Attribute.Component<'package.exclusion-item', true>;
    ImportantNotes: Schema.Attribute.Component<'package.important-note', true>;
    InclusionCategories: Schema.Attribute.Component<
      'package.inclusion-category',
      true
    >;
  };
}

export interface PackageInclusionCategory extends Struct.ComponentSchema {
  collectionName: 'components_package_inclusion_categories';
  info: {
    displayName: 'Inclusion Category';
  };
  attributes: {
    Icon: Schema.Attribute.String & Schema.Attribute.Required;
    Items: Schema.Attribute.Component<'package.inclusion-item', true>;
    Title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PackageInclusionItem extends Struct.ComponentSchema {
  collectionName: 'components_package_inclusion_items';
  info: {
    displayName: 'Inclusion Item';
  };
  attributes: {
    Text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PackageItineraryDay extends Struct.ComponentSchema {
  collectionName: 'components_package_itinerary_days';
  info: {
    displayName: 'Itinerary Day';
  };
  attributes: {
    Activities: Schema.Attribute.Component<'package.activity', true>;
    Date: Schema.Attribute.String;
    Day: Schema.Attribute.Integer & Schema.Attribute.Required;
    Title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface PackageReview extends Struct.ComponentSchema {
  collectionName: 'components_package_reviews';
  info: {
    displayName: 'Review';
  };
  attributes: {
    Avatar: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    Content: Schema.Attribute.Text & Schema.Attribute.Required;
    Date: Schema.Attribute.Date & Schema.Attribute.Required;
    Helpful: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    Location: Schema.Attribute.String;
    Name: Schema.Attribute.String;
    Rating: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 5;
          min: 1;
        },
        number
      >;
    Title: Schema.Attribute.String;
    Verified: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface PackageReviewUser extends Struct.ComponentSchema {
  collectionName: 'components_package_review_users';
  info: {
    displayName: 'Review User';
  };
  attributes: {
    Avatar: Schema.Attribute.Media<'images'>;
    Location: Schema.Attribute.String;
    Name: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SeoSeoMetadata extends Struct.ComponentSchema {
  collectionName: 'components_seo_seo_metadata';
  info: {
    displayName: 'seo-metadata';
  };
  attributes: {
    canonicalUrl: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    keyword: Schema.Attribute.JSON;
    noFollow: Schema.Attribute.Boolean;
    noIndex: Schema.Attribute.Boolean;
    ogDescription: Schema.Attribute.Text;
    ogImage: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    ogTitle: Schema.Attribute.String;
    ogType: Schema.Attribute.Enumeration<['website', 'article', 'product']>;
    title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'about.vission-mission': AboutVissionMission;
      'booking.booking-data': BookingBookingData;
      'booking.customer': BookingCustomer;
      'booking.payment-data': BookingPaymentData;
      'contact.information': ContactInformation;
      'featured.featured': FeaturedFeatured;
      'footer.company-info': FooterCompanyInfo;
      'footer.contact-info': FooterContactInfo;
      'footer.copyright': FooterCopyright;
      'footer.quick-links': FooterQuickLinks;
      'footer.social-media': FooterSocialMedia;
      'hero.hero': HeroHero;
      'home.experience': HomeExperience;
      'home.explore': HomeExplore;
      'home.popular': HomePopular;
      'home.testimonials': HomeTestimonials;
      'navbar.cta-button': NavbarCtaButton;
      'navbar.navbar-item': NavbarNavbarItem;
      'navbar.navbar-logo': NavbarNavbarLogo;
      'package.activity': PackageActivity;
      'package.exclusion-item': PackageExclusionItem;
      'package.gallery-item': PackageGalleryItem;
      'package.hero-section': PackageHeroSection;
      'package.highlight': PackageHighlight;
      'package.important-note': PackageImportantNote;
      'package.inclusion': PackageInclusion;
      'package.inclusion-category': PackageInclusionCategory;
      'package.inclusion-item': PackageInclusionItem;
      'package.itinerary-day': PackageItineraryDay;
      'package.review': PackageReview;
      'package.review-user': PackageReviewUser;
      'seo.seo-metadata': SeoSeoMetadata;
    }
  }
}
