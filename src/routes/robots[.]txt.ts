import { createFileRoute } from '@tanstack/react-router'

// Served by the Node server; also the target of the Docker healthcheck (infra/).
// The site is a private game: nothing is to be indexed.
const body = 'User-agent: *\nDisallow: /\n'

export const Route = createFileRoute('/robots.txt')({
  server: {
    handlers: {
      GET: () => new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }),
    },
  },
})
