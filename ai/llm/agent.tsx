'use server'
import { SynthType } from '@/constants/synth-type';
import { LLMException, SanitizationError } from '@/ai/llm/exception';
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
    const prompt = await createPrompt()
    const spec = await createSpec()
    const output = await callModel(prompt, spec, input)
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

async function createPrompt(): Promise<string> {
  var prompt = PROMPT_TEMPLATE;
  return prompt
}

async function createSpec(): Promise<string> {
  var spec = SERUM_SPEC;
  return spec
}

/*
async function loadSpecFile(): Promise<string> {
  //return await fs.readFile(process.cwd() + '/data/serum.yml', 'utf8')
  return SERUM_SPEC;
}*/

async function callModel(systemPrompt: string, synthSpec: string, userPrompt: string): Promise<string> {
  //const output =  await runAnthropic(prompt);
  //console.log(output);
  //return await fs.readFile(process.cwd() + '/ai/prompt/output_6.json', 'utf8')
  return await runAnthropic(systemPrompt, synthSpec, userPrompt);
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
