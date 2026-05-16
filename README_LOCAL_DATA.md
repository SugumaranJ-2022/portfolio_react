# Local data update

This project now loads portfolio images and certificate/resume files from the local Vite public folder instead of `https://sugumaranj.netlify.app/`.

## Data location

Place assets here:

```
public/data/Certificates/
public/data/images/
```

At runtime, Vite serves this folder as:

```
/data/Certificates/...
/data/images/...
```

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
