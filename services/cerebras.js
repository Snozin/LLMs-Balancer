import Cerebras from '@cerebras/cerebras_cloud_sdk'

const cerebras = new Cerebras()

export const cerebrasService = {
  name: 'Cerebras',
  async chat(messages) {
    const stream = await cerebras.chat.completions.create({
      messages,
      model: 'llama3.1-8b',
      stream: true,
      max_completion_tokens: 2048,
      temperature: 0.2,
      top_p: 1,
    })

    return (async function* () {
      for await (const chunk of stream) {
        yield chunk.choices[0]?.delta?.content || ''
      }
    })()
  },
}
