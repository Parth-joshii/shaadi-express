import lakeMemory from "@/assets/lake-memory.jpg.asset.json";
import chaiMemory from "@/assets/chai-memory.jpg.asset.json";

/**
 * Every name, date, venue, photo and line about the couple lives here.
 * Edit this file only; the pages read everything from it.
 * All details below are PLACEHOLDERS.
 */

export type Person = {
  name: string;
  nameHindi: string;
  intro: string;
  /** Leave as null to show the paper-cut portrait, or give an image URL. */
  photo: string | null;
};

export type Family = {
  side: string;
  sideHindi: string;
  name: string;
  nameHindi: string;
  parents: string;
  blessings: string;
  hometown: string;
};

export type Station = {
  id: string;
  name: string;
  nameHindi: string;
  /** Short label in the route map at the top. */
  label: string;
};

export const wedding = {
  title: "The Shaadi Express",
  titleHindi: "शादी एक्सप्रेस",

  /** ISO date and time with the +05:30 offset for India. */
  startsAt: "2027-11-26T19:00:00+05:30",

  venue: {
    name: "Jheel Bagh Palace",
    city: "Udaipur",
    address: "Lakeside Road, Udaipur, Rajasthan",
    mapQuery: "Udaipur Rajasthan",
  },

  bride: {
    name: "Kavya",
    nameHindi: "काव्या",
    intro: "Architect, terrible at packing light, always first in line for chai.",
    photo: null,
  } satisfies Person as Person,

  groom: {
    name: "Rohan",
    nameHindi: "रोहन",
    intro: "Doctor, window-seat loyalist, sings at every wedding but his own.",
    photo: null,
  } satisfies Person as Person,

  families: [
    {
      side: "Bride's side",
      sideHindi: "वधू पक्ष",
      name: "The Deshmukhs",
      nameHindi: "देशमुख परिवार",
      parents: "Sunita & Prakash Deshmukh",
      blessings: "With the blessings of Kamala & Vasant Deshmukh",
      hometown: "Pune",
    },
    {
      side: "Groom's side",
      sideHindi: "वर पक्ष",
      name: "The Bhatnagars",
      nameHindi: "भटनागर परिवार",
      parents: "Alka & Suresh Bhatnagar",
      blessings: "With the blessings of Pushpa & Harish Bhatnagar",
      hometown: "Jaipur",
    },
  ] satisfies Family[],

  ticket: {
    from: "Your doorstep",
    trainNumber: "26117",
    coach: "S1",
    seat: "Window",
    invitation: "Together with our families, we invite you to travel with us to our wedding.",
  },

  memories: [
    {
      photo: lakeMemory.url,
      title: "A little lake-side magic",
      caption: "One sunset, a thousand conversations.",
      alt: "Fictional couple laughing on a boat at sunset",
    },
    {
      photo: chaiMemory.url,
      title: "Chai, chats & window seats",
      caption: "Our favourite kind of journey is together.",
      alt: "Fictional couple sharing chai beside a night train",
    },
  ],
  functions: [
    {
      id: "haldi",
      name: "Haldi",
      nameHindi: "हल्दी",
      startsAt: "2027-11-25T10:00:00+05:30",
      venue: "Marigold Courtyard",
      note: "A little sunshine, a lot of laughter",
      mapQuery: "Udaipur Rajasthan",
    },
    {
      id: "mehendi",
      name: "Mehendi",
      nameHindi: "मेहंदी",
      startsAt: "2027-11-25T15:00:00+05:30",
      venue: "Garden Pavilion",
      note: "Henna, chai & happy hearts",
      mapQuery: "Udaipur Rajasthan",
    },
    {
      id: "sangeet",
      name: "Sangeet",
      nameHindi: "संगीत",
      startsAt: "2027-11-25T19:00:00+05:30",
      venue: "Palace Ballroom",
      note: "The dance floor is calling",
      mapQuery: "Udaipur Rajasthan",
    },
    {
      id: "wedding",
      name: "Wedding",
      nameHindi: "विवाह",
      startsAt: "2027-11-26T19:00:00+05:30",
      venue: "Jheel Bagh Palace",
      note: "The beginning of our forever",
      mapQuery: "Udaipur Rajasthan",
    },
  ],
  arrival: {
    title: "Next stop: forever",
    invitation:
      "The train has reached its destination. Our story is only just beginning — and it wouldn't be the same without you.",
  },
  rsvp: {
    title: "Save your seat",
    introduction: "Tell us who's coming along. We can't wait to celebrate with you.",
    privacy:
      "Your reply and phone number are shared only with the couple to plan the celebrations.",
  },

  /** One stop per section, in scrolling order. */
  stations: [
    { id: "boarding", name: "Shagun Junction", nameHindi: "शगुन जंक्शन", label: "Board" },
    { id: "couple", name: "Milan", nameHindi: "मिलन", label: "Couple" },
    { id: "families", name: "Parivar", nameHindi: "परिवार", label: "Families" },
    { id: "memories", name: "Yaadein", nameHindi: "यादें", label: "Memories" },
    { id: "functions", name: "Utsav", nameHindi: "उत्सव", label: "Functions" },
    { id: "arrival", name: "Manzil", nameHindi: "मंज़िल", label: "Arrival" },
    { id: "rsvp", name: "Swagat", nameHindi: "स्वागत", label: "RSVP" },
  ] satisfies Station[],
};

const inIndia = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", ...options }).format(
    new Date(wedding.startsAt),
  );

export const weddingDate = inIndia({ day: "numeric", month: "long", year: "numeric" });
export const weddingDay = inIndia({ weekday: "long" });
export const weddingTime = inIndia({ hour: "2-digit", minute: "2-digit", hour12: false });

export const formatFunctionDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
  }).format(new Date(iso));
export const formatFunctionTime = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(iso));
export const mapLink = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
