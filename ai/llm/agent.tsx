'use server'
import { SynthType } from '@/constants/synth-type';
import { LLMException, SanitizationError } from '@/ai/llm/exception';
import { promises as fs } from 'fs';
import { cache } from 'react';
import { SynthOutput } from '@/components/ui/Chat/synth-output';
import { SerumConfig } from '@/components/synths/serum/config';
import { runAnthropic } from '@/ai/anthropic/agent';
import * as process from 'node:process';
const camelcaseKeysDeep = require('camelcase-keys-deep');
var path = require('path');



export default async function run(input: string, synthType: SynthType) {
  "use server"
  try {
    console.log("running")
    console.log(process.cwd());
    await sanitize(input)
    await new Promise(f => setTimeout(f, 1));
    const prompt = await createPrompt(input)
    const output = await callModel(prompt)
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
  //var pth = path.resolve(path.join(process.cwd(), 'app/data/prompt.txt'));
  //var prompt = await fs.readFile(path.join(process.cwd(), 'data/prompt.txt'), 'utf8');
  var pth = new URL('../spec/prompt.txt', import.meta.url)
  console.log(pth.pathname)
  var resolved = pth.pathname//path.resolve(pth.pathname)//path.join(process.cwd(), pth.pathname))
  //console.log(resolved)
  var prompt = await fs.readFile(resolved, 'utf-8');
  const spec = await loadSpecFile();
  return prompt.replace('{user_input}', input).replace('{spec}', spec);
}

async function loadSpecFile(): Promise<string> {
  //var pth = path.resolve(path.join(process.cwd(), 'app/data/serum.yml'));
  var pth = new URL('../spec/serum.yml', import.meta.url)
  console.log(pth.pathname)
  var resolved = pth.pathname//path.resolve(pth.pathname);//path.join(process.cwd(), pth.pathname))
  console.log(resolved)
  return await fs.readFile(resolved, 'utf8');
  //return await fs.readFile(path.join(process.cwd(), '/data/serum.yml'), 'utf8')
}

async function callModel(prompt: string): Promise<string> {
  //return await fs.readFile(process.cwd() + '/data/output.json', 'utf8')
  return await runAnthropic(prompt);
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