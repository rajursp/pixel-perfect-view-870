<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## App downloads
- Keep store destinations and device detection in a client-safe utility; invoke automatic redirects only in the Download App route's effect so SSR and all other pages remain unchanged.
- Render store buttons only through the shared StoreBadges component (footer design, dark and light tones); this prevents visual drift between the footer and download controls.
- Host demand outlook figures come from one pure client-safe estimator in src/lib, shown with an "indicative" note; this keeps a later swap to a real demand service to one file.
- Keep the Host route as an app-onboarding guide, with verification and publishing destinations centralized in a client-safe action map; this avoids presenting a web publishing workflow for app-only actions.
- Keep the Daily Commute route as an app-only guide with no web setup form, and send its actions to the Download App route; commute setup and matching exist only in the app.

## Find Ride architecture
- Keep request schemas/types and payload builders client-safe within the feature; HTTP and response validation belong in server-only services, iteration orchestration in pure logic, token retries in the repository, and UI state in the hook/store, to prevent duplication and keep progressive search independently testable.
- Use the centralized API configuration for all feature hosts; search aliases Core so test/production switching stays consistent.
- Progressive search is click-only, sequential and bounded; immutable criteria and repeated-token detection prevent duplicate requests and runaway loops.
- Feature tests live in tests/findride and run with Bun so test-runner types never enter the production source compilation.
- Expected external service outages return typed success/failure data from server functions; the repository converts failures into locally handled form errors so RPC failures cannot blank the page.

## Footer
- Footer sections come from one list in the Footer component; the phone footer renders that same list as native collapsed disclosures, so desktop and phone links cannot drift.
- Key phone footer disclosures by pathname so each new page starts with all sections collapsed, while taps toggle them normally.
- Green Mobility topic pages (Partners, Rewards, Members, Admin) share one layout component and pass only their copy; this keeps the four pages visually identical.

## Community figures
- Community rider counts and the first-year growth trend come from one client-safe module in src/lib, read by the header meter and the anniversary chart; this keeps a later swap to a live count service to one file.

## Section banding
- Section tone is a `data-tone` attribute and alternate bands on every page except home are painted by position in src/styles.css (`main[data-banded]`); this keeps pages readable without each route choosing its own tints.
- Page FAQs render only through FaqSection, which folds the whole section closed by default and shows its illustration from desktop width up; one-off FAQ markup in routes would drift from this.
