# Static Personal Website
This is my personal webiste that I intend to host locally in a local kubernetes cluster

## Architecture
Static site using the Eleventy (11ty) static site generator project.


## Development
- needs node version 18 or newer but we prefer the latest version of node
- use `npm` and run `npm install` to install dependencies
- use `npx @11ty/eleventy --serve` and the site will start running


## Deployment
- the publish command is `npx @11ty/eleventy` which will complie the blog to the _site folder

## Commits
- Use Conventional Commits, always: `type(scope): subject`
- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `ci`, `build`, `perf`, `revert`
- Subject: imperative, lowercase, no trailing period, ≤ 72 chars
- Examples: `feat(posts): add RSS feed`, `fix(css): correct header alignment`, `docs: update deployment notes`
- Enforced by husky `commit-msg` hook via commitlint (`@commitlint/config-conventional`); non-conventional messages are rejected locally before the commit lands.
