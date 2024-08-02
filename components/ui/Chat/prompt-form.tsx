'use client'

import * as React from 'react'
import Textarea from 'react-textarea-autosize'
import Button from '@/components/ui/Button/Button'
import { Waveform, WaveSine } from '@phosphor-icons/react'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger
} from '@/components/ui/Tooltip/tooltip'
import { useEnterSubmit } from '@/lib/hooks/use-enter-submit'
import { useRouter } from 'next/navigation'
import { ModelTypeDropdown } from './model-type-dropdown'
import { SynthType } from '@/constants/synth-type'
import GenerationCounter from '@/components/ui/GenerationCounter/generation-counter';

const placeholders = [
  "A gritty tech house bass like...",
  "Light, airy pads for chords..."
]

function choose(choices: any[]) {
  var index = Math.floor(Math.random() * choices.length);
  return choices[index];
}

export function PromptForm({
  input,
  setInput,
  synth,
  setSynth,
  onSubmit
}: {
  input: string,
  setInput: (value: string) => void,
  synth: SynthType
  setSynth: (value: SynthType) => void,
  onSubmit: () => void
}) {
  //const router = useRouter()
  const { formRef, onKeyDown } = useEnterSubmit()
  const inputRef = React.useRef<HTMLTextAreaElement>(null)
  //const [_, setMessages] = React.useState([]);

  React.useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [])

  return (
    <form
      ref={formRef}
      method="post"
      onSubmit={async (e: any) => {
        // prevent submission from rerendering page
        e.preventDefault()
        onSubmit()
      }}
    >
      <div className="relative flex flex-col max-h-60 mx-32 grow flex-col overflow-hidden bg-background px-32 sm:rounded-md sm:border sm:px-32">
        <div className="absolute left-0 top-[4px] sm:left-4">
          <ModelTypeDropdown value={synth} setValue={setSynth} options={SynthType}/>
        </div>
        <Textarea
          ref={inputRef}
          tabIndex={0}
          onKeyDown={onKeyDown}
          placeholder={choose(placeholders)}
          className="min-h-[60px] outline-none w-full resize-none bg-transparent py-[1.3rem] border-transparent focus:border-transparent focus:ring-0 focus-within:outline-none sm:text-sm"
          autoFocus
          spellCheck={false}
          autoComplete="off"
          autoCorrect="off"
          name="message"
          rows={1}
          value={input}
          onChange={e => setInput(e.target.value)}
        />
        <div className="absolute right-0 top-[13px] sm:right-4">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button type="submit" variant="slim" disabled={input === ''}>
                <WaveSine size={16} />
                <span className="sr-only">Generate Synth</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Generate Synth</TooltipContent>
          </Tooltip>
        </div>
      </div>
    </form>
  )
}
