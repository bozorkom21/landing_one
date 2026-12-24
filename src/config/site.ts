export const productionUrl = 'https://cadence-55bab1.webflow.io';
export const footerGroups = [
  {title:'Product', links:[['Features','/features'],['How it works','/how-it-works'],['Pricing','/pricing'],['Changelog','/changelog']]},
  {title:'Company', links:[['About','/about'],['Careers','/careers'],['Blog','/blog'],['Contact','/contact']]},
  {title:'Resources', links:[['Docs','/docs'],['API reference','/api'],['Status','/status'],['Security','/security']]},
] as const;
export const original = (path: string) => productionUrl + path;
