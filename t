[1mdiff --git a/index.html b/index.html[m
[1mindex c7a5029..3856c99 100644[m
[1m--- a/index.html[m
[1m+++ b/index.html[m
[36m@@ -4,7 +4,7 @@[m
     <meta charset="UTF-8" />[m
     <link rel="icon" type="image/svg+xml" href="/favicon.svg" />[m
     <meta name="viewport" content="width=device-width, initial-scale=1.0" />[m
[31m-    <title>Profile settings</title>[m
[32m+[m[32m    <title>capstone</title>[m
   </head>[m
   <body>[m
     <div id="root"></div>[m
[1mdiff --git a/src/App.jsx b/src/App.jsx[m
[1mindex a3130eb..174b3f1 100644[m
[1m--- a/src/App.jsx[m
[1m+++ b/src/App.jsx[m
[36m@@ -1,7 +1,122 @@[m
[31m-import ProfileSettings from './components/ProfileSettings.jsx'[m
[32m+[m[32mimport { useState } from 'react'[m
[32m+[m[32mimport heroImg from './assets/hero.png'[m
[32m+[m[32mimport reactLogo from './assets/react.svg'[m
[32m+[m[32mimport viteLogo from './assets/vite.svg'[m
[32m+[m[32mimport './App.css'[m
 [m
 function App() {[m
[31m-  return <ProfileSettings />[m
[32m+[m[32m  const [count, setCount] = useState(0)[m
[32m+[m
[32m+[m[32m  return ([m
[32m+[m[32m    <>[m
[32m+[m[32m      <section id="center">[m
[32m+[m[32m        <div className="hero">[m
[32m+[m[32m          <img src={heroImg} className="base" width="170" height="179" alt="" />[m
[32m+[m[32m          <img src={reactLogo} className="framework" alt="React logo" />[m
[32m+[m[32m          <img src={viteLogo} className="vite" alt="Vite logo" />[m
[32m+[m[32m        </div>[m
[32m+[m[32m        <div>[m
[32m+[m[32m          <h1>Get started</h1>[m
[32m+[m[32m          <p>[m
[32m+[m[32m            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>[m
[32m+[m[32m          </p>[m
[32m+[m[32m        </div>[m
[32m+[m[32m        <button[m
[32m+[m[32m          type="button"[m
[32m+[m[32m          className="counter"[m
[32m+[m[32m          onClick={() => setCount((count) => count + 1)}[m
[32m+[m[32m        >[m
[32m+[m[32m          Count is {count}[m
[32m+[m[32m        </button>[m
[32m+[m[32m      </section>[m
[32m+[m
[32m+[m[32m      <div className="ticks"></div>[m
[32m+[m
[32m+[m[32m      <section id="next-steps">[m
[32m+[m[32m        <div id="docs">[m
[32m+[m[32m          <svg className="icon" role="presentation" aria-hidden="true">[m
[32m+[m[32m            <use href="/icons.svg#documentation-icon"></use>[m
[32m+[m[32m          </svg>[m
[32m+[m[32m          <h2>Documentation</h2>[m
[32m+[m[32m          <p>Your questions, answered</p>[m
[32m+[m[32m          <ul>[m
[32m+[m[32m            <li>[m
[32m+[m[32m              <a href="https://vite.dev/" target="_blank">[m
[32m+[m[32m                <img className="logo" src={viteLogo} alt="" />[m
[32m+[m[32m                Explore Vite[m
[32m+[m[32m              </a>[m
[32m+[m[32m            </li>[m
[32m+[m[32m            <li>[m
[32m+[m[32m              <a href="https://react.dev/" target="_blank">[m
[32m+[m[32m                <img className="button-icon" src={reactLogo} alt="" />[m
[32m+[m[32m                Learn more[m
[32m+[m[32m              </a>[m
[32m+[m[32m            </li>[m
[32m+[m[32m          </ul>[m
[32m+[m[32m        </div>[m
[32m+[m[32m        <div id="social">[m
[32m+[m[32m          <svg className="icon" role="presentation" aria-hidden="true">[m
[32m+[m[32m            <use href="/icons.svg#social-icon"></use>[m
[32m+[m[32m          </svg>[m
[32m+[m[32m          <h2>Connect with us</h2>[m
[32m+[m[32m          <p>Join the Vite community</p>[m
[32m+[m[32m          <ul>[m
[32m+[m[32m            <li>[m
[32m+[m[32m              <a href="https://github.com/vitejs/vite" target="_blank">[m
[32m+[m[32m                <svg[m
[32m+[m[32m                  className="button-icon"[m
[32m+[m[32m                  role="presentation"[m
[32m+[m[32m                  aria-hidden="true"[m
[32m+[m[32m                >[m
[32m+[m[32m                  <use href="/icons.svg#github-icon"></use>[m
[32m+[m[32m                </svg>[m
[32m+[m[32m                GitHub[m
[32m+[m[32m              </a>[m
[32m+[m[32m            </li>[m
[32m+[m[32m            <li>[m
[32m+[m[32m              <a href="https://chat.vite.dev/" target="_blank">[m
[32m+[m[32m                <svg[m
[32m+[m[32m                  className="button-icon"[m
[32m+[m[32m                  role="presentation"[m
[32m+[m[32m                  aria-hidden="true"[m
[32m+[m[32m                >[m
[32m+[m[32m                  <use href="/icons.svg#discord-icon"></use>[m
[32m+[m[32m                </svg>[m
[32m+[m[32m                Discord[m
[32m+[m[32m              </a>[m
[32m+[m[32m            </li>[m
[32m+[m[32m            <li>[m
[32m+[m[32m              <a href="https://x.com/vite_js" target="_blank">[m
[32m+[m[32m                <svg[m
[32m+[m[32m                  className="button-icon"[m
[32m+[m[32m                  role="presentation"[m
[32m+[m[32m                  aria-hidden="true"[m
[32m+[m[32m                >[m
[32m+[m[32m                  <use href="/icons.svg#x-icon"></use>[m
[32m+[m[32m                </svg>[m
[32m+[m[32m                X.com[m
[32m+[m[32m              </a>[m
[32m+[m[32m            </li>[m
[32m+[m[32m            <li>[m
[32m+[m[32m              <a href="https://bsky.app/profile/vite.dev" target="_blank">[m
[32m+[m[32m                <svg[m
[32m+[m[32m                  className="button-icon"[m
[32m+[m[32m                  role="presentation"[m
[32m+[m[32m                  aria-hidden="true"[m
[32m+[m[32m                >[m
[32m+[m[32m                  <use href="/icons.svg#bluesky-icon"></use>[m
[32m+[m[32m                </svg>[m
[32m+[m[32m                Bluesky[m
[32m+[m[32m              </a>[m
[32m+[m[32m            </li>[m
[32m+[m[32m          </ul>[m
[32m+[m[32m        </div>[m
[32m+[m[32m      </section>[m
[32m+[m
[32m+[m[32m      <div className="ticks"></div>[m
[32m+[m[32m      <section id="spacer"></section>[m
[32m+[m[32m    </>[m
[32m+[m[32m  )[m
 }[m
 [m
 export default App[m
[1mdiff --git a/src/components/ProfileSettings.css b/src/components/ProfileSettings.css[m
[1mdeleted file mode 100644[m
[1mindex f587121..0000000[m
[1m--- a/src/components/ProfileSettings.css[m
[1m+++ /dev/null[m
[36m@@ -1,233 +0,0 @@[m
[31m-.profile-settings {[m
[31m-  width: min(640px, 100%);[m
[31m-  margin: 0 auto;[m
[31m-  padding: 48px 32px 64px;[m
[31m-  text-align: left;[m
[31m-  box-sizing: border-box;[m
[31m-}[m
[31m-[m
[31m-.profile-settings__header {[m
[31m-  display: flex;[m
[31m-  align-items: flex-start;[m
[31m-  gap: 20px;[m
[31m-  margin-bottom: 32px;[m
[31m-}[m
[31m-[m
[31m-.profile-settings__avatar {[m
[31m-  flex-shrink: 0;[m
[31m-  width: 64px;[m
[31m-  height: 64px;[m
[31m-  border-radius: 16px;[m
[31m-  display: grid;[m
[31m-  place-items: center;[m
[31m-  font-weight: 600;[m
[31m-  letter-spacing: 0.04em;[m
[31m-  color: var(--accent);[m
[31m-  background: var(--accent-bg);[m
[31m-  border: 1px solid var(--accent-border);[m
[31m-}[m
[31m-[m
[31m-.profile-settings__eyebrow {[m
[31m-  margin: 0 0 4px;[m
[31m-  font-size: 13px;[m
[31m-  font-weight: 600;[m
[31m-  letter-spacing: 0.08em;[m
[31m-  text-transform: uppercase;[m
[31m-  color: var(--accent);[m
[31m-}[m
[31m-[m
[31m-.profile-settings h1 {[m
[31m-  font-size: 36px;[m
[31m-  letter-spacing: -0.8px;[m
[31m-  margin: 0 0 8px;[m
[31m-  line-height: 1.15;[m
[31m-}[m
[31m-[m
[31m-.profile-settings__lede {[m
[31m-  color: var(--text);[m
[31m-  max-width: 42ch;[m
[31m-}[m
[31m-[m
[31m-.profile-settings__form {[m
[31m-  display: grid;[m
[31m-  gap: 20px;[m
[31m-  padding: 28px;[m
[31m-  border: 1px solid var(--border);[m
[31m-  border-radius: 16px;[m
[31m-  background: var(--bg);[m
[31m-  bo