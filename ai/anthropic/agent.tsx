import Anthropic from '@anthropic-ai/sdk';
import { Messages, TextBlock } from '@anthropic-ai/sdk/resources';
import { LLMException } from '@/ai/llm/exception';

const anthropic = new Anthropic({
  apiKey: process.env['ANTHROPIC_API_KEY'], // This is the default and can be omitted
});
//client.beta.prompt_caching.messages.
export async function runAnthropic(systemPrompt: string, synthSpec: string, userPrompt: string) { //(input: string) {
  const message = await anthropic.messages.create({//beta.propmpt_caching.messages.create({
    // WHAT SHOULD MAX TOK BE
    max_tokens: 2048,
    system: [
      {
        type: "text",
        text: systemPrompt,
        //@ts-ignore
        //cache_control: {type: "ephemeral"}
      },
      {
        type: "text",
        text: `<synthesizer_spec>${synthSpec}</synthesizer_spec>`,
        //@ts-ignore
        //cache_control: {type: "ephemeral"}
      }
    ],
    messages: [{ role: 'user', content: `<sound_description>${userPrompt}</sound_description>` }],
    temperature: 1.0,
    model: process.env['ANTHROPIC_MODEL_NAME'] ?? "claude-3-5-sonnet-20240620"
  }, {headers: {'anthropic-beta': 'prompt-caching-2024-07-31'}}).catch(async (err) => {
    if (err instanceof Anthropic.APIError) {
      console.log(err.status); // 400
      console.log(err.name); // BadRequestError
      console.log(err.headers); // {server: 'nginx', ...}
      throw new LLMException(`Anthropic: ${err.message}`);
    } else {
      throw new LLMException(`Unexpected: ${err.message}`);
    }
  });

  //console.log(message.content);
  let block = message.content.at(0);
  //@ts-ignore
  return block.text;
}
