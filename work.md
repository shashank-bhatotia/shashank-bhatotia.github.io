# Work: Shashank Bhatotia

Full-stack product engineer at BigBinary, October 2019 to now, remote.

## BigBinary

### Aligned Showings

Client product for MLS Aligned. https://www.alignedshowings.net

Agents use it to book showings, plan a day of driving between houses, and message each other. MLSs in Arizona, Utah, Oregon and Wisconsin offer it to their members, among others. It passed [6 million approved showings](https://www.vendoralley.com/2026/07/13/aligned-showings-hits-6-million-showing-milestone/) in July 2026, and [2.3 million](https://www.vendoralley.com/2026/01/26/aligned-showings-sponsor-2/) of those were in 2025. It's a regulated workflow and the rules keep changing, so I spend as much time on the workflow as on the code.

- I'm the sole mobile developer. I build the iOS and Android app and release it to both stores.
- Agents can now sync showings to their phone calendar, message everyone who saw a listing, run a buyer report, merge duplicate listings and approve a new time. I built those screens, and the daily appointment report, listing history and busy-time graphs.
- I work on the Rails side of the app too: mobile sign-in, deep links, personal stops on a driving route, and the check that asks an old build to update.
- I upgraded the app to React Native 0.77, then built its test suite from 2 test files to more than 500.

### Lovewick

Client product, 2020 and 2025 to now. https://lovewick.com

A relationship app for couples, with question cards, date ideas, reminders and shared memories. Lovewick reports 350,000 couples. The iOS app has a 4.8 rating from about 1,900 people. BigBinary has built it since May 2020.

- I'm the only developer on it: the iOS app, the Android app and the Rails backend. I run the releases on both stores.
- The app flickered at launch and lost your place when you switched tabs. Every state change was rebuilding the whole screen tree. I found the cause and fixed it in one file.
- On the backend I look after subscription renewals for both stores, purchase webhooks and database maintenance. The team's user search was timing out at 15 seconds, and a trigram index in PostgreSQL fixed it.
- I took the app from React Native 0.74 to 0.77, and moved sign-in data into secure storage with a migration that keeps people signed in.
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

- [Riya Collective](https://www.ycombinator.com/companies/riya-collective), a sustainable fashion startup from the Winter 2020 batch at Y Combinator. It is inactive now.
- [Trtle](https://play.google.com/store/apps/details?id=com.trtle) (Turtle Method), a UK app where women track food, training, sleep and their cycle. It is still running, with a 4.6 rating on the App Store.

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
