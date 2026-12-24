# Verified production recovery

Recovered from archived public Webflow HTML, not a React/Vite source map.

## Verified
- Routes: 15
- Deduplicated React fragment components: 82
- Exact CSS blocks: 2
- Shared JS fragments: 16
- Exact source reassembly: byte equality on all routes before asset localization.
- Production Vite build: passed.

## Architecture
React server rendering assembles original markup; Vite emits static pages. Existing ES5 DOM behavior is retained, not rewritten as hooks. JS fragments are concatenated in their original order and lexical scope. Vendor scripts are archived unchanged. The old speculative SPA remains available via dev:prototype and build:prototype.

## Limits
Three map candidates returned 403. Original custom JS explicitly says forms are demo only, no backend. No original Webflow project or original React source exists in the captured evidence. Google Fonts and uncaptured favicon resources may remain remote. Chromium verified all 15 routes and five interaction scenarios, with no page errors. Four viewport screenshots (home and pricing, 1440×900 and 390×844) had zero differing pixels under the configured pixelmatch threshold, with reduced motion. Full-page visual parity, animation timelines and frame rates have not been measured. Do not treat this as a client-side React migration.

## Routes
- /about
- /api
- /blog
- /careers
- /changelog
- /contact
- /docs
- /features
- /how-it-works
- /
- /pricing
- /privacy
- /security
- /status
- /terms

