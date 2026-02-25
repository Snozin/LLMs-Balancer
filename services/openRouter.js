import OpenAI from 'openai'

const openAI = new OpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY,
})

export const QwenService = {
  name: 'Qwen 3',
  async chat(messages) {
    const stream = await openAI.chat.completions.create({
      model: 'qwen/qwen3-vl-30b-a3b-thinking',
      messages,
      stream: true,
    })

    return (async function* () {
      for await (const chunk of stream) {
        yield chunk.choices[0]?.delta?.content || ''
      }
    })()
  },
}

export const ZAIService = {
  name: 'Z-AI 4.5',
  async chat(messages) {
    const stream = await openAI.chat.completions.create({
      model: 'z-ai/glm-4.5-air:free',
      messages,
      stream: true,
    })

    return (async function* () {
      for await (const chunk of stream) {
        yield chunk.choices[0]?.delta?.content || ''
      }
    })()
  },
}

export const GemmaService = {
  name: 'Google Gemma 3n',
  async chat(messages) {
    const stream = await openAI.chat.completions.create({
      model: 'google/gemma-3n-e2b-it:free',
      messages,
      stream: true,
    })

    return (async function* () {
      for await (const chunk of stream) {
        yield chunk.choices[0]?.delta?.content || ''
      }
    })()
  },
}
