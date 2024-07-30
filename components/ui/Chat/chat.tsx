"use client"
import { useState } from "react";
import { PromptForm } from "./prompt-form";
import { SynthType } from '@/constants/synth-type';
import { SynthOutput } from '@/components/ui/Chat/synth-output';
import run from '@/ai/llm/agent';
import LoadingDots from '@/components/ui/LoadingDots';
import guardedRun from '@/ai/llm/guard';
import path from 'path';

// force data to be available
export async function getStaticProps() {
  //const data = //getYamlData('data/config.yaml');
  path.resolve("data");
  return {
    props: {}
  };
}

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
      { isGenerating ? <LoadingDots />: <div></div>}
      { didError ? <div>Something went wrong</div> : <div></div>}
      { output ? output : <div></div>}
    </div>
  )

}