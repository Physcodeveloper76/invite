import heroElephantCorner from '../assets/illustrations/hero-elephant-corner.webp';
import heroFloralCorner from '../assets/illustrations/hero-floral-corner.webp';
import heroTopVines from '../assets/illustrations/hero-top-vines.webp';
import shivaParvatiHands from '../assets/illustrations/shiva-parvati-hands.webp';
import blessingCouple from '../assets/illustrations/blessing-couple.webp';
import engagementCouple from '../assets/illustrations/engagement-couple.webp';
import engagementPampas from '../assets/illustrations/engagement-pampas.webp';
import haldiCoupleParasol from '../assets/illustrations/haldi-couple-parasol.webp';
import haldiLeftVine from '../assets/illustrations/haldi-left-vine.webp';
import sangeetDancingCouple from '../assets/illustrations/sangeet-dancing-couple.webp';
import sangeetChandeliers from '../assets/illustrations/sangeet-chandeliers.webp';
import weddingElephant from '../assets/illustrations/wedding-elephant.webp';
import weddingArchArt from '../assets/illustrations/wedding-arch-art.webp';
import weddingBananaDiya from '../assets/illustrations/wedding-banana-diya.webp';
import weddingLeftBanana from '../assets/illustrations/wedding-left-banana.webp';
import weddingLotusRight from '../assets/illustrations/wedding-lotus-right.webp';
import marigoldToran from '../assets/illustrations/marigold-toran.webp';
import pinkLotusPair from '../assets/illustrations/pink-lotus-pair.webp';

export const ILLUSTRATIONS = {
  heroElephantCorner,
  heroFloralCorner,
  heroTopVines,
  shivaParvatiHands,
  blessingCouple,
  engagementCouple,
  engagementPampas,
  haldiCoupleParasol,
  haldiLeftVine,
  sangeetDancingCouple,
  sangeetChandeliers,
  weddingElephant,
  weddingArchArt,
  weddingBananaDiya,
  weddingLeftBanana,
  weddingLotusRight,
  marigoldToran,
  pinkLotusPair,
};

export const WEDDING_INFO = {
  mantra: '|| श्री गणेशाय नमः ||',
  bride: {
    firstName: 'Aayushi',
    fullName: 'AAYUSHI ARVIND DHANDE',
  },
  groom: {
    firstName: 'Asim',
    fullName: 'ASIM DAMODHAR ARGELWAR',
  },
  coupleTitle: 'Aayushi & Asim',
  monogram: 'AA',
  monogramDate: '10.02.2027',
  headline: 'ARE GETTING MARRIED',
  blessingLead: 'With the blessings of',
  blessingDeities: 'Lord Shiva and Maa Parvati,',
  blessingFamilies:
    'the Dhande and Argelwar families invite you and your family to celebrate the wedding of',
  dateRange: '10 & 11 February 2027',
  countdownTargetISO: '2027-02-11T09:00:00+05:30',
  countdownLabel: '11 February 2027 · Morning Wedding (IST)',
  venue: {
    name: 'Imperial Palace',
    addressLine: 'Datala Road, Chandrapur',
    fullAddress: 'Imperial Palace, Datala Road, Chandrapur, Maharashtra, India',
    mapsDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Imperial+Palace%2C+Datala+Road%2C+Chandrapur%2C+Maharashtra%2C+India',
    mapsSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Imperial+Palace%2C+Datala+Road%2C+Chandrapur%2C+Maharashtra%2C+India',
  },
  closingQuote: "We can't wait to celebrate with you.",
  signOff: 'With love,',
};

export const HALDI_PALETTE = [
  { name: 'Blush', hex: '#F3C1CE', note: 'Soft rose & peony silk' },
  { name: 'Peach', hex: '#F4CDB2', note: 'Sunlit apricot organza' },
  { name: 'Butter', hex: '#F6EB9D', note: 'Gentle haldi yellow' },
  { name: 'Mint', hex: '#BCE7CB', note: 'Fresh botanical sage-mint' },
  { name: 'Lilac', hex: '#D5C3ED', note: 'Delicate wisteria mist' },
  { name: 'Sky', hex: '#BED9F4', note: 'Morning cerulean tint' },
];

export const SANGEET_PALETTE = [
  {
    name: 'Gold',
    hex: '#D9B44A',
    finish: 'linear-gradient(135deg, #F4DF95 0%, #D9B44A 48%, #9A7420 100%)',
    note: 'Liquid antique zari shimmer',
  },
  {
    name: 'Silver',
    hex: '#CFD4DA',
    finish: 'linear-gradient(135deg, #FFFFFF 0%, #CFD4DA 52%, #8F96A0 100%)',
    note: 'Starlight mirror-work sheen',
  },
  {
    name: 'Rose Gold',
    hex: '#E0A694',
    finish: 'linear-gradient(135deg, #F6D0C4 0%, #E0A694 50%, #A96B59 100%)',
    note: 'Warm metallic blush glow',
  },
  {
    name: 'Champagne',
    hex: '#EADCB9',
    finish: 'linear-gradient(135deg, #FFF7E0 0%, #EADCB9 52%, #B8A379 100%)',
    note: 'Soft pearl-toned satin',
  },
  {
    name: 'Purple',
    hex: '#533282',
    finish: 'linear-gradient(135deg, #7C53B5 0%, #533282 55%, #2D184B 100%)',
    note: 'Royal amethyst velvet',
  },
  {
    name: 'Wine',
    hex: '#761F3E',
    finish: 'linear-gradient(135deg, #A3345B 0%, #761F3E 55%, #440F22 100%)',
    note: 'Deep burgundy evening silk',
  },
];

