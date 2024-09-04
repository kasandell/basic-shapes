"use client"
import { useState } from "react";
import { PromptForm } from "./prompt-form";
import { SynthType } from '@/constants/synth-type';
import { SynthOutput } from '@/components/ui/Chat/synth-output';
import run from '@/ai/llm/agent';
import LoadingDots from '@/components/ui/LoadingDots';
import guardedRun from '@/ai/llm/guard';
import GenerationCounter from '@/components/ui/GenerationCounter/generation-counter';
import OscillatingWaveformAlwaysOn from '@/components/ui/OscillatingWaveform/oscillating-waveform-always-on';

export function Chat() {
  const [input, setInput] = useState("")
  const [synth, setSynth] = useState(SynthType.Serum)
  const [isGenerating, setIsGenerating] = useState(false);
  const [output, setOutput] = useState(null);
  const [didError, setDidError] = useState(false);
  const onSubmit = async () => {
    setOutput(null);
    setDidError(false);
    setIsGenerating(true);
    try {
      // todo: need to obfuscate this to run on server
      const llm = await guardedRun(input, synth);
      console.log(llm);
      // @ts-ignore
      setOutput(llm)
      setDidError(false)
    } catch (error) {
      setDidError(true)
    }
    setIsGenerating(false);
  }

  //{ output ? <SynthOutput synth={synth} output={output} /> : <div></div>}
  return (
    <div className="">
      <PromptForm input={input} setInput={setInput} synth={synth} setSynth={setSynth} onSubmit={onSubmit}/>
      { isGenerating ? <div className="py-8 w-full h-full flex items-center justify-center"><OscillatingWaveformAlwaysOn /></div>: <div></div>}
      { didError ? <div className="py-8 w-full h-full flex items-center justify-center">Something went wrong</div> : <div></div>}
      { output ? <div className="py-8">{output}</div>: <div></div>}
    </div>
  )

}
