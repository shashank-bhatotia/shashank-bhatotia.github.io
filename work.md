# Work: Shashank Bhatotia

Full-stack product engineer at BigBinary, October 2019 to now, remote.

## BigBinary

### Aligned Showings

Client product for MLS Aligned. https://www.alignedshowings.net

A US home-showing platform. It passed [6 million approved showings](https://www.vendoralley.com/2026/07/13/aligned-showings-hits-6-million-showing-milestone/) in July 2026, and [2.3 million](https://www.vendoralley.com/2026/01/26/aligned-showings-sponsor-2/) of those were in 2025. Agents use it to book showings, plan a day of driving between houses, and message each other. MLSs in Arizona, Utah, Oregon and Wisconsin offer it to their members, among others. It's a regulated workflow and the rules keep changing, so I spend as much time on the workflow as on the code.

- I lead mobile. I own the iOS and Android app, from the first design question to the store release.
- Agents can now sync showings to their phone calendar, message everyone who saw a listing, run a buyer report, merge duplicate listings and approve a new time. I built those screens, and the daily appointment report, listing history and busy-time graphs.
- I also build the Rails APIs behind the app, for features such as deep links and personal stops on a driving route. I review the backend team's pull requests too.
- I upgraded React Native and built the app's automated test suite.

### Lovewick

Client product, 2020 and 2025 to now. https://lovewick.com

An app that reports 350,000 couples and has a 4.8 iOS rating from about 1,900 people. It gives couples question cards, date ideas, reminders and shared memories. BigBinary has built it since May 2020.

- I own the whole stack as its sole developer: the iOS and Android apps, the Rails backend and the admin dashboard. That includes releases, hosting, crash reports, analytics and push notifications.
- I made launch and navigation smoother by changing how the app renders its screens.
- On the backend I look after subscriptions and day-to-day operations. I also made internal search faster with PostgreSQL indexing.
- I keep the app current with React Native and with what both stores require.
- I was there for the first release too. In 2020 I built account pairing, goals and the question cards.

> "He knocks out work quickly, without sacrificing detail and quality, and is a true partner in assessing trade offs when it comes to scoping. I've appreciated his partnership on Lovewick so much, and I trust him deeply."
>
> Ali Maggioncalda, founder of Lovewick, on LinkedIn, July 2026

### Neeto

BigBinary's SaaS suite.

Neeto is BigBinary's own set of SaaS products. I own React Native apps in it, from the user feedback to the App Store release. I also help maintain the component libraries.

- NeetoDesk on the web from 2019. The mobile apps for NeetoCal, NeetoDesk and NeetoChat from 2024.
- Specs, code, code review, and the App Store and Play Store builds.
- neeto-ui on web, which is open source, and neeto-ui-rn on mobile. Six shipped iOS apps use neeto-ui-rn.

### Earlier clients

2021 to 2024.

Between 2021 and 2024 I moved between client products and the Neeto apps. Two of the clients:

- A UK women's health app that I owned end to end ([Trtle](https://play.google.com/store/apps/details?id=com.trtle), also called Turtle Method): backend, mobile apps, dashboards and releases. Women use it to track food, training, sleep and their cycle. It is still running, with a 4.6 rating on the App Store.
- A Y Combinator-backed fashion startup ([Riya Collective](https://www.ycombinator.com/companies/riya-collective), W20). It is inactive now.

## Open source

### React Native

PR #57298, shipped in 0.87. Closes issue #37267, open since 2023. Reviewed and imported by Meta.
https://github.com/react/react-native/commit/53369ed3216d973b52fd825001a53434137da4a6

An animation could crash the app on Android while a screen was closing. A node could be removed while an update for it was still queued. On the next frame the code looked for that node and threw. My fix skips the node if it's gone. The same method already did this when the view was missing, and iOS had handled it that way for years.

### react-native-app-auth

PR #1125, open. https://github.com/FormidableLabs/react-native-app-auth/pull/1125

A broken iOS SSO login traced back to a JavaScript `state: null` arriving in Objective-C as `NSNull`, where it reads as truthy.

## Links

- GitHub: https://github.com/shashank-bhatotia
- LinkedIn: https://www.linkedin.com/in/shashank-bhatotia
- Resume: https://shashank-bhatotia.github.io/shashank-bhatotia-resume.pdf
