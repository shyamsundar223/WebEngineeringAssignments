# Assignment 1.2 — Short Answers

## CSR, SSR, and SSG

- **CSR (Client-Side Rendering):** The server returns an app shell, and JavaScript builds the UI in the browser. Use it for dashboards or applications behind authentication.
- **SSR (Server-Side Rendering):** The server renders HTML for each request. Use it for personalised pages that need fresh server data and SEO.
- **SSG (Static Site Generation):** HTML is generated at build time. Use it for blogs, documentation, and marketing pages whose content changes infrequently.

## Hydration

Hydration is the process where a framework attaches React event handlers and component state to HTML that was already rendered on the server. It makes server-rendered or statically generated HTML interactive.

## When Context is not the right tool

Context is not a data-fetching or state-management replacement for frequently changing, large, or highly relational state. Use local state for component-specific data and a state/data library or route loaders for shared server data, complex updates, caching, or fine-grained subscriptions.

## StrictMode cleanup lesson

The `resize` listener demonstrates cleanup: React mounts the effect, runs its cleanup, and mounts it again in development StrictMode. Cleanup prevents duplicate listeners and stale state updates. The effect should always remove every subscription or listener it creates.
