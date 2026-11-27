export default {
  // Default catalog (PoC). Switch to the official BAFU catalog with SB_catalogUrl
  // at build time. Other catalogs open through #/external/<host>/<path>.
  catalogUrl: "https://ron-portolan.s3.eu-central-1.amazonaws.com/portolan/catalog.json",
  registryUrl: null,
  catalogTitle: "BAFU Geodaten",
  catalogTitleAfterImage: null,
  // BafuHeader draws the logo and the title, so there is no image to resolve.
  catalogImage: null,
  // Any catalog can be opened by URL, as in the original Portolan Browser:
  // #/external/<host>/<path>/catalog.json. The default catalog stays the BAFU one.
  allowExternalAccess: true,
  // Hosts that receive credentials. Opening a catalog by URL does not need an entry.
  allowedDomains: ["ron-portolan.s3.eu-central-1.amazonaws.com"],
  enforcedColorMode: "light",
  detectLocaleFromBrowser: true,
  storeLocale: true,
  locale: "de-CH",
  fallbackLocale: "en",
  supportedLocales: [
    "de-CH",
    "fr-CH",
    "it-CH",
    "en"
  ],
  apiCatalogPriority: null,
  useTileLayerAsFallback: false,
  displayGeoTiffByDefault: false,
  displayPreview: true,
  displayOverview: true,
  displayPreviewsForChildren: true,
  displayOverviewsForChildren: false,
  maxDisplayPixels: null,
  buildTileUrlTemplate: null,
  getMapSourceOptions: null,
  getStacLayerOptions: null,
  pathPrefix: "/",
  historyMode: "hash",
  cardViewMode: "cards",
  showFavorites: true,
  defaultCollectionSort: "title",
  defaultItemSort: null,
  showKeywordsInItemCards: false,
  showKeywordsInCatalogCards: false,
  preferredAssets: true,
  showThumbnailsAsAssets: false,
  searchResultsPerPage: null,
  itemsPerPage: null,
  collectionsPerPage: null,
  maxEntriesPerPage: 1000,
  defaultThumbnailSize: null,
  crossOriginMedia: null,
  requestHeaders: {},
  requestQueryParameters: {},
  socialSharing: ['email', 'bsky', 'mastodon', 'x'],
  preprocessSTAC: null,
  authConfig: null,
  transactions: 'auto',
  transactionsRequireLogin: true,
  transactionsRequirePreflight: true,
  crs: {},
  // BafuFooter draws the footer, including its links.
  footerLinks: null
};
