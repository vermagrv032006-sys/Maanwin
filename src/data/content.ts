export const MAANWIN_ASSETS = {
  logo: '/assets/opt/logo.webp',
  hubLottery: '/assets/opt/hub-lottery.webp',
  hubFeatured: '/assets/opt/hub-featured.webp',
  downloadBanner: '/assets/opt/download-banner.webp',
  wingoGame: '/assets/opt/wingo-game.webp',
  register: '/assets/opt/register.webp',
  login: '/assets/opt/login.webp',
  deposit: '/assets/opt/deposit.webp',
  paymentQr: '/assets/opt/payment-qr.webp',
  addBank: '/assets/opt/add-bank.webp',
  withdraw: '/assets/opt/withdraw.webp',
  referBanner: '/assets/opt/refer-banner.webp',
  referScreen: '/assets/opt/refer-screen.webp',
  agentSalary: '/assets/opt/agent-salary.webp',
  giftCode: '/assets/opt/gift-code.webp',
} as const;

export const ASSET_DIMENSIONS: Record<string, { width: number; height: number }> = {
  [MAANWIN_ASSETS.logo]: { width: 512, height: 512 },
  [MAANWIN_ASSETS.hubLottery]: { width: 687, height: 1675 },
  [MAANWIN_ASSETS.hubFeatured]: { width: 636, height: 1536 },
  [MAANWIN_ASSETS.downloadBanner]: { width: 1200, height: 600 },
  [MAANWIN_ASSETS.wingoGame]: { width: 768, height: 1410 },
  [MAANWIN_ASSETS.register]: { width: 688, height: 1140 },
  [MAANWIN_ASSETS.login]: { width: 690, height: 1141 },
  [MAANWIN_ASSETS.deposit]: { width: 684, height: 1054 },
  [MAANWIN_ASSETS.paymentQr]: { width: 693, height: 1348 },
  [MAANWIN_ASSETS.addBank]: { width: 687, height: 1026 },
  [MAANWIN_ASSETS.withdraw]: { width: 684, height: 1351 },
  [MAANWIN_ASSETS.referBanner]: { width: 1200, height: 600 },
  [MAANWIN_ASSETS.referScreen]: { width: 688, height: 1197 },
  [MAANWIN_ASSETS.agentSalary]: { width: 1000, height: 914 },
  [MAANWIN_ASSETS.giftCode]: { width: 699, height: 1167 },
};

export interface SpecRow {
  feature: string;
  details: string;
}

export interface TocItem {
  number: string;
  label: string;
  target: string;
}

export interface GameCategoryCard {
  id: string;
  title: string;
  subtitle: string;
  iconKey: 'wingo' | 'slots' | 'plinko' | 'poker' | 'aviator' | 'k3' | 'fishing' | 'sports';
  color: string;
  description: string;
}

