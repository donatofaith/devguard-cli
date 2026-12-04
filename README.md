# DevGuard CLI

An experimental local secret scanner for developers. No source code is uploaded and matched secret values are never printed.

## Quick start

Requires Node.js 22.18 or newer. Clone this repository, then run:

```sh
npm install
npm run scan -- .
npm test
````

Scan a file or directory. Output contains file paths, line numbers and rule identifiers, followed by a summary. Exit codes: 0 = no matches, 1 = potential secrets found, 2 = scan error or invalid usage.

## Detection

Private key headers, GitHub tokens, AWS access key IDs, Stripe secret keys, Slack tokens and Google API keys. Matches are heuristic, not proof of valid credentials. Rotate confirmed exposed credentials.

## Limitations

Skips common generated folders, symbolic links, binary files containing NUL bytes and files larger than 1 MiB. Does not scan Git history or validate credentials. A clean scan is not proof of security. Use alongside established security tooling.

## Contributing

Open an issue or pull request with a synthetic test fixture. Never submit real secrets. MIT licensed.

The npm package is not published yet.
