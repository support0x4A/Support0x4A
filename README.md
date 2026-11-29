# Junior Yasin — Single Terminal Cyber Notice

A minimal one-screen terminal-style landing page. The page contains one terminal window only: live typing headline, short ethical-security statement, email display, Copy Email and Send Email controls. The background has a subtle animated cyber grid, scan beam, neon green/cyan glow, and reduced-motion support.

## Files
- `index.html` — single terminal page
- `style.css` — cyber grid, terminal layout, neon effects, responsive styling
- `script.js` — live headline typing and copy-email interaction
- `contracts/EthicalNoticeRegistry.sol` — optional Solidity registry for an authorized notice URI and content hash

## Run
Open `index.html` in a modern browser. No build tool or JavaScript package is required.

## GitHub Pages
1. Create a repository that you control.
2. Upload `index.html`, `style.css`, `script.js`, and the `contracts` folder to the repository root.
3. Go to **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and `/(root)`, and save.

## Solidity
The website does not need Solidity. The optional contract only stores a notice URI and content hash under publisher-only control. It does not take over domains, change DNS, deploy the website, or establish domain ownership. Blockchain transactions are public and may require network fees.

## Authorization
Use the takeover wording only for a domain you own or are explicitly authorized to administer. Do not publish a defacement or impersonate a domain owner. The files contain no domain takeover, exploit, DNS modification, or credential collection functionality.
