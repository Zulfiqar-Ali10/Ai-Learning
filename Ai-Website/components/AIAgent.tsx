"use client"

import { useEffect } from "react"

const AIAgent = () => {
  useEffect(() => {
    // Load the ElevenLabs ConvAI widget script
    const script = document.createElement('script')
    script.src = 'https://unpkg.com/@elevenlabs/convai-widget-embed'
    script.async = true
    script.type = 'text/javascript'
    document.body.appendChild(script)

    return () => {
      // Cleanup script when component unmounts
      if (document.body.contains(script)) {
        document.body.removeChild(script)
      }
    }
  }, [])

  return (
    <>
      {/* ElevenLabs ConvAI Agent */}
      <elevenlabs-convai agent-id="agent_3801k1zdhwnhfrdsdyy79qs08z4c"></elevenlabs-convai>
    </>
  )
}

export default AIAgent