export interface WingoColorRow {
  colorName: string;
  dotClass: string;
  numbers: string;
  summary: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface FeatureComparisonRow {
  topic: string;
  webBrowser: string;
  androidApk: string;
  note: string;
}

export interface ResponsibleRule {
  title: string;
  description: string;
}

export const PLATFORM_SPECS: SpecRow[] = [
  { feature: 'Platform Name', details: 'Maanwin (Maan Win)' },
  { feature: 'Game Categories', details: 'WinGo, K3, 5D, Aviator, Slots, Plinko, Poker, Fishing, Sports' },
  { feature: 'Access Options', details: 'Mobile Web Browser & Android APK' },
  { feature: 'Wallet Sections', details: 'Deposit, Withdraw, Bank Binding, Transaction History' },
  { feature: 'Extra Sections', details: 'How to Play, Refer & Earn, Agent Salary, Gift Code' },
  { feature: 'Payment Modes Shown', details: 'UPI-QR, Paytm, BankCard, USDT, ARPay (reference)' },
  { feature: 'Domain', details: 'maanwin.cv' },
  { feature: 'Age Notice', details: '18+ awareness · Check local laws before playing' },
];

export const HOME_TOC: TocItem[] = [
  { number: '0.1', label: 'Maanwin Overview & Logo', target: '#overview' },
  { number: '0.2', label: 'Platform Details Table', target: '#details-table' },
  { number: '0.3', label: 'Maanwin Games Hub Screenshots', target: '#games-hub' },
  { number: '0.4', label: 'Download & Install Maanwin App', target: '#download-app' },
  { number: '0.5', label: 'Game Categories on Maanwin', target: '#game-categories' },
  { number: '0.6', label: 'Register & Login Steps', target: '#register-login' },
  { number: '0.7', label: 'How to Play WinGo Game & Color Chart', target: '#how-to-play' },
  { number: '0.8', label: 'Deposit Steps & Payment Methods', target: '#deposit' },
  { number: '0.9', label: 'Withdraw & Add Bank Account', target: '#withdraw' },
  { number: '0.10', label: 'Refer & Earn Link & Agent Salary', target: '#refer-earn' },
  { number: '0.11', label: 'Gift Code Redemption', target: '#gift-code' },
  { number: '0.12', label: 'Checking a Maanwin Link Safely', target: '#link-safety' },
  { number: '0.13', label: 'Responsible Gaming & Safety', target: '#responsible-gaming' },
  { number: '0.14', label: 'Maanwin FAQ (Quick Answers)', target: '#faq-section' },
];

export interface WalletLimitRow {
  action: string;
  limitsShown: string;
  methodsShown: string;
  note: string;
}

export const WALLET_LIMITS_COMPARISON: WalletLimitRow[] = [
  {
    action: 'Deposit',
    limitsShown: 'Min ₹100 · Max ₹50,000',
    methodsShown: 'UPI-QR, Innate UPI-QR, PayTM, USDT, ARPay',
    note: 'Presets from ₹100 to ₹5,000 shown in reference screenshot',
  },
  {
    action: 'Withdrawal',
    limitsShown: 'Min ₹1,000 · Max ₹1,000,000',
    methodsShown: 'BankCard, UPI, USDT, ARPay',
    note: 'Daily limit: 3 · Estimated arrival note: about 24 hours',
  },
];

export interface AgentSalaryTier {
  teamMembers: string;
  minTeamDeposit: string;
  dailySalary: string;
}

export const AGENT_SALARY_TIERS: AgentSalaryTier[] = [
  { teamMembers: '10', minTeamDeposit: '₹5,000', dailySalary: '₹600' },
  { teamMembers: '25', minTeamDeposit: '₹10,000', dailySalary: '₹1,300' },
  { teamMembers: '40', minTeamDeposit: '₹20,000', dailySalary: '₹2,500' },
  { teamMembers: '60', minTeamDeposit: '₹35,000', dailySalary: '₹4,000' },
  { teamMembers: '80', minTeamDeposit: '₹60,000', dailySalary: '₹6,000' },
  { teamMembers: '100', minTeamDeposit: '₹80,000', dailySalary: '₹8,000' },
  { teamMembers: '150', minTeamDeposit: '₹1,30,000', dailySalary: '₹13,000' },
  { teamMembers: '200', minTeamDeposit: '₹2,20,000', dailySalary: '₹20,000' },
  { teamMembers: '500', minTeamDeposit: '₹5,00,000', dailySalary: '₹50,000' },
];

export const LINK_CHECK_POINTS = [
  'Check every character in the address bar before entering a mobile number or password for Maanwin Login or Maanwin Register.',
  'Be cautious with unfamiliar numbered lookalike domains or shortened redirect links in search results or chat forwards.',
  'Confirm HTTPS is active and never pay third-party chat groups for Maanwin links or VIP gift codes.',
  'Remember that maanwin.cv is strictly an informational reference site and does not host login or payment forms.',
];

export const GAME_CATEGORIES: GameCategoryCard[] = [
  {
    id: 'wingo',
    title: 'WinGo & Colour Prediction',
    subtitle: '30Sec · 1Min · 3Min · 5Min',
    iconKey: 'wingo',
    color: '#10B981',
    description:
      'Timer-based color and digit rounds pairing numbers 0–9 with Green, Red, and Violet plus Big/Small choices.',
  },
  {
    id: 'slots',
    title: 'Slots & Casino Games',
    subtitle: 'Spin reels & table lobbies',
    iconKey: 'slots',
    color: '#F59E0B',
    description:
      'Classic slot titles, Fortune Gems, Money Coming, and digital casino lobbies tailored for mobile screens.',
  },
  {
    id: 'plinko',
    title: 'Plinko & Limbo',
    subtitle: 'Quick multiplier formats',
    iconKey: 'plinko',
    color: '#3B82F6',
    description:
      'Simple tap-and-drop multipliers featuring clean rules and fast round cycles.',
  },
  {
    id: 'poker',
    title: 'Poker & Card Games',
    subtitle: 'Classic table gameplay',
    iconKey: 'poker',
    color: '#EF4444',
    description:
      'Card-based rooms offering familiar hand formats and compact portrait layouts.',
  },
  {
    id: 'aviator',
    title: 'Aviator & Crash Games',
    subtitle: 'Flight & rocket rounds',
    iconKey: 'aviator',
    color: '#F97316',
    description:
      'Fast crash-style titles such as Aviator, Chicken Road 2, and Go Rush where results vary randomly every round.',
  },
  {
    id: 'k3',
    title: 'K3 & 5D Lottery Draws',
    subtitle: 'Dice & multi-digit draws',
    iconKey: 'k3',
    color: '#8B5CF6',
    description:
      'Scheduled draw formats centered on dice totals and numbered combinations across 1Min and 3Min timers.',
  },
];

export const WINGO_COLOR_CHART: WingoColorRow[] = [
  {
    colorName: 'Green',
    dotClass: 'bg-emerald-500',
    numbers: '1, 3, 7, 9',
    summary: 'Odd digits mapped to Green in standard WinGo rounds.',
  },
  {
    colorName: 'Red',
    dotClass: 'bg-red-500',
    numbers: '2, 4, 6, 8',
    summary: 'Even digits mapped to Red in standard WinGo rounds.',
  },
  {
    colorName: 'Violet',
    dotClass: 'bg-violet-500',
    numbers: '0, 5',
    summary: 'Boundary digits paired with Violet in standard charts.',
  },
];

export const REGISTER_STEPS: StepItem[] = [
  {
    number: '1',
    title: 'Open the Registration Screen',
    description:
      'Select the Register button on your verified portal after carefully checking the domain name in your browser address bar.',
  },
  {
    number: '2',
    title: 'Enter Mobile Number & Unique Password',
    description:
      'Use a strong 8–15 character alphanumeric password that you do not reuse on email, UPI, or banking apps.',
  },
  {
    number: '3',
    title: 'Confirm Password & Review Terms',
    description:
      'Re-enter the password accurately, check any optional invite code field carefully, and read the Terms before submitting.',
  },
  {
    number: '4',
    title: 'Log In & Protect OTP Codes',
    description:
      'Use only the Password Login screen with your registered number. Keep SMS verification codes private at all times.',
  },
];

export const HOW_TO_PLAY_STEPS: StepItem[] = [
  {
    number: '1',
    title: 'Choose a WinGo Timer',
    description:
      'Select from WinGo 30sec, 1 Min, 3 Min, or 5 Min rounds based on the countdown pace shown on the game screen.',
  },
  {
    number: '2',
    title: 'Review Color, Number, or Big/Small Options',
    description:
      'Rounds display Green, Violet, and Red buttons, numbered balls from 0 to 9, multiplier chips (X1–X100), and Big/Small selectors.',
  },
  {
    number: '3',
    title: 'Wait for Countdown Completion',
    description:
      'Each period number closes before the timer hits 00:00 and displays the round outcome automatically. Outcomes are chance-based.',
  },
  {
    number: '4',
    title: 'Keep Strict Round Limits',
    description:
      'Short timers like 30sec move very fast. Decide your budget before opening any round and never chase losses.',
  },
];

export const DEPOSIT_STEPS: StepItem[] = [
  {
    number: '1',
    title: 'Open the Deposit Tab',
    description:
      'Inside the wallet screen, Cash Balance and Withdrawable figures appear at the top alongside the Deposit button.',
  },
  {
    number: '2',
    title: 'Check Minimum & Maximum Amounts',
    description:
      'Preset deposit tiles and payment options (such as UPI-QR, Paytm, USDT, and ARPay) list applicable limits. Always read bonus wagering rules first.',
  },
  {
    number: '3',
    title: 'Review QR & UTR Instructions Carefully',
    description:
      'Payment screenshots instruct users not to reuse saved QR codes for repeat payments and to record the exact UTR/UPI reference number.',
  },
  {
    number: '4',
    title: 'Save Confirmation Receipts',
    description:
      'Always keep your transaction ID for personal records when using any external payment gateway.',
  },
];

export const WITHDRAW_STEPS: StepItem[] = [
  {
    number: '1',
    title: 'Open Add Bank Account / Withdrawal Account',
    description:
      'Select Add Withdrawal Account to view the bank selection, recipient name, account number, and IFSC code fields.',
  },
  {
    number: '2',
    title: 'Verify Account Details Carefully',
    description:
      'Double-check bank name, account digits, and IFSC code before submitting confirmation steps on any external wallet.',
  },
  {
    number: '3',
    title: 'Select Payout Method & Amount',
    description:
      'The Withdraw screen shows BankCard, UPI, USDT, and ARPay tabs along with daily limits and estimated processing timelines.',
  },
  {
    number: '4',
    title: 'Check Terms & Daily Limits',
    description:
      'Confirm remaining daily withdrawal limits, processing window notices, and any turnover rules before requesting a payout.',
  },
];

export const RESPONSIBLE_GAMING_RULES: ResponsibleRule[] = [
  {
    title: 'Set a Spending Limit',
    description:
      'Decide your maximum budget ahead of time and never use money reserved for bills, food, or savings.',
  },
  {
    title: 'Manage Your Playing Time',
    description:
      'Take regular breaks and avoid continuous fast-timer rounds that interfere with work or rest.',
  },
  {
    title: 'Play for Entertainment',
    description:
      'WinGo, K3, Aviator, and Slots carry real financial risk. Treat them as entertainment, never as guaranteed income.',
  },
  {
    title: 'Never Chase Losses',
    description:
      'If a session goes against you, pause immediately instead of increasing amounts or borrowing funds.',
  },
];

export const ACCESS_COMPARISON: FeatureComparisonRow[] = [
  {
    topic: 'Installation Requirement',
    webBrowser: 'Opens directly inside mobile or desktop browser',
    androidApk: 'Manual sideload via Android APK file',
    note: 'Browser access reduces permission risk',
  },
  {
    topic: 'Security Sandboxing',
    webBrowser: 'Isolated in browser engine',
    androidApk: 'Runs as installed native app package',
    note: 'Inspect APK permissions closely',
  },
  {
    topic: 'Updates',
    webBrowser: 'Automatic on reload',
    androidApk: 'Requires newer APK downloads',
    note: 'Outdated builds may keep bugs',
  },
  {
    topic: 'Device Compatibility',
    webBrowser: 'Android, iOS, tablet, and desktop',
    androidApk: 'Android only',
    note: 'Desktop shows full URL clearly',
  },
  {
    topic: 'Address Bar Visibility',
    webBrowser: 'Always visible in browser',
    androidApk: 'Hidden in many WebView wrappers',
    note: 'Verify domains before opening links',
  },
];

export const SAFETY_CHECKLIST = [
  {
    title: 'Verify the exact domain spelling',
    category: 'domain' as const,
    description:
      'Watch closely for lookalike URLs that insert random numbers (22, 38, 55) or unfamiliar domain extensions.',
  },
  {
    title: 'Check bonus & turnover conditions',
    category: 'domain' as const,
    description:
      'Promotional banners often come with rollover requirements or minimum withdrawal caps.',
  },
  {
    title: 'Audit APK permissions before installing',
    category: 'apk' as const,
    description:
      'Never grant SMS inbox, call logs, contacts, or accessibility access to a casual gaming APK.',
  },
  {
    title: 'Disable Install Unknown Apps afterward',
    category: 'apk' as const,
    description:
      'Re-lock Android sideloading permissions immediately after reviewing or installing any app.',
  },
  {
    title: 'Use a separate, unique password',
    category: 'login' as const,
    description:
      'Never reuse passwords from banking, UPI, email, or primary social accounts.',
  },
  {
    title: 'Avoid paid prediction groups',
    category: 'login' as const,
    description:
      'No Telegram channel or signal bot can guarantee outcomes in chance-based rounds.',
  },
];

export const EDITORIAL_STANDARDS = [
  {
    title: 'Complete Visual Overview',
    detail:
      'Organized screenshots covering Maanwin Games Hub, Download App, WinGo, Register, Login, Deposit, Withdraw, Refer & Earn, and Gift Code.',
  },
  {
    title: 'Clear Section Navigation',
    detail:
      'Fast mobile-first layout with quick Table of Contents links and tap-to-zoom previews for every screenshot.',
  },
  {
    title: 'Transparent Reference Notice',
    detail:
      'Screenshots are shown strictly for visual reference; this site does not collect passwords, bank details, or payments.',
  },
  {
    title: 'Responsible Play First',
    detail:
      'Practical spending limits, domain verification habits, and 18+ reminders are included throughout.',
  },
];
