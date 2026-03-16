# Micro Habits

A tiny local-first CLI to track daily habits and streaks.

## Features
- Create and store habits in local JSON
- Mark daily completions
- View today’s progress
- Calculate habit streaks
- Generate weekly summary output

## Stack
- Node.js 20+
- TypeScript
- Node test runner (`node:test`)

## Setup
```bash
npm install
```

## Run
```bash
npm run build
npm start
```

## Test
```bash
npm test
```

## Docker
```bash
docker build -t micro-habits .
docker run --rm micro-habits
```