export const TRADITIONAL_PALETTE = [
  { name: 'Warm Ivory', hex: '#F8F3E9', note: 'Timeless silk & chanderi' },
  { name: 'Antique Gold', hex: '#B89450', note: 'Zari borders & temple jewelry' },
  { name: 'Botanical Green', hex: '#344B35', note: 'Rich emerald & paithani weaves' },
  { name: 'Lotus Pink', hex: '#C96A8A', note: 'Festive rani & rose accents' },
];

export const EVENTS = [
  {
    id: 'engagement',
    number: '01',
    title: 'Engagement',
    shortDate: 'Wed, 10 Feb',
    date: '10 February 2027',
    dayAndTime: 'Wednesday · 10:00 am',
    timeOnly: '10:00 am',
    location: 'Imperial Palace, Datala Road, Chandrapur',
    dressCode: 'Traditional',
    dressCodeNote: 'Graceful Indian traditional ensembles in soft floral & ivory hues.',
    quote:
      'The celebrations begin with the exchange of rings, with both families together under one roof.',
    theme: 'engagement',
    themeLabel: 'Ivory, Blush Roses & Garden Arch',
    palette: TRADITIONAL_PALETTE,
    illustration: engagementCouple,
    secondaryIllustration: engagementPampas,
  },
  {
    id: 'haldi',
    number: '02',
    title: 'Carnival & Haldi',
    shortDate: 'Wed, 10 Feb',
    date: '10 February 2027',
    dayAndTime: 'Wednesday · 1:00 pm',
    timeOnly: '1:00 pm',
    location: 'Imperial Palace, Datala Road, Chandrapur',
    dressCode: 'Pastels, florals or both',
    dressCodeNote: 'Breezy, joyful daytime looks inspired by our six-hue pastel garden palette.',
    quote:
      'An afternoon drenched in sunshine, marigold petals, playful laughter and festive carnival spirit.',
    theme: 'haldi',
    themeLabel: 'Marigold, Scalloped Gold & Pastels',
    palette: HALDI_PALETTE,
    illustration: haldiCoupleParasol,
    secondaryIllustration: haldiLeftVine,
  },
  {
    id: 'sangeet',
    number: '03',
    title: 'Sangeet',
    shortDate: 'Wed, 10 Feb',
    date: '10 February 2027',
    dayAndTime: 'Wednesday · 6:00 pm',
    timeOnly: '6:00 pm',
    location: 'Imperial Palace, Datala Road, Chandrapur',
    dressCode: 'Glitter, shimmer & party wear',
    dressCodeNote: 'Evening elegance under crystal chandeliers — sequins, metallics, velvet & sparkle.',
    quote:
      'As dusk settles, step beneath starry skies and golden chandeliers for a night of music, dance and shimmer.',
    theme: 'sangeet',
    themeLabel: 'Midnight Navy, Chandeliers & Gold',
    palette: SANGEET_PALETTE,
    illustration: sangeetDancingCouple,
    secondaryIllustration: sangeetChandeliers,
  },
  {
    id: 'wedding',
    number: '04',
    title: 'Wedding',
    shortDate: 'Thu, 11 Feb',
    date: '11 February 2027',
    dayAndTime: 'Thursday · Morning',
    timeOnly: 'Morning',
    location: 'Imperial Palace, Datala Road, Chandrapur',
    dressCode: 'Traditional',
    dressCodeNote: 'Your finest traditional outfit',
    quote:
      'Join us as Aayushi and Asim take their vows, and bless them as they begin their life together.',
    theme: 'wedding',
    themeLabel: 'Sacred Ivory, Banana Leaves & Lotus',
    palette: TRADITIONAL_PALETTE,
    illustration: weddingArchArt,
    secondaryIllustration: weddingBananaDiya,
  },
];

export const DRESS_CODE_GUIDES = [
  {
    id: 'traditional-guide',
    title: 'Engagement & Wedding',
    subtitle: 'Traditional',
    description:
      'Celebrate the sacred ceremonies in timeless Indian heritage weaves — silks, sarees, kurtas, sherwanis and classic zari accents.',
    theme: 'ivory',
    palette: TRADITIONAL_PALETTE,
    inspirationNote: 'Replaceable moodboard slot — src/assets/images/dress-traditional.png',
  },
  {
    id: 'haldi-guide',
    title: 'Carnival & Haldi',
    subtitle: 'Pastels, florals or both',
    description:
      'Think sunlit organza, floral prints, linen kurtas, playful drapes and delicate flower jewellery in soft garden pastels.',
    theme: 'cream',
    palette: HALDI_PALETTE,
    inspirationNote: 'Replaceable moodboard slot — src/assets/images/dress-haldi.png',
  },
  {
    id: 'sangeet-guide',
    title: 'Sangeet Night',
    subtitle: 'Glitter, shimmer & party wear',
    description:
      'Bring the evening sparkle with mirror-work, sequins, satin gowns, Indo-western sets and tailored cocktail wear.',
    theme: 'navy',
    palette: SANGEET_PALETTE,
    inspirationNote: 'Replaceable moodboard slot — src/assets/images/dress-sangeet.png',
  },
];

export const NAV_LINKS = [
  { label: 'Blessings', href: '#blessings' },
  { label: 'Celebrations', href: '#engagement' },
  { label: 'Dress Code', href: '#dress-code' },
  { label: 'Venue', href: '#venue' },
];

