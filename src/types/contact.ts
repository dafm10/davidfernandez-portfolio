import type { Locale } from "@data/navigation";

// LOCALIZED CONTENT

export type Localized<T> = Record<Locale, T>;

// CONTACT METHODS

export type ContactMethodId = "email" | "linkedin" | "github" | "location" | "timezone";

export type ContactMethodType = "email" | "external" | "information";

export interface ContactMethodContent {
  label: string;
  value: string;
  description: string;
  action?: string;
}

export interface ContactMethod {
  id: ContactMethodId;

  type: ContactMethodType;

  icon: string;
  color?: string;

  href?: string;

  content: Localized<ContactMethodContent>;

  featured: boolean;
  published: boolean;

  order: number;
}

// PROFESSIONAL AVAILABILITY

export type ContactAvailabilityStatus = "available" | "limited" | "unavailable";

export type WorkMode = "remote" | "hybrid" | "onsite";

export type EmploymentType = "full-time" | "part-time" | "contract" | "freelance";

export interface ContactAvailability {
  status: ContactAvailabilityStatus;

  preferredWorkModes: WorkMode[];

  employmentTypes: EmploymentType[];

  openToRelocation: boolean;

  timezone: string;
  utcOffset: string;
}

// CONTACT FORM

export type ContactSubject =
  | "job-opportunity"
  | "freelance-project"
  | "professional-collaboration"
  | "technology-consulting"
  | "other";

export interface ContactFormValues {
  name: string;
  email: string;
  company: string;
  subject: ContactSubject | "";
  message: string;
}

export type ContactFormField = keyof ContactFormValues;

export type ContactFormErrors = Partial<Record<ContactFormField, string>>;

export type ContactFormStatus = "idle" | "validating" | "submitting" | "success" | "error";

export interface ContactFormResponse {
  success: boolean;
  message: string;
  errors?: ContactFormErrors;
}

// FORM FIELD CONTENT

export interface ContactFieldContent {
  label: string;
  placeholder: string;
  help?: string;
}

// PAGE CONTENT

export interface ContactPageContent {
  page: {
    title: string;
    description: string;

    heading: {
      eyebrow: string;
      title: string;
      description: string;
    };
  };

  home: {
    eyebrow: string;
    title: string;
    description: string;
    viewAll: string;
  };

  information: {
    eyebrow: string;
    title: string;
    description: string;

    groups: {
      communication: string;
      professional: string;
    };

    empty: string;
  };

  availability: {
    title: string;
    description: string;

    statuses: Record<ContactAvailabilityStatus, string>;

    labels: {
      workMode: string;
      employmentType: string;
      timezone: string;
      relocation: string;
    };

    workModes: Record<WorkMode, string>;

    employmentTypes: Record<EmploymentType, string>;

    relocation: {
      available: string;
      unavailable: string;
    };
  };

  form: {
    eyebrow: string;
    title: string;
    description: string;

    fields: Record<ContactFormField, ContactFieldContent>;

    subjects: Record<ContactSubject, string>;

    actions: {
      submit: string;
      submitting: string;
      reset: string;
    };

    validation: {
      required: string;
      invalidEmail: string;
      invalidSubject: string;
      nameTooShort: string;
      messageTooShort: string;
      messageTooLong: string;
    };

    messages: {
      success: string;
      error: string;
      networkError: string;
      unavailable: string;
    };

    privacy: string;
    requiredFields: string;

    security: ContactSecurityContent;
    apiErrors: ContactApiErrorContent;
  };

  actions: {
    sendEmail: string;
    copyEmail: string;
    emailCopied: string;
    connect: string;
    viewProfile: string;
    viewResume: string;
    getInTouch: string;
  };
}

export type TurnstileStatus = "idle" | "loading" | "ready" | "verified" | "expired" | "error";

export interface ContactFormPayload extends ContactFormValues {
  locale: Locale;
  website: string;
  turnstileToken: string;
}

export interface ContactSecurityContent {
  title: string;
  description: string;
  loading: string;
  verified: string;
  expired: string;
  error: string;
  required: string;
  retry: string;
  unavailable: string;
}

export interface ContactApiErrorContent {
  badRequest: string;
  forbidden: string;
  validation: string;
  rateLimit: string;
  serverError: string;
  timeout: string;
}
