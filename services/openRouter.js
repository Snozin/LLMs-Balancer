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
  name: 'Z.AI 4.7 Flash',
  async chat(messages) {
    const stream = await openAI.chat.completions.create({
      model: 'z-ai/glm-4.7-flash',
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

export const Gemma4BService = {
  name: 'Google Gemma 3-4B',
  async chat(messages) {
    const stream = await openAI.chat.completions.create({
      // model: 'google/gemma-3n-e2b-it:free',
      model: 'google/gemma-3-4b-it:free',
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

export const Gemma12BService = {
  name: 'Google Gemma 3-12B',
  async chat(messages) {
    const stream = await openAI.chat.completions.create({
      model: 'google/gemma-3-12b-it:free',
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

export const DeepseekService = {
  name: 'Deepseek 3.1 Terminus-Exacto',
  async chat(messages) {
    const stream = await openAI.chat.completions.create({
      model: 'deepseek/deepseek-v3.1-terminus:exacto',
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

export const ClaudeService = {
  name: 'Claude Sonnet 4.5',
  async chat(messages) {
    const stream = await openAI.chat.completions.create({
      model: 'anthropic/claude-sonnet-4.5',
      messages,
      stream: true,
      max_completion_tokens: 2500,
    })

    return (async function* () {
      for await (const chunk of stream) {
        yield chunk.choices[0]?.delta?.content || ''
      }
    })()
  },
}
