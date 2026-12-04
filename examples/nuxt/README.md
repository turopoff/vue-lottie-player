# vue-lottie-player Nuxt 4 example

Nuxt 4 example application for the local `vue-lottie-player` package.

Use Node.js 24.15.0 or later in the Node.js 24 LTS line.

The dependency is linked with `file:../..`, so build the library first when you
want the example to consume the latest packaged output.

The package is registered through `plugins/vue-lottie-player.client.ts`, and
the example page keeps `<ClientOnly>` around player usage so the server render
stays clear of browser-only Lottie APIs.

## Install

```bash
npm install
```

## Development

```bash
npm run dev
```

## Production build

```bash
npm run build
```
