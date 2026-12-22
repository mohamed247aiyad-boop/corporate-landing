// Tiny renderer for the supplied legal text: "# title", "## heading", "- bullet", "**bold**", paragraphs.
function parse(md) {
  const blocks = []
  let para = [], list = null
  const flush = () => {
    if (para.length) { blocks.push({ t: 'p', text: para.join(' ') }); para = [] }
    if (list) { blocks.push({ t: 'ul', items: list }); list = null }
  }
  for (const raw of md.split('\n')) {
    const line = raw.trim()
    if (!line) { flush(); continue }
    if (line.startsWith('# ')) { flush(); blocks.push({ t: 'h1', text: line.slice(2) }); continue }
    if (line.startsWith('## ')) { flush(); blocks.push({ t: 'h2', text: line.slice(3) }); continue }
    if (line.startsWith('- ')) {
      if (para.length) { blocks.push({ t: 'p', text: para.join(' ') }); para = [] }
      ;(list ||= []).push(line.slice(2)); continue
    }
    if (list) { blocks.push({ t: 'ul', items: list }); list = null }
    para.push(line)
  }
  flush()
  return blocks
}
const inline = (text) => text.split(/(\*\*[^*]+\*\*)/g).map((s, i) => (s.startsWith('**') && s.endsWith('**') && s.length > 4 ? <strong key={i}>{s.slice(2, -2)}</strong> : s))

export default function LegalDoc({ md }) {
  return (
    <article className="legal">
      {parse(md).map((b, i) => {
        if (b.t === 'h1') return <h1 key={i}>{b.text}</h1>
        if (b.t === 'h2') return <h2 key={i}>{b.text}</h2>
        if (b.t === 'ul') return <ul key={i}>{b.items.map((x, n) => <li key={n}>{inline(x)}</li>)}</ul>
        return <p key={i}>{inline(b.text)}</p>
      })}
    </article>
  )
}
