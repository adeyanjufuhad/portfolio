# Project inventory verification

Rewritten on 2026-10-17 from each repository's README, package manifests and the live deployment. CheckAm and FastTrack lead the collection as projects 01 and 02; the fourteen projects below follow, then the earlier builds.

Covers in `public/projects/recent` are screenshots of each live site captured on 2026-10-17 (1440×900, WebP). VeriFlow has no public deployment, so it keeps an illustrated SVG cover.

| Project | Public source | Evidence |
| --- | --- | --- |
| RepoSpec | [RepoSpec](https://github.com/adeyanjufuhad/RepoSpec) | Repository metadata and README |
| CSCA 90+ | [csca-90plus](https://github.com/adeyanjufuhad/csca-90plus) | Repository description; package.json |
| Edify | [Edify](https://github.com/adeyanjufuhad/Edify) | Repository metadata and README |
| VeriFlow | [VeriFlow](https://github.com/adeyanjufuhad/VeriFlow) | Repository description; Frontend/package.json; backend/package.json |
| Branding Korner | [branding-korner](https://github.com/adeyanjufuhad/branding-korner) | Repository metadata and README |
| Big Apple Beauty | [big-apple-world](https://github.com/adeyanjufuhad/big-apple-world) | Repository metadata and README |
| Paraval | [paraval](https://github.com/adeyanjufuhad/paraval) | Repository metadata and README |
| LocateAm | [Locate-Am](https://github.com/adeyanjufuhad/Locate-Am) | Repository metadata and README |
| The Visa Prep Desk | [visa-prep-desk](https://github.com/adeyanjufuhad/visa-prep-desk) | Repository metadata and README |
| Chop Beta AI | [ChopBeta-AI-landing](https://github.com/adeyanjufuhad/ChopBeta-AI-landing) | Repository metadata and README |
| DevMind | [DevMind](https://github.com/adeyanjufuhad/DevMind) | Repository metadata and README |
| TokenScope | [TokenScope](https://github.com/adeyanjufuhad/TokenScope) | Repository metadata and README |
| Sova | [Sova](https://github.com/adeyanjufuhad/Sova) | Repository metadata and README |
| University Duel | [University-Duel](https://github.com/adeyanjufuhad/University-Duel) | Repository metadata and README |

## November 2026 update

Added on 2026-11-04 in `src/data/latestProjects.js`. Ṣòwò and Canary lead the collection; the other five follow FastTrack. Covers were captured from each live site on 2026-11-04 (1440×900, WebP). Astrolabe's live site couldn't be reached during capture, so its cover is the site's own Open Graph image, and Istiqamah's was captured from its production build served locally.

| Project | Public source | Evidence |
| --- | --- | --- |
| Ṣòwò | [sowo](https://github.com/adeyanjufuhad/sowo) | README (stack, status, test counts, team roles), commit history; first place at OPEN//BUILD 2026 confirmed by Fuhad |
| Canary | [canary](https://github.com/adeyanjufuhad/canary) | README (project status, Flip the Switch hackathon dates) |
| Astrolabe | [astrolabe](https://github.com/adeyanjufuhad/astrolabe) | README, release tags up to v0.2.0 |
| FORME | [forme-store](https://github.com/adeyanjufuhad/forme-store) | README (scope, API, checks) |
| Istiqamah | [istiqamah](https://github.com/adeyanjufuhad/istiqamah) | README and HANDOFF.md (phase status, 49 RLS checks) |
| Chapelhill | [chapelhill-web](https://github.com/adeyanjufuhad/chapelhill-web) | README and HANDOFF.md (features, PageSpeed results of 18 Oct 2026) |
| BrainField Schools | [BrainField-Schools](https://github.com/adeyanjufuhad/BrainField-Schools) | README (scope table, project status) |

Ṣòwò's 200 tests are the README's count at the time of writing (6 shared, 19 web, 175 API). Sova took second place at Devcenter Hacktober 2026 (demo day, 7 November 2026). The PDF resume is set in CMU Serif, which has glyphs for Ṣòwò and ₦, so both print as written.

Result figures are taken from the README or the live product: for example Edify's question and lesson counts and the CSCA 90+ question count are read from their live homepages, and LocateAm's 704/708 figure is the Ikeja dry-run import recorded in its README. No user counts, revenue, accuracy or latency numbers were invented. Live links point at each project's current production URL (Big Apple Beauty now serves from bigapplebeauty.store). A live link does not guarantee that a free-tier backend is awake: Sova's services sleep when idle and take a few seconds to wake.

The homepage shows the first six featured entries; the full collection is searchable by title or technology and filterable by category, with filters stored in the URL.

## December 2026 update

Added on 2026-12-04 in `src/data/latestProjects.js`. GET Hub now leads the collection, with Eri after Ṣòwò. Covers were captured from each live site on 2026-12-04 (1440×900, WebP); GET Hub's was cropped from a taller capture so its "Install app" prompt stays out of frame.

| Project | Public source | Evidence |
| --- | --- | --- |
| GET Hub | [get-hub](https://github.com/adeyanjufuhad/get-hub) | README (stack, admin console, deployment), `content/courses.json`; 19 notes and 290+ questions read from the live homepage; 271 registered students confirmed by Fuhad |
| Eri | [eri](https://github.com/adeyanjufuhad/eri) | README (features, privacy, 117 `flutter test` tests, real-phone test notes, Mavuly Hackathon 2026) |

The repository holds more GET Hub content than the live site shows (26 topics, 435 questions), so the site and résumé quote the live figures. The DevFest Lagos photos in `public/images/fuhad-devfest*.jpg` were supplied by Fuhad and cropped to the site's 4:5 polaroid and round hero frames.
