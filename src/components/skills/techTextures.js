import * as THREE from 'three'

function drawTechGlyph(ctx, name, cx, cy, accent) {
  ctx.save()
  ctx.translate(cx, cy)
  ctx.scale(1.62, 1.62)
  ctx.strokeStyle = accent
  ctx.fillStyle = accent
  ctx.lineWidth = 4.6
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  switch (name) {
    case 'React': {
      ctx.beginPath()
      ctx.arc(0, 0, 6, 0, Math.PI * 2)
      ctx.fill()
      for (const angle of [0, Math.PI / 3, -Math.PI / 3]) {
        ctx.save()
        ctx.rotate(angle)
        ctx.beginPath()
        ctx.ellipse(0, 0, 40, 15, 0, 0, Math.PI * 2)
        ctx.stroke()
        ctx.restore()
      }
      break
    }
    case 'Vite': {
      ctx.beginPath()
      ctx.moveTo(-28, -22)
      ctx.lineTo(0, 30)
      ctx.lineTo(28, -22)
      ctx.closePath()
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(6, -24)
      ctx.lineTo(-6, -2)
      ctx.lineTo(6, -2)
      ctx.lineTo(-4, 20)
      ctx.stroke()
      break
    }
    case 'Tailwind CSS': {
      for (const offset of [-11, 11]) {
        ctx.beginPath()
        ctx.moveTo(-30, offset + 2)
        ctx.bezierCurveTo(-16, offset - 15, -2, offset - 13, 0, offset)
        ctx.bezierCurveTo(4, offset + 13, 16, offset + 15, 30, offset - 2)
        ctx.stroke()
      }
      break
    }
    case 'FastAPI': {
      ctx.beginPath()
      ctx.arc(0, 0, 30, 0, Math.PI * 2)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(5, -19)
      ctx.lineTo(-11, 3)
      ctx.lineTo(0, 3)
      ctx.lineTo(-5, 19)
      ctx.lineTo(12, -3)
      ctx.lineTo(1, -3)
      ctx.closePath()
      ctx.fill()
      break
    }
    case 'Python': {
      ctx.beginPath()
      ctx.roundRect(-23, -25, 26, 21, 7)
      ctx.stroke()
      ctx.beginPath()
      ctx.roundRect(-3, 4, 26, 21, 7)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(-13, -14, 3, 0, Math.PI * 2)
      ctx.arc(13, 14, 3, 0, Math.PI * 2)
      ctx.fill()
      break
    }
    case 'Node.js':
    case 'Express.js': {
      ctx.beginPath()
      for (let i = 0; i < 6; i += 1) {
        const a = (Math.PI / 3) * i - Math.PI / 2
        const px = Math.cos(a) * 30
        const py = Math.sin(a) * 30
        if (i === 0) ctx.moveTo(px, py)
        else ctx.lineTo(px, py)
      }
      ctx.closePath()
      ctx.stroke()
      ctx.font = '700 22px "JetBrains Mono", monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(name === 'Node.js' ? 'JS' : 'EX', 0, 2)
      break
    }
    case 'MongoDB': {
      ctx.beginPath()
      ctx.moveTo(0, -32)
      ctx.bezierCurveTo(21, -11, 21, 15, 0, 30)
      ctx.bezierCurveTo(-21, 15, -21, -11, 0, -32)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(0, -20)
      ctx.lineTo(0, 32)
      ctx.stroke()
      break
    }
    case 'PostgreSQL': {
      ctx.beginPath()
      ctx.ellipse(0, -13, 23, 9.5, 0, 0, Math.PI * 2)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(-23, -13)
      ctx.lineTo(-23, 15)
      ctx.ellipse(0, 15, 23, 9.5, 0, Math.PI, 0, true)
      ctx.lineTo(23, -13)
      ctx.stroke()
      break
    }
    case 'Docker': {
      for (const [bx, by] of [
        [-19, -11],
        [-4, -11],
        [11, -11],
        [-11, -24],
        [4, -24],
      ]) {
        ctx.strokeRect(bx, by, 11.5, 10.5)
      }
      ctx.beginPath()
      ctx.moveTo(-30, 6)
      ctx.lineTo(28, 6)
      ctx.bezierCurveTo(22, 23, 4, 27, -13, 25)
      ctx.bezierCurveTo(-26, 23, -30, 13, -30, 6)
      ctx.stroke()
      break
    }
    case 'Git': {
      ctx.beginPath()
      ctx.moveTo(-13, -24)
      ctx.lineTo(-13, 24)
      ctx.moveTo(-13, -6)
      ctx.bezierCurveTo(-13, 10, 15, -11, 15, 6)
      ctx.stroke()
      for (const [nx, ny] of [
        [-13, -24],
        [-13, 24],
        [15, 10],
      ]) {
        ctx.beginPath()
        ctx.arc(nx, ny, 5.5, 0, Math.PI * 2)
        ctx.fill()
      }
      break
    }
    case 'Vercel': {
      ctx.beginPath()
      ctx.moveTo(0, -26)
      ctx.lineTo(30, 24)
      ctx.lineTo(-30, 24)
      ctx.closePath()
      ctx.fill()
      break
    }
    case 'TypeScript':
    case 'JavaScript': {
      ctx.strokeRect(-24, -24, 48, 48)
      ctx.font = '700 24px "JetBrains Mono", monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(name === 'TypeScript' ? 'TS' : 'JS', 0, 2)
      break
    }
    case 'LLMs':
    case 'RAG':
    case 'AI Agents':
    default: {
      const nodes = [
        [0, -24],
        [-22, 13],
        [22, 13],
        [0, 2],
      ]
      ctx.beginPath()
      ctx.moveTo(nodes[0][0], nodes[0][1])
      ctx.lineTo(nodes[1][0], nodes[1][1])
      ctx.lineTo(nodes[2][0], nodes[2][1])
      ctx.closePath()
      ctx.moveTo(nodes[0][0], nodes[0][1])
      ctx.lineTo(nodes[3][0], nodes[3][1])
      ctx.lineTo(nodes[1][0], nodes[1][1])
      ctx.moveTo(nodes[3][0], nodes[3][1])
      ctx.lineTo(nodes[2][0], nodes[2][1])
      ctx.stroke()
      for (const [nx, ny] of nodes) {
        ctx.beginPath()
        ctx.arc(nx, ny, 5.2, 0, Math.PI * 2)
        ctx.fill()
      }
      break
    }
  }

  ctx.restore()
}