## Component map
- HeaderSection: src/recovered/components/layout/HeaderSection-22a5b5eb3b6c.html
- WeGotTiredOfAnalyticsTheatreSection: src/recovered/components/about/WeGotTiredOfAnalyticsTheatreSection-b5cc1d1433cd.html
- PsecLeadSection: src/recovered/components/about/PsecLeadSection-6a12d6209e01.html
- PsecTightSection: src/recovered/components/about/PsecTightSection-49a49e61d291.html
- WhoSBehindItSection: src/recovered/components/about/WhoSBehindItSection-72c53f4f4561.html
- WhatWeActuallyBelieveSection: src/recovered/components/about/WhatWeActuallyBelieveSection-984e91ce8b77.html
- HowWeGotHereSection: src/recovered/components/about/HowWeGotHereSection-2ecf7c4cc001.html
- BackedByPeopleWhoVeRunProductSection: src/recovered/components/about/BackedByPeopleWhoVeRunProductSection-fdfdaf5565c5.html
- PsecTightSection: src/recovered/components/about/PsecTightSection-01480a9354b9.html
- StartSection: src/recovered/components/about/StartSection-fbf51a6e839d.html
- HeaderSection: src/recovered/components/layout/HeaderSection-2c3666ac7dfd.html
- OneBaseURLNineEndpointsSection: src/recovered/components/api/OneBaseURLNineEndpointsSection-e3cc5b4593b8.html
- AuthenticationSection: src/recovered/components/api/AuthenticationSection-cd4dd11efd36.html
- PsecTightSection: src/recovered/components/api/PsecTightSection-6e5113be5b2d.html
- NotesFromBuildingTheThingSection: src/recovered/components/blog/NotesFromBuildingTheThingSection-035ad714af8e.html
- HowWeMadeFunnelsThreeTimesSection: src/recovered/components/blog/HowWeMadeFunnelsThreeTimesSection-09f606b68280.html
- RecentPostsSection: src/recovered/components/blog/RecentPostsSection-6132de5697ef.html
- PsecTightSection: src/recovered/components/blog/PsecTightSection-5e42b46fd700.html
- PsecTightSection: src/recovered/components/blog/PsecTightSection-279fcde8063d.html
- SmallTeamUnusuallyLargeScopeSection: src/recovered/components/careers/SmallTeamUnusuallyLargeScopeSection-55588ef693c8.html
- HowWeWorkSection: src/recovered/components/careers/HowWeWorkSection-8c7e8ce03802.html
- RolesSection: src/recovered/components/careers/RolesSection-ad0567696f18.html
- TheHiringProcessSection: src/recovered/components/careers/TheHiringProcessSection-2b60a9e98a45.html
- PsecTightSection: src/recovered/components/careers/PsecTightSection-c81ff1c3bbc5.html
- HeaderSection: src/recovered/components/layout/HeaderSection-509179e8900b.html
- EverythingWeShippedNewestFirstSection: src/recovered/components/changelog/EverythingWeShippedNewestFirstSection-15075168dccb.html
- PsecLeadSection: src/recovered/components/changelog/PsecLeadSection-1d63e8ffa608.html
- PsecTightSection: src/recovered/components/changelog/PsecTightSection-3ac4f85f0c16.html
- TalkToAPersonWhoUsesSection: src/recovered/components/contact/TalkToAPersonWhoUsesSection-1616e7faf244.html
- PsecLeadSection: src/recovered/components/contact/PsecLeadSection-6711e71d7373.html
- WhereWeAreSection: src/recovered/components/contact/WhereWeAreSection-e49835d87b6e.html
- PsecTightSection: src/recovered/components/contact/PsecTightSection-97ff151efbb3.html
- StartSection: src/recovered/components/contact/StartSection-48ed1ab0c63c.html
- UpAndRunningBeforeYourCoffeeSection: src/recovered/components/docs/UpAndRunningBeforeYourCoffeeSection-0a295de277f9.html
- QuickstartSection: src/recovered/components/docs/QuickstartSection-0fe6b502563d.html
- PsecTightSection: src/recovered/components/docs/PsecTightSection-9ad669cbb258.html
- EverythingCadenceDoesAndNothingItSection: src/recovered/components/features/EverythingCadenceDoesAndNothingItSection-2316aa7eaec5.html
- PsecLeadSection: src/recovered/components/features/PsecLeadSection-e1bb63dae343.html
- PsecTintSection: src/recovered/components/features/PsecTintSection-640e62c29126.html
- HowItComparesSection: src/recovered/components/features/HowItComparesSection-6d289eb65a9f.html
- PlugsIntoWhatYouAlreadyRunSection: src/recovered/components/features/PlugsIntoWhatYouAlreadyRunSection-993849aa08d2.html
- PsecTightSection: src/recovered/components/features/PsecTightSection-6a3cfbc5edc7.html
- HeaderSection: src/recovered/components/layout/HeaderSection-38012860e310.html
- FourStepsNoneOfThemTakeSection: src/recovered/components/how-it-works/FourStepsNoneOfThemTakeSection-3ff718621e2f.html
- PsecLeadSection: src/recovered/components/how-it-works/PsecLeadSection-91d23ad61a43.html
- PsecTintSection: src/recovered/components/how-it-works/PsecTintSection-bec7f2d15172.html
- WhatTheFirstMonthUsuallyLooksSection: src/recovered/components/how-it-works/WhatTheFirstMonthUsuallyLooksSection-df733efb9290.html
- PsecTintSection: src/recovered/components/how-it-works/PsecTintSection-424e4e42f50a.html
- QuestionsPeopleAskOnTheFirstSection: src/recovered/components/how-it-works/QuestionsPeopleAskOnTheFirstSection-7f9e83809711.html
- PsecTightSection: src/recovered/components/how-it-works/PsecTightSection-fcf48c4bca7e.html
- HeaderSection: src/recovered/components/layout/HeaderSection-aacd26c89117.html
- TopSection: src/recovered/components/home/TopSection-04d52e93803a.html
- FeaturesSection: src/recovered/components/home/FeaturesSection-e764163af393.html
- TourSection: src/recovered/components/home/TourSection-ab8fcc08d2c5.html
- ProofSection: src/recovered/components/home/ProofSection-6980ff139a4d.html
- StartSection: src/recovered/components/home/StartSection-3b34fd1ae887.html
- HeaderSection: src/recovered/components/layout/HeaderSection-0c64209c5860.html
- PricedOnEventsNeverOnSeatsSection: src/recovered/components/pricing/PricedOnEventsNeverOnSeatsSection-3b8b89c31047.html
- PsecLeadSection: src/recovered/components/pricing/PsecLeadSection-7106ead62bac.html
- PsecTightSection: src/recovered/components/pricing/PsecTightSection-c18eff25f635.html
- EveryPlanSideBySideSection: src/recovered/components/pricing/EveryPlanSideBySideSection-069e55df9f4b.html
- BillingQuestionsSection: src/recovered/components/pricing/BillingQuestionsSection-853352d535ef.html
- PsecTightSection: src/recovered/components/pricing/PsecTightSection-3f87f09b9111.html
- PrivacyPolicySection: src/recovered/components/privacy/PrivacyPolicySection-2af4109476dd.html
- 1WhoIsResponsibleForWhatSection: src/recovered/components/privacy/1WhoIsResponsibleForWhatSection-e871fde362f1.html
- PsecTightSection: src/recovered/components/privacy/PsecTightSection-93854af34dfd.html
- BoringInTheGoodWaySection: src/recovered/components/security/BoringInTheGoodWaySection-994b7896fe84.html
- PsecLeadSection: src/recovered/components/security/PsecLeadSection-f81ea81681f3.html
- HowWeHandleYourDataSection: src/recovered/components/security/HowWeHandleYourDataSection-825961baab01.html
- SubProcessorsSection: src/recovered/components/security/SubProcessorsSection-fdd053c8ce94.html
- PsecSection: src/recovered/components/security/PsecSection-a61214f86004.html
- CommonQuestionsFromSecurityReviewsSection: src/recovered/components/security/CommonQuestionsFromSecurityReviewsSection-ae53f4902792.html
- PsecTightSection: src/recovered/components/security/PsecTightSection-848918501228.html
- AllSystemsOperationalSection: src/recovered/components/status/AllSystemsOperationalSection-02a5859672ab.html
- PsecLeadSection: src/recovered/components/status/PsecLeadSection-bcc518c37c5d.html
- PsecTightSection: src/recovered/components/status/PsecTightSection-94b72cf49f6f.html
- ServicesSection: src/recovered/components/status/ServicesSection-95374338df91.html
- IncidentHistorySection: src/recovered/components/status/IncidentHistorySection-ee39f9187bf4.html
- PsecTightSection: src/recovered/components/status/PsecTightSection-6c64a0eee9cc.html
- TermsOfServiceSection: src/recovered/components/terms/TermsOfServiceSection-d95ddd1d9787.html
- 1TheAgreementSection: src/recovered/components/terms/1TheAgreementSection-41fa95ddee95.html
- PsecTightSection: src/recovered/components/terms/PsecTightSection-bf5c46a3aa16.html

## Browser verification
See `recovery/browser-test/results.json` and [GitHub Actions run](https://github.com/bozorkom21/landing_one/actions/runs/51661858378).
