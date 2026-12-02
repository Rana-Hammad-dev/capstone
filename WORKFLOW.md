# FL-04: Vague vs Precise AI-Assisted Development

This assignment compared two Cursor workflows for the same Profile Settings form (display name, email, bio) on branches `fl04-vague` and `fl04-precise`.

Round 1 used one prompt: build a form that looks good and works properly. The result was accepted with little written specification. Round 2 used Plan Mode and a detailed prompt covering validation, accessibility, edge cases, and verification. That round added `profileValidation.js` and `profileValidation.test.js`.

## 1. Correctness and maintainability

The vague form was not “basic” in the UI. `ProfileSettings.jsx` already had controlled fields, `localStorage`, Save, and Discard. Rules lived inside the component: required name (min 2 characters), email format, optional bio. The model guessed a 280-character bio limit (`BIO_MAX_LENGTH = 280`) because the prompt never set one.

The precise branch extracted `validateProfile` so the component only submits or shows errors. The bio cap is 200, matching the spec. That split is easier to change than an inline `validate` function. Both still persist to `localStorage`.

## 2. Accessibility

Round 1 already used `<form noValidate>`, `htmlFor` labels, `aria-invalid`, `aria-describedby`, `role="alert"` on field errors, and `role="status"` with `aria-live="polite"`. Round 2 kept that pattern. The vague prompt never asked for those attributes; the model added them. The precise prompt made them required, so they were less accidental.

Round 1 also showed “Unsaved changes” and cleared “Profile saved.” after 2.8 seconds. Round 2 only announces “Profile saved.” after a valid submit, which matches the written success requirement more closely.

## 3. Edge-case handling

Both trim input, reject short names, invalid emails, and over-long bios, and Discard restores the last saved snapshot. The product difference is the bio limit (280 vs 200). Round 2 scoped layout in `ProfileSettings.css` and left `index.css` and `index.html` alone; Round 1 had changed those files (page title and `#root` text alignment).

## 4. Testing and verification

Round 1 had no `test` script and no test files. Checking meant using the form in the browser.

Round 2 added `"test": "node --test src/components/profileValidation.test.js"` with cases for a valid profile, empty bio, invalid email, and bio over 200. Those tests exercise the helper, not the React tree.

Reviewing the test output still mattered. An early run listed “rejects a missing display name,” but that case used a whitespace name (`'   '`), not `''`. The empty-string requirement was not visible until a dedicated “rejects an empty display name” test was added. Trusting the first AI summary would have missed that gap.

## 5. Human review effort

The vague round was faster to start and slower to trust: limits, extra status copy, and file edits had to be found in the diff. The precise round cost more time in Plan Mode, but the checklist was explicit. Review did not disappear. Someone still had to read `npm test` names and fixtures instead of assuming the first report was complete.

A vague prompt can produce a polished form with hidden assumptions. A precise prompt plus tests produces closer alignment—and still needs a human to check what the tests actually assert.