export function createTechTokenTexture(name, category, highlighted) {
  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  if (ctx) {
    const cx = size / 2
    const cy = size / 2
    const accent = highlighted ? '#C6FF4D' : category === 'AI & ML' ? '#C6FF4D' : '#F4F5F0'

    // Recessed dark metallic puck face
    const grad = ctx.createRadialGradient(cx - 50, cy - 60, 20, cx, cy, 248)
    grad.addColorStop(0, highlighted ? '#242D22' : '#1F2621')
    grad.addColorStop(0.75, '#131815')
    grad.addColorStop(1, '#0B0D0C')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, size, size)

    // Precision outer ring
    ctx.strokeStyle = highlighted ? '#C6FF4D' : 'rgba(198, 255, 77, 0.42)'
    ctx.lineWidth = highlighted ? 12 : 6
    ctx.beginPath()
    ctx.arc(cx, cy, 232, 0, Math.PI * 2)
    ctx.stroke()

    // Large bold vector technology emblem
    drawTechGlyph(ctx, name, cx, cy - 64, accent)

    // Large bold technology name label
    const displayLabel = name === 'Tailwind CSS' ? 'Tailwind' : name
    const fontSize =
      displayLabel.length >= 10 ? 58 : displayLabel.length >= 7 ? 66 : 74

    ctx.fillStyle = '#F4F5F0'
    ctx.font = `700 ${fontSize}px "Space Grotesk", system-ui, sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(displayLabel, cx, cy + 92, 390)
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  texture.needsUpdate = true
  return texture
}
