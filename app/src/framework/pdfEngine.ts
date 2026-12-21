import * as pdfjsLib from "pdfjs-dist"
import workerSrc from "pdfjs-dist/build/pdf.worker.min.mjs?url"
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist/types/src/display/api"

let workerConfigured = false

const ensureWorker = (): void => {
  if (workerConfigured) return
  pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc
  workerConfigured = true
}

const pdfDocCache = new Map<string, Promise<PDFDocumentProxy>>()
const activeRenderTasks = new WeakMap<HTMLCanvasElement, RenderTask>()

export const loadPdfDocument = (url: string): Promise<PDFDocumentProxy> => {
  ensureWorker()
  const cached = pdfDocCache.get(url)
  if (cached !== undefined) return cached

  const loadingTask = pdfjsLib.getDocument({
    url,
    wasmUrl: new URL("./archives/pdfjs/wasm/", document.baseURI).href,
    standardFontDataUrl: new URL("./archives/pdfjs/standard_fonts/", document.baseURI).href,
    cMapUrl: new URL("./archives/pdfjs/cmaps/", document.baseURI).href,
    cMapPacked: true
  })
  const promise = loadingTask.promise.catch((err) => {
    pdfDocCache.delete(url)
    throw err
  })
  pdfDocCache.set(url, promise)
  return promise
}

export interface PdfRenderResult {
  readonly numPages: number
  readonly page: number
  readonly width: number
  readonly height: number
}

export const renderPdfPageToCanvas = async (options: {
  readonly url: string
  readonly page: number
  readonly scale: number
  readonly rotation: number
  readonly canvas: HTMLCanvasElement
  readonly textLayer?: HTMLElement | null
}): Promise<PdfRenderResult> => {
  const { url, scale, rotation, canvas, textLayer } = options
  const doc = await loadPdfDocument(url)
  const numPages = doc.numPages
  const targetPage = Math.min(Math.max(1, Math.floor(options.page || 1)), numPages)

  const prevTask = activeRenderTasks.get(canvas)
  if (prevTask !== undefined) {
    try {
      prevTask.cancel()
    } catch {
      // ignore cancellation race
    }
    activeRenderTasks.delete(canvas)
  }

  const pdfPage = await doc.getPage(targetPage)
  const cssScale = Math.min(Math.max(scale, 0.5), 4.0)
  const cssViewport = pdfPage.getViewport({ scale: cssScale, rotation })
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const renderViewport = pdfPage.getViewport({
    scale: cssScale * dpr,
    rotation
  })

  canvas.width = Math.max(1, Math.floor(renderViewport.width))
  canvas.height = Math.max(1, Math.floor(renderViewport.height))
  canvas.style.width = `${Math.floor(cssViewport.width)}px`
  canvas.style.height = `${Math.floor(cssViewport.height)}px`

  const renderTask = pdfPage.render({
    canvas,
    viewport: renderViewport
  })
  activeRenderTasks.set(canvas, renderTask)

  try {
    await renderTask.promise
  } catch (err) {
    if (
      err instanceof Error &&
      err.name === "RenderingCancelledException"
    ) {
      return {
        numPages,
        page: targetPage,
        width: cssViewport.width,
        height: cssViewport.height
      }
    }
    throw err
  } finally {
    if (activeRenderTasks.get(canvas) === renderTask) {
      activeRenderTasks.delete(canvas)
    }
  }

  // Lightweight selectable text overlay so users can copy verbatim quotes directly
  if (textLayer) {
    try {
      const textContent = await pdfPage.getTextContent()
      textLayer.innerHTML = ""
      textLayer.style.width = `${Math.floor(cssViewport.width)}px`
      textLayer.style.height = `${Math.floor(cssViewport.height)}px`

      const frag = document.createDocumentFragment()
      for (const item of textContent.items) {
        if (!("str" in item) || !item.str.trim()) continue
        const tx = pdfjsLib.Util.transform(cssViewport.transform, item.transform)
        const fontHeight = Math.hypot(tx[2]!, tx[3]!)
        const span = document.createElement("span")
        span.textContent = item.str
        span.style.left = `${tx[4]}px`
        span.style.top = `${tx[5]! - fontHeight}px`
        span.style.fontSize = `${Math.max(6, fontHeight)}px`
        if (item.width > 0) {
          span.style.width = `${item.width * cssScale}px`
        }
        frag.appendChild(span)
      }
      textLayer.appendChild(frag)
    } catch {
      // Text layer is optional enhancement; canvas already rendered
    }
  }

  return {
    numPages,
    page: targetPage,
    width: cssViewport.width,
    height: cssViewport.height
  }
}
