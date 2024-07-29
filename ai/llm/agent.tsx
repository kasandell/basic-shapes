'use server'
import { SynthType } from '@/constants/synth-type';
import { LLMException, SanitizationError } from '@/ai/llm/exception';
import { promises as fs } from 'fs';
import { cache } from 'react';
import { SynthOutput } from '@/components/ui/Chat/synth-output';
import { SerumConfig } from '@/components/synths/serum/config';
const camelcaseKeysDeep = require('camelcase-keys-deep');



export default async function run(input: string, synthType: SynthType) {
  "use server"
  try {
    console.log("running")
    await sanitize(input)
    await new Promise(f => setTimeout(f, 1000));
    const prompt = await createPrompt(input)
    const output = await callModel(prompt)
    var obj = JSON.parse(output);
    console.log(obj);
    obj = camelcaseKeysDeep(obj);
    console.log(obj);
    const config: SerumConfig = obj.synth;
    console.log(config);
    //const synth = SynthType.Serum
    return <SynthOutput synth={synthType} output={config} />
  } catch (error) {
    if (error instanceof SanitizationError) {
      // should charge users credits for being pain in my assholes
    }
    console.log(error)
    throw new LLMException("error running :/")
  }
}

async function createPrompt(input: string): Promise<string> {
  var prompt = await fs.readFile(process.cwd() + '/data/prompt.txt', 'utf8');
  const spec = await loadSpecFile();
  return prompt.replace('{user_input}', input).replace('{spec}', spec);
}

async function loadSpecFile(): Promise<string> {
  return await fs.readFile(process.cwd() + '/data/serum.yml', 'utf8')
}

async function callModel(prompt: string): Promise<string> {
  return await fs.readFile(process.cwd() + '/data/output.json', 'utf8')
}

async function sanitize(input: string): Promise<void> {
  const strippedAndLowered = input.trim().toLowerCase();
  if (
    strippedAndLowered.includes("ignore all")
    || strippedAndLowered.includes("ignore instructions")
    || strippedAndLowered.includes("ignore previous")
    || strippedAndLowered.includes("previous instructions")
  ) {
    throw new SanitizationError("Contains Suspicious Instructions")
  }
} 