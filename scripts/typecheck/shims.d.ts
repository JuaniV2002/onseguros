// The functions run on Deno and import from URLs. These stubs let `bun check` read them
// without Deno installed; anything that comes from those imports is typed as `any`.
declare const Deno: any;
declare module 'https://*';
declare module 'npm:*';
