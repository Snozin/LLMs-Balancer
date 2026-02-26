// console.log("Hello via Bun!");

import { cerebrasService } from './services/cerebras'
import { groqService } from './services/groq'
import {
  QwenService,
  ZAIService,
  Gemma4BService,
  Gemma12BService,
  DeepseekService,
  ClaudeService,
} from './services/openRouter'

const services = [
  groqService,
  cerebrasService,
  ZAIService,
  ClaudeService,
  Gemma4BService,
  DeepseekService,
  QwenService,
  Gemma12BService,
]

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

    if (req.method === 'GET' && pathname === '/visual') {
      return new Response(
        `
        <!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
  <style>
    #prompt {
      width: 45%;
      height: 30px;
      padding: 5px;
      
    }
    #output {
      width: 45%;
      margin-top: 20px;
      padding: 5px;
      outline: 1px solid #ccc;
     }
  </style>
  <script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>
</head>

<body>
  <h1></h1>
  <!-- <p>Estado del servidor: 🟢 Activo (Puerto ${process.env.PORT || 3005})</p> -->
  <p>Estado del servidor: 🟢 Activo</p>

  <textarea type="text" id="prompt" placeholder="Escribe tu consulta aquí..."></textarea>

  <div id="output">Los resultados aparecerán aquí...</div>

  <script>
    const promptInput = document.querySelector('#prompt');
    let responseText = '';
    
    async function sendChat() {
      const outputDiv = document.querySelector('#output');
      const text = promptInput.value;

      outputDiv.innerText = "Pensando..."; // Útil para modelos con 'thinking'

      try {
        const response = await fetch('/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: [{ role: 'user', content: text }] })
        });

        // Manejo del streaming (ReadableStream)
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        outputDiv.innerText = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          responseText += chunk;
          outputDiv.innerHTML = marked.parse(responseText); // Renderiza Markdown en tiempo real
        }
      } catch (err) {
        outputDiv.innerText = "Error: " + err.message;
      }
    }

    promptInput.addEventListener('keypress', (event)=> {
      if (event.key === 'Enter') {
        sendChat();
      }
    });

  </script>
</body>

</html>`,
        {
          headers: {
            'Content-Type': 'text/html; charset=utf-8',
          },
        },
      )
    }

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
