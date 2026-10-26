# Security

## Install only from official sources

- [Chrome Web Store](https://chromewebstore.google.com/detail/ekipfhbeofmkoobmocbbijoflbfohlen) (recommended)
- [GitHub releases](https://github.com/creep33/P-Planner/releases) of this repository

Never load a P-Planner zip or folder from anywhere else. The manifest `key` in this repository is public,
so anyone can build an unpacked extension with the same ID as the zip version, and an extension with that
ID can read the data P-Planner stores in your browser.

## Verify a release download

Every release zip is signed with a [GitHub artifact attestation](https://docs.github.com/actions/security-for-github-actions/using-artifact-attestations)
that proves it was built from this repository by its release workflow:

```bash
gh attestation verify P-Planner-vX.Y.Z.zip -R creep33/P-Planner
```

The `.sha256` files next to each zip only detect corrupted downloads; use the attestation to check authenticity.

## Supported versions

Only the latest release receives fixes.

## Reporting a vulnerability

Open an [issue](https://github.com/creep33/P-Planner/issues) asking for a private contact, without including
exploit details. You will get a reply with a private channel to share them.
