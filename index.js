// console.log("Hello via Bun!");

import { cerebrasService } from './services/cerebras'
import { groqService } from './services/groq'
import { QwenService, ZAIService, GemmaService } from './services/openRouter'

const services = [
  groqService,
  cerebrasService,
  ZAIService,
  QwenService,
  GemmaService,
]
// const services = [GemmaService]

let currentServiceIndex = 0

function getNextService() {
  const service = services[currentServiceIndex]
  currentServiceIndex = (currentServiceIndex + 1) % services.length

  return service
}

const server = Bun.serve({
  port: process.env.PORT || 3005,
  idleTimeout: 50,
  async fetch(req) {
    const { pathname } = new URL(req.url)

    if (req.method === 'POST' && pathname === '/chat') {
      const { messages } = await req.json()
      const service = getNextService()

      console.log(`Using: ${service?.name} service`)

      const stream = await service?.chat(messages)

      return new Response(stream, {
        headers: {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-cache',
          Connection: 'keep-alive',
        },
      })
    }

    return new Response('Not Found', { status: 404 })
  },
})

console.log(`Server running on ${server.url}`)
