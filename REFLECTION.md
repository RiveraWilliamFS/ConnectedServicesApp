## Reflection (Module 3 – Connected Services App)

I built a small connected‑services app that combines device hardware, third‑party APIs, and a Firebase backend. The most challenging part of the project was integrating multiple services at the same time and keeping the configuration organized. Weather, location, maps, camera, and Firebase each have their own setup steps, so I had to read documentation carefully and test often as I added new features.

Handling API key security and Firebase Functions made me think more about where secrets live. Instead of hard‑coding keys, I used Expo public environment variables on the client and kept the idea of using Firebase Functions as a proxy for more sensitive operations. This separation is important because it keeps private credentials off the device and out of the source code that might be shared publicly.

If I had more time, I would improve the error handling and polish the UI. Right now most errors just show as simple messages, but I would like to add retry buttons, loading skeletons, and better offline support. I would also like to expand the journal feature so entries sync in real time across devices and support filtering by date, weather, or location.

Working with device hardware was more surprising than I expected. Camera and location features work differently on web versus native, so I had to provide fallbacks when permissions are missing or a feature is not fully supported in the browser. This reminded me that cross‑platform apps always need graceful degradation so users still get a useful experience even when some capabilities are limited.
