# whoami

a website to describe who am i

## install, run and deploy

```bash
git clone "..."
cd whoami
npm install
```

run without PHP:

```bash
npm run dev
```

run with PHP:

```bash
docker compose up -d
npm run auto_build
```

to build:

```bash
npm run build
```

to deploy on your own site with ftp access:

- add secrets `FTP_HOST`, `FTP_USER`, `FTP_PASS` on github
- on `main`, create and push a semver tag prefixed with `v` (e.g. `v1.2.3`):
  ```bash
  git tag v1.2.3
  git push origin v1.2.3
  ```
- this triggers the build and FTP deploy for that tag; the deployed version number is shown at the bottom-right of the page (builds that aren't from a tag show `dev-<commit sha>` there instead)

## needs

- Docker
- npm

## déployé

<https://vgiudice.alwaysdata.net/whoami>
