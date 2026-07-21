import { z } from 'zod'
import { mensCatalogProducts, womensCatalogProducts } from '../../../data/catalogProducts'
import { sendError, sendMethodNotAllowed } from '../../../lib/api'

const schema = z.object({
  prompt: z.string().min(3),
  gender: z.enum(['mens', 'womens', 'all']).optional(),
  messages: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string().min(1)
  })).optional()
})

function ruleBasedSuggestions(prompt, gender = 'all') {
  const corpus = gender === 'mens'
    ? mensCatalogProducts
    : gender === 'womens'
      ? womensCatalogProducts
      : [...mensCatalogProducts, ...womensCatalogProducts]

  const keyword = prompt.toLowerCase()
  return corpus
    .map((product) => {
      const text = `${product.name} ${(product.categories || []).join(' ')}`.toLowerCase()
      let score = 0
      keyword.split(' ').forEach((word) => {
        if (word.length > 2 && text.includes(word)) score += 1
      })
      return { product, score }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map((entry) => entry.product)
}

function buildLocalStylistReply(prompt, suggestions) {
  const query = prompt.toLowerCase()
  const vibe = query.includes('date') || query.includes('hẹn hò')
    ? 'ma mị, gọn và cuốn'
    : query.includes('đi làm') || query.includes('work')
      ? 'gọn gàng nhưng vẫn streetwear'
      : query.includes('tập') || query.includes('athletic')
        ? 'năng động và thoải mái'
        : 'dark streetwear signature'

  const topNames = suggestions.slice(0, 3).map((item) => item.name)
  const line1 = topNames.length > 0
    ? `Fanq bám theo đúng câu hỏi của bạn: với vibe ${vibe}, mình gợi ý ${topNames.join(', ')}.`
    : `Fanq chưa có item khớp 100%, nhưng vẫn giữ đúng vibe ${vibe}.`
  const line2 = query.includes('màu')
    ? 'Nếu ưu tiên phối màu: dùng base đen/xám, giữ 1 điểm nhấn duy nhất.'
    : 'Nếu ưu tiên phối đồ: chọn 1 item nổi + 2 item nền để outfit có chiều sâu.'
  const line3 = 'Bạn cho Fanq thêm dịp sử dụng + ngân sách, mình sẽ chốt set cụ thể theo từng món.'
  return `${line1}\n${line2}\n${line3}`
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return sendMethodNotAllowed(res, ['POST'])
  try {
    const payload = schema.parse(req.body)
    const localSuggestions = ruleBasedSuggestions(payload.prompt, payload.gender)

    if (!process.env.OPENAI_API_KEY) {
      return res.status(200).json({
        mode: 'local-fallback',
        message: buildLocalStylistReply(payload.prompt, localSuggestions),
        suggestions: localSuggestions
      })
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        temperature: 0.7,
        messages: [
          {
            role: 'system',
            content: [
              'You are Fanq, AI stylist for a dark hip-hop streetwear brand.',
              'Answer in Vietnamese unless user asks otherwise.',
              'Avoid repetitive generic output. Be specific to user request.',
              'Use product context from candidate list.',
              'Output strict JSON: {"answer": string, "recommendedProductIds": string[], "nextQuestion": string}.'
            ].join(' ')
          },
          ...(payload.messages || []).slice(-6).map((message) => ({
            role: message.role,
            content: message.content
          })),
          {
            role: 'user',
            content: `Customer request: ${payload.prompt}. Candidate products: ${localSuggestions.map((s) => `${s.id}:${s.name}`).join(' | ')}`
          }
        ],
        response_format: { type: 'json_object' }
      })
    })

    if (!response.ok) {
      const text = await response.text()
      throw new Error(`AI provider error: ${text}`)
    }
    const data = await response.json()
    const content = data.choices?.[0]?.message?.content
    let parsed
    try {
      parsed = JSON.parse(content || '{}')
    } catch (error) {
      parsed = { answer: content || 'Fanq đã nhận câu hỏi của bạn.', recommendedProductIds: [], nextQuestion: '' }
    }

    return res.status(200).json({
      mode: 'ai',
      result: parsed,
      suggestions: localSuggestions
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message })
    }
    return sendError(res, error)
  }
}
