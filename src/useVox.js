import { useCallback, useEffect, useRef, useState } from 'react'
import { answer, voiceLevel } from './vox.js'

const Recognition = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition)
export const canListen = Boolean(Recognition)
const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window

// A deeper English voice if the browser has one, otherwise the default.
function pickVoice() {
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.startsWith('en'))
  const preferred = ['Google UK English Male', 'Daniel', 'Microsoft Ryan', 'Microsoft Guy', 'Alex', 'Google US English']
  for (const name of preferred) {
    const v = voices.find((voice) => voice.name.includes(name))
    if (v) return v
  }
  return voices[0] || null
}

// Talk to Vox: listen() uses the browser's speech recognition, ask(text) answers a typed or spoken
// request. The reply is spoken with the browser's speech synthesis, and voiceLevel is updated so the
// hologram pulses while Vox talks.
// status: idle | listening | thinking | speaking
export function useVox() {
  const [status, setStatus] = useState('idle')
  const [heard, setHeard] = useState('')
  const [result, setResult] = useState(null)
  const timers = useRef([])
  const recognition = useRef(null)

  const clearTimers = () => { timers.current.forEach(clearTimeout); timers.current.forEach(clearInterval); timers.current = [] }

  const stopAll = useCallback(() => {
    clearTimers()
    recognition.current?.abort()
    if (canSpeak) window.speechSynthesis.cancel()
    voiceLevel.value = 0
    voiceLevel.listening = false
  }, [])

  useEffect(() => stopAll, [stopAll])

  const speak = useCallback((text) => {
    setStatus('speaking')
    // Fake a voice envelope: the speech API gives no audio level, so pulse randomly while it talks.
    const pulse = setInterval(() => { voiceLevel.value = 0.35 + Math.random() * 0.65 }, 90)
    timers.current.push(pulse)
    const finish = () => { clearInterval(pulse); voiceLevel.value = 0; setStatus('idle') }
    if (!canSpeak) { timers.current.push(setTimeout(finish, 900 + text.length * 45)); return }
    const utter = new SpeechSynthesisUtterance(text)
    const voice = pickVoice()
    if (voice) utter.voice = voice
    utter.rate = 1.03
    utter.pitch = 0.9
    utter.onend = finish
    utter.onerror = finish
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utter)
  }, [])

  const ask = useCallback((text) => {
    const said = text.trim()
    if (!said) return
    stopAll()
    setHeard(said)
    setResult(null)
    setStatus('thinking')
    timers.current.push(setTimeout(() => {
      const reply = answer(said)
      setResult(reply)
      speak(reply.reply)
    }, 650))
  }, [speak, stopAll])

  const listen = useCallback(() => {
    if (!canListen) return
    if (status === 'listening') { recognition.current?.stop(); return }
    stopAll()
    const rec = new Recognition()
    rec.lang = 'en-US'
    rec.interimResults = true
    rec.maxAlternatives = 1
    let finalText = ''
    rec.onresult = (e) => {
      const text = Array.from(e.results).map((r) => r[0].transcript).join(' ')
      setHeard(text)
      if (e.results[e.results.length - 1].isFinal) finalText = text
    }
    rec.onerror = () => { voiceLevel.listening = false; setStatus('idle') }
    rec.onend = () => {
      voiceLevel.listening = false
      recognition.current = null
      if (finalText) ask(finalText)
      else setStatus((s) => (s === 'listening' ? 'idle' : s))
    }
    recognition.current = rec
    setHeard('')
    setResult(null)
    setStatus('listening')
    voiceLevel.listening = true
    rec.start()
  }, [ask, status, stopAll])

  return { status, heard, result, ask, listen }
}
