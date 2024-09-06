"use client"
import { useState } from "react";
import { PromptForm } from "./prompt-form";
import { SynthType } from '@/constants/synth-type';
import guardedRun from '@/ai/llm/guard';
import OscillatingWaveformAlwaysOn from '@/components/ui/OscillatingWaveform/oscillating-waveform-always-on';
import SerumInterface from '@/components/synths/serum/serum-interface';
import Button from '@/components/ui/Button';
import { DownloadSimple } from '@phosphor-icons/react/dist/ssr/DownloadSimple';

export function Chat() {
  const [input, setInput] = useState("")
  const [synth, setSynth] = useState(SynthType.Serum)
  const [isGenerating, setIsGenerating] = useState(false);
  const [output, setOutput] = useState(null);
  const [publicId, setPublicId] = useState(null);
  const [didError, setDidError] = useState(false);
  const onSubmit = async () => {
    setOutput(null);
    setPublicId(null);
    setDidError(false);
    setIsGenerating(true);
    try {
      // todo: need to obfuscate this to run on server
      const [llm, publicId] = await guardedRun(input, synth);
      // @ts-ignore
      setPublicId(publicId);
      // @ts-ignore
      setOutput(llm)
      setDidError(false)
    } catch (error) {
      setDidError(true)
    }
    setIsGenerating(false);
  }

  return (
    <div className="">
      <PromptForm input={input} setInput={setInput} synth={synth} setSynth={setSynth} onSubmit={onSubmit}/>
      { isGenerating ? <div className="py-8 w-full h-full flex items-center justify-center"><OscillatingWaveformAlwaysOn /></div>: <div></div>}
      { didError ? <div className="py-8 w-full h-full flex items-center justify-center">Something went wrong</div> : <div></div>}
      { publicId ? (
        <div className="flex items-center justify-center pt-8">
          <a href={`/api/vital/${publicId}/`}>
            <Button>
              <DownloadSimple size={32} />
              <span className="pl-2">
              Download Vital Approximation
              </span>
            </Button>
          </a>
        </div>

      ): <div></div>}
      { /* @ts-ignore */}
      { output ? <div className="py-8"><SerumInterface config={output} /></div>: <div></div>}
    </div>
  )

}
