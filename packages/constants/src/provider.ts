const sourceLogoBase = "/images/source/";
const sourceLogoLargeBase = "/images/source_large/";

export enum ProviderId {
  NONE = 0,
  NETFLIX = 1,
  PRIME_VIDEO = 2,
  APPLE_TV = 3,
  PLEX = 4,
  DVD = 5,
  DISNEY_PLUS = 6,
  TUBI_TV = 7,
  PARAMOUNT_PLUS = 8,
  YOU_TUBE = 9,
}

// Priority
// 0-99: Flat-rate streaming services
// 100-199: Torrent-streaming (Plex)
// 200-299: Web-based (YouTube)
// 700-799: Physical Media (DVD)
// 800-899: Ad-supported (Tubi)
// 1000: No source

export const PROVIDERS = {
  [ProviderId.NONE]: {
    source: ProviderId.NONE,
    subscribed: true,
    api: false,
    searchUrl: null,
    logo: {
      small: `${sourceLogoBase}none.png`,
      large: `${sourceLogoBase}none.png`,
    },
    priority: 1000,
  },
  [ProviderId.NETFLIX]: {
    source: ProviderId.NETFLIX,
    subscribed: true,
    api: true,
    searchUrl: "http://netflix.com/search?q=%s", // FIXME: Doesn't like commas in the search...possibly other special chars. Other sites maybe the same?
    logo: {
      small: `${sourceLogoBase}netflix.png`,
      large: `${sourceLogoLargeBase}netflix.png`,
    },
    priority: 1,
    tmdbProviderName: "Netflix",
  },
  [ProviderId.PRIME_VIDEO]: {
    source: ProviderId.PRIME_VIDEO,
    subscribed: true,
    api: true,
    searchUrl:
      "https://www.primevideo.com/search/ref=atv_nb_sr?phrase=%s&ie=UTF8",
    logo: {
      small: `${sourceLogoBase}primevideo.png`,
      large: `${sourceLogoLargeBase}primevideo.png`,
    },
    priority: 2,
    tmdbProviderName: "Amazon Prime Video",
  },
  [ProviderId.APPLE_TV]: {
    source: ProviderId.APPLE_TV,
    subscribed: false,
    api: true,
    searchUrl: "https://tv.apple.com/ca",
    logo: {
      small: `${sourceLogoBase}appletv+.png`,
      large: `${sourceLogoLargeBase}appletv+.png`,
    },
    priority: 4,
    tmdbProviderName: "Apple TV Plus",
  },
  [ProviderId.PLEX]: {
    source: ProviderId.PLEX,
    subscribed: true,
    api: false,
    searchUrl: "http://192.168.1.5:32400/web/index.html#!/search?query=%s",
    logo: {
      small: `${sourceLogoBase}plex.png`,
      large: `${sourceLogoLargeBase}plex.png`,
    },
    priority: 100,
  },
  [ProviderId.DVD]: {
    source: ProviderId.DVD,
    subscribed: true,
    api: false,
    searchUrl: null,
    logo: {
      small: `${sourceLogoBase}dvd.png`,
      large: `${sourceLogoLargeBase}dvd.png`,
    },
    priority: 700,
  },
  [ProviderId.DISNEY_PLUS]: {
    source: ProviderId.DISNEY_PLUS,
    subscribed: true,
    api: true,
    searchUrl: "https://disneyplus.com",
    logo: {
      small: `${sourceLogoBase}disney+.png`,
      large: `${sourceLogoLargeBase}disney+.png`,
    },
    priority: 3,
    tmdbProviderName: "Disney Plus",
  },
  [ProviderId.TUBI_TV]: {
    source: ProviderId.TUBI_TV,
    subscribed: true,
    api: true,
    searchUrl: "https://tubitv.com/search/%s",
    logo: {
      small: `${sourceLogoBase}tubitv.png`,
      large: `${sourceLogoLargeBase}tubitv.png`,
    },
    priority: 800,
    tmdbProviderName: "Tubi TV",
  },
  [ProviderId.PARAMOUNT_PLUS]: {
    source: ProviderId.PARAMOUNT_PLUS,
    subscribed: false,
    api: true,
    searchUrl: "https://www.paramountplus.com/search",
    logo: {
      small: `${sourceLogoBase}paramount+.png`,
      large: `${sourceLogoLargeBase}paramount+.png`,
    },
    priority: 5,
    tmdbProviderName: "Paramount Plus",
  },
  [ProviderId.YOU_TUBE]: {
    source: ProviderId.YOU_TUBE,
    subscribed: true,
    api: true,
    searchUrl: "https://www.youtube.com/results?search_query=%s",
    logo: {
      small: `${sourceLogoBase}youtube.png`,
      large: `${sourceLogoLargeBase}youtube.png`,
    },
    priority: 200,
  },
} as const;

export const RankedProviders = Object.values(PROVIDERS)
  .sort((a, b) => a.priority - b.priority)
  .map(({ source }) => source);
