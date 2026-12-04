# Props

- `name`: Optional animation name used for debugging and `lottie-web` instance tracking.
- `source`: Required primary input. Use `{ kind: "url", value: string }` for remote/local URLs or `{ kind: "data", value: animationJson }` for imported JSON data.
- `src`: Deprecated bridge prop for URL or relative-path animations.
- `animationData`: Deprecated bridge prop for in-memory animation JSON.
- `loop`: `true`, `false`, or a number. Default: `false`.
- `autoplay`: Starts playback immediately. Default: `true`.
- `renderer`: `"svg"`, `"canvas"`, or `"html"`. Default: `"svg"`.
- `width`: Player width as string or number. Default: `"200px"`.
- `height`: Player height as string or number. Default: `"200px"`.
- `background`: Container background color. Default: `"transparent"`.

`source` cannot be combined with `src` or `animationData`. The legacy props still work during migration, but they emit a development deprecation warning.

The `vue-lottie-player/full` entry adds a `runExpressions` boolean prop (`run-expressions` in templates) with a default of `false`. Enable it only for trusted animations because expressions run JavaScript in the page.
