'use client';
import { useState } from 'react';
import { PromptForm } from './prompt-form';
import { SynthType } from '@/constants/synth-type';
import guardedRun from '@/ai/llm/guard';
import OscillatingWaveformAlwaysOn from '@/components/ui/OscillatingWaveform/oscillating-waveform-always-on';
import SerumInterface from '@/components/synths/serum/serum-interface';
import Button from '@/components/ui/Button';
import { DownloadSimple } from '@phosphor-icons/react/dist/ssr/DownloadSimple';
import { CaretDown } from '@phosphor-icons/react/dist/ssr/CaretDown';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../collapsible';
import { CaretUp } from '@phosphor-icons/react';

export function Chat() {
  const [input, setInput] = useState('');
  const [synth, setSynth] = useState(SynthType.Serum);
  const [isGenerating, setIsGenerating] = useState(false);
  const [output, setOutput] = useState(null);
  const [publicId, setPublicId] = useState(null);
  const [didError, setDidError] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const onSubmit = async () => {
    setOutput(null);
    setPublicId(null);
    setDidError(false);
    setIsOpen(false);
    setIsGenerating(true);
    try {
      // todo: need to obfuscate this to run on server
      const [llm, publicId] = await guardedRun(input, synth);
      // @ts-ignore
      setPublicId(publicId);
      // @ts-ignore
      setOutput(llm);
      setDidError(false);
      setIsOpen(true);
    } catch (error) {
      setDidError(true);
    }
    setIsGenerating(false);
  };

  return (
    <div className="pb-4">
      <PromptForm input={input} setInput={setInput} synth={synth} setSynth={setSynth} onSubmit={onSubmit} />
      {isGenerating ?
        <div className="py-8 w-full h-full flex items-center justify-center"><OscillatingWaveformAlwaysOn /></div> :
        <div></div>}
      {didError ? <div className="py-8 w-full h-full flex items-center justify-center">Something went wrong</div> :
        <div></div>}
      { /* @ts-ignore */}
      {output ? (
        <div className="flex items-center justify-center pt-8">
          <Collapsible
            open={isOpen}
            onOpenChange={setIsOpen}
            className="flex flex-col items-center justify-center w-full">
            <div className="flex items-center justify-center pt-8">
              <a href={`/api/vital/${publicId}/`}>
                <Button>
                  <DownloadSimple size={32} />
                  <span className="pl-2">
              Download Vital Approximation
              </span>
                </Button>
              </a>
            <div className="px-8">OR</div>
              <div>
              <CollapsibleTrigger>
                <Button className="bg-pink-500">
                  {isOpen ? <CaretDown size={32} /> : <CaretUp size={32} />}
                  <span className="pl-2 text-lg">
                    View Serum Configuration
                  </span>
                </Button>
              </CollapsibleTrigger>
              </div>
            </div>
            <CollapsibleContent className="w-full px-16 pt-8">
              <SerumInterface config={output} />
            </CollapsibleContent>
          </Collapsible>
        </div>
      ) : <div></div>}
    </div>
  );

}
