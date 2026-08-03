export type ContentSection = Readonly<{
  heading: string;
  body: readonly string[];
}>;

export type ImageAsset = Readonly<{
  src: string;
  alt: string;
  width: number;
  height: number;
}>;

export type Ministry = Readonly<{
  id: string;
  slug: string;
  name: string;
  summary: string;
  sections: readonly ContentSection[];
  audienceLabel?: string;
  meetingInformation?: string;
  image?: ImageAsset;
  isFeatured: boolean;
}>;

export type ServiceTime = Readonly<{
  id: string;
  name: string;
  dayOfWeek: string;
  startTime: string;
  timezone: string;
  locationName: string;
  addressLines: readonly string[];
  notes: readonly string[];
  displayOrder: number;
}>;

export type NavigationItem = Readonly<{
  label: string;
  href: string;
}>;

export type VisitSection = Readonly<{
  id: string;
  heading: string;
  summary: string;
}>;
