import { certifications, education, experience, languages, profile, projects, publications, skills } from '../data/profile'

// Builds an A4 PDF CV from the same data the website renders, so the two
// never drift apart. jsPDF is loaded on demand to keep the page bundle small.
//
// Layout (kept to two pages): centred header, Professional Summary, Key Highlights,
// Core Expertise, Professional Experience grouped by product, Technical Skills,
// Personal Project, Certifications, Education, Earlier Experience, Languages.

const PAGE_W = 210
const PAGE_H = 297
const M = 16 // page margin (mm)
const CONTENT_W = PAGE_W - M * 2

const MAIN_JOBS = 1 // most recent jobs shown in full; older roles move to "Earlier Experience"

const TEXT = [20, 20, 20]
const MUTED = [85, 85, 85]
const LINK = [30, 64, 120]
const RULE = [40, 40, 40]

// Built-in PDF fonts only cover Latin-1, so swap typographic characters for plain ones
const clean = (s) =>
  String(s)
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, '-')
    .replace(/→/g, '->')
    .replace(/…/g, '...')

export async function downloadCv() {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  let y = M

  const setFont = (size, style = 'normal', color = TEXT) => {
    doc.setFont('helvetica', style)
    doc.setFontSize(size)
    doc.setTextColor(...color)
  }
  const lineH = (size) => size * 0.42 // mm per line for a given pt size
  // Width without kerning: jsPDF draws standard fonts unkerned, so words placed one by one
  // need the unkerned width or they crowd each other ("T," and "y," are kerned pairs)
  const plainW = (s) => (doc.getStringUnitWidth(s, { kerning: {} }) * doc.getFontSize()) / doc.internal.scaleFactor

  const ensure = (h) => {
    if (y + h > PAGE_H - M - 2) {
      doc.addPage()
      y = M
    }
  }

  // Splits "plain **bold** plain" into words, each with its style and width, then wraps them.
  const richLines = (text, size, width) => {
    const words = []
    clean(text)
      .split(/(\*\*[^*]+\*\*)/)
      .filter(Boolean)
      .forEach((part) => {
        const bold = part.startsWith('**')
        const s = bold ? part.slice(2, -2) : part
        s.split(/(\s+)/).filter(Boolean).forEach((w) => words.push({ w, bold }))
      })
    const lines = [[]]
    let lineW = 0
    words.forEach((tok) => {
      setFont(size, tok.bold ? 'bold' : 'normal')
      const tw = plainW(tok.w)
      const space = /^\s+$/.test(tok.w)
      const line = lines[lines.length - 1]
      if (space && line.length === 0) return
      if (!space && line.length && lineW + tw > width) {
        while (line.length && /^\s+$/.test(line[line.length - 1].w)) line.pop()
        lines.push([])
        lineW = 0
      }
      lines[lines.length - 1].push({ ...tok, tw })
      lineW += tw
    })
    return lines
  }

  const drawRich = (lines, x0, size) => {
    lines.forEach((line) => {
      ensure(lineH(size))
      let x = x0
      line.forEach((tok) => {
        setFont(size, tok.bold ? 'bold' : 'normal')
        doc.text(tok.w, x, y + lineH(size) * 0.8)
        x += tok.tw
      })
      y += lineH(size)
    })
  }

  const paragraph = (text, { size = 9.5, style = 'normal', color = TEXT, gap = 1.5 } = {}) => {
    setFont(size, style, color)
    doc.splitTextToSize(clean(text), CONTENT_W).forEach((ln) => {
      ensure(lineH(size))
      doc.text(ln, M, y + lineH(size) * 0.8)
      y += lineH(size)
    })
    y += gap
  }

  // Bullet with optional **bold** spans
  const bullet = (text, size = 9.5) => {
    const lines = richLines(text, size, CONTENT_W - 5)
    ensure(lineH(size) * Math.min(lines.length, 2))
    doc.setFillColor(...TEXT)
    doc.circle(M + 1.6, y + lineH(size) * 0.5, 0.5, 'F')
    drawRich(lines, M + 5, size)
    y += 0.7
  }

  // "**Label**: items", wrapping back to the margin
  const labelRow = (label, text, size = 9.5) => {
    drawRich(richLines(`**${label}**: ${text}`, size, CONTENT_W), M, size)
    y += 0.9
  }

  const heading = (title) => {
    ensure(20) // keep the heading with the first entry below it
    y += 2.6
    setFont(12, 'bold')
    doc.text(clean(title), M, y + 4.2)
    y += 5.4
    doc.setDrawColor(...RULE)
    doc.setLineWidth(0.35)
    doc.line(M, y, PAGE_W - M, y)
    y += 2
  }

  // Left text and right-aligned text on one baseline; the left side wraps if it is long
  const twoCol = (left, right, { size = 10, style = 'bold', rightStyle = style, color = TEXT, rightColor = color, keep = 10 } = {}) => {
    ensure(lineH(size) + keep) // keep the row with a couple of lines below it
    setFont(size, rightStyle, rightColor)
    const rightW = right ? doc.getTextWidth(clean(right)) + 4 : 0
    if (right) doc.text(clean(right), PAGE_W - M, y + lineH(size) * 0.8, { align: 'right' })
    setFont(size, style, color)
    doc.splitTextToSize(clean(left), CONTENT_W - rightW).forEach((ln) => {
      doc.text(ln, M, y + lineH(size) * 0.8)
      y += lineH(size)
    })
    y += 0.4
  }

  // Centred segments separated by " | ", some of them links; moves to a new row when one fills up
  const centredRow = (segments, size = 9.5) => {
    const sep = '  |  '
    setFont(size)
    const sepW = doc.getTextWidth(sep)
    const items = segments.map((s) => ({ ...s, t: clean(s.text), w: doc.getTextWidth(clean(s.text)) }))
    const rows = [[]]
    let rowW = 0
    items.forEach((it) => {
      const row = rows[rows.length - 1]
      const add = (row.length ? sepW : 0) + it.w
      if (row.length && rowW + add > CONTENT_W) {
        rows.push([it])
        rowW = it.w
      } else {
        row.push(it)
        rowW += add
      }
    })
    rows.forEach((row) => {
      const total = row.reduce((a, it) => a + it.w, 0) + sepW * (row.length - 1)
      let x = (PAGE_W - total) / 2
      row.forEach((it, i) => {
        if (it.url) {
          setFont(size, 'normal', LINK)
          doc.textWithLink(it.t, x, y + lineH(size) * 0.8, { url: it.url })
        } else {
          setFont(size)
          doc.text(it.t, x, y + lineH(size) * 0.8)
        }
        x += it.w
        if (i < row.length - 1) {
          setFont(size)
          doc.text(sep, x, y + lineH(size) * 0.8)
          x += sepW
        }
      })
      y += lineH(size) + 0.6
    })
  }

  // ---------- Header ----------
  setFont(22, 'bold')
  doc.text(clean(profile.name), PAGE_W / 2, y + 7, { align: 'center' })
  y += 10.5
  setFont(12, 'bold')
  doc.text(clean(profile.role), PAGE_W / 2, y + 4, { align: 'center' })
  y += 5.2
  setFont(10.5, 'bold')
  doc.text(clean(profile.tagline), PAGE_W / 2, y + 4, { align: 'center' })
  y += 6.5

  const { email, phone, linkedin, github } = profile.contact
  centredRow([{ text: profile.location }, phone && { text: phone }, { text: email, url: `mailto:${email}` }].filter(Boolean))
  const site = typeof window !== 'undefined' ? window.location.origin + window.location.pathname : ''
  centredRow(
    [
      { text: `LinkedIn: ${linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, '').replace(/\/$/, '')}`, url: linkedin },
      github && { text: `GitHub: ${github.replace(/^https?:\/\/(www\.)?github\.com\//, '')}`, url: github },
      site.startsWith('http') && !site.includes('localhost') && { text: `Portfolio: ${site.replace(/^https?:\/\//, '')}`, url: site },
    ].filter(Boolean),
  )

  // ---------- Summary, highlights, core expertise ----------
  heading('Professional Summary')
  paragraph(profile.summary)

  if (profile.keyHighlights?.length) {
    heading('Key Highlights')
    profile.keyHighlights.forEach((h) => bullet(h))
  }

  if (profile.coreExpertise?.length) {
    heading('Core Expertise')
    profile.coreExpertise.forEach((g) => labelRow(g.group, g.items.join(', ')))
  }

  // ---------- Experience, grouped by product ----------
  heading('Professional Experience')
  experience.slice(0, MAIN_JOBS).forEach((job) => {
    twoCol(job.company, job.location, { size: 10.5 })
    twoCol(job.role, job.period, { size: 9.5, style: 'italic' })
    y += 0.8
    job.points?.forEach((p) => bullet(p))
    job.groups?.forEach((g) => {
      twoCol(g.client ? `${g.title} (${g.client})` : g.title, g.period, { size: 9.5, keep: 8 })
      g.points.forEach((p) => bullet(p))
      y += 0.8
    })
  })

  // ---------- Technical skills ----------
  heading('Technical Skills')
  skills.forEach((g) => labelRow(g.group, g.items.join(', ')))

  // ---------- Personal projects ----------
  const personal = projects.filter((p) => p.category === 'Personal')
  if (personal.length) {
    heading(personal.length > 1 ? 'Personal Projects' : 'Personal Project')
    personal.forEach((p) => {
      const link = p.links?.[0]
      ensure(lineH(9.5) + 10)
      const rowTop = y
      twoCol(`${p.title} (${p.stack.slice(0, 3).join(', ')})`, link ? link.label : null, { size: 9.5, rightStyle: 'normal', rightColor: LINK })
      if (link) {
        // the right-hand label opens the repository
        setFont(9.5)
        const w = doc.getTextWidth(clean(link.label))
        doc.link(PAGE_W - M - w, rowTop, w, lineH(9.5), { url: link.url })
      }
      paragraph(p.summary, { gap: 1 })
    })
  }

  // ---------- Certifications, grouped by platform ("PwC Switzerland · Forage" -> Forage) ----------
  heading(publications.length ? 'Certifications & Publication' : 'Certifications')
  const byPlatform = new Map()
  certifications.forEach((c) => {
    const parts = c.issuer.split('·').map((s) => s.trim())
    const platform = parts[parts.length - 1]
    const org = parts.slice(0, -1).join(' · ')
    byPlatform.set(platform, [...(byPlatform.get(platform) ?? []), org ? `${c.title} (${org})` : c.title])
  })
  byPlatform.forEach((items, platform) => bullet(`**${platform}**: ${items.join('; ')}`))
  publications.forEach((p) => bullet(`**Publication**: ${p.title} - ${p.venue}`))

  // ---------- Education ----------
  heading('Education')
  education.forEach((e) => {
    twoCol(e.school, e.location, { size: 9.5 })
    twoCol(e.degree, e.period, { size: 9.5, style: 'italic', keep: 4 })
    if (e.note) paragraph(e.note, { size: 9, gap: 1.6 })
    else y += 1.2
  })

  // ---------- Earlier experience ----------
  const earlier = experience.slice(MAIN_JOBS)
  if (earlier.length) {
    heading('Earlier Experience')
    earlier.forEach((job) => {
      twoCol(`${job.company} - ${job.role}`, job.period, { size: 9.5, keep: 2 })
    })
  }

  // ---------- Languages ----------
  heading('Languages')
  paragraph(languages.map((l) => `${l.name}: ${l.level}`).join('      '))

  // ---------- Footer: page numbers ----------
  const pages = doc.getNumberOfPages()
  for (let i = 1; i <= pages; i++) {
    doc.setPage(i)
    setFont(8, 'normal', MUTED)
    doc.text(`Page ${i} of ${pages}`, PAGE_W - M, PAGE_H - 8, { align: 'right' })
  }

  doc.setProperties({ title: `${profile.name} - CV`, author: profile.name, subject: profile.role })
  doc.save(`${profile.name.replace(/\s+/g, '_')}_CV.pdf`)
}
