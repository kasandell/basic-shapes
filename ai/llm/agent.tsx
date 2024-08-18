'use server'
import { SynthType } from '@/constants/synth-type';
import { LLMException, SanitizationError } from '@/ai/llm/exception';
import { promises as fs } from 'fs';
import { cache } from 'react';
import { SynthOutput } from '@/components/ui/Chat/synth-output';
import { SerumConfig } from '@/components/synths/serum/config';
import { runAnthropic } from '@/ai/anthropic/agent';
import { SERUM_SPEC } from '@/ai/prompt/serum';
import { PROMPT_TEMPLATE } from '@/ai/prompt/prompt';
const camelcaseKeysDeep = require('camelcase-keys-deep');



export default async function run(input: string, synthType: SynthType) {
  "use server"
  try {
    input = input.trim();
    console.log("running")
    await sanitize(input)
    await new Promise(f => setTimeout(f, 1));
    const prompt = await createPrompt(input)
    const output = await callModel(prompt)
    console.log(output);
    var obj = JSON.parse(output);
    obj = camelcaseKeysDeep(obj);
    // handle if not in synth key
    const config: SerumConfig = 'synth' in obj ? obj.synth : obj;
    return {output: config, component: <SynthOutput synth={synthType} output={config} />}
  } catch (error) {
    console.log(error)
    if (error instanceof SanitizationError) {
      // should charge users credits for being pain in my assholes
      throw error;
    }
    throw new LLMException("error running :/")
  }
}

async function createPrompt(input: string): Promise<string> {
  var prompt = PROMPT_TEMPLATE;
  //await fs.readFile(process.cwd() + '/data/prompt.txt', 'utf8');
  const spec = await loadSpecFile();
  return prompt.replace('{{user_input}}', input).replace('{{spec}}', spec);
}

async function loadSpecFile(): Promise<string> {
  //return await fs.readFile(process.cwd() + '/data/serum.yml', 'utf8')
  return SERUM_SPEC;
}

async function callModel(prompt: string): Promise<string> {
  //const output =  await runAnthropic(prompt);
  //console.log(output);
  return await fs.readFile(process.cwd() + '/ai/prompt/output_6.json', 'utf8')
  //return await runAnthropic(prompt);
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