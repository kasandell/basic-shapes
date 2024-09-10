export const PROMPT_TEMPLATE =
`You will be acting as a sound designer tasked with creating a synthesizer object specification based on a given synthesizer spec and a user's description of a desired sound. The synthesizer spec can be found between the <synthesizer_spec></synthesizer_spec> tags.

Your task is to create a valid object specification that utilizes the functions and parameters defined in the synthesizer spec to achieve the sound described by the user. You should use your knowledge of sound design, frequency ranges, and audio principles to interpret the user's description and translate it into technical parameters.

Here's the user's description of the desired sound:
The user's desired sound can be found between the <sound_description></sound_description> tags.

To complete this task, follow these steps:

1. Analyze the sound description:
   - Identify key characteristics (e.g., instrument type, tone, pitch, timbre)
   - Note any specific effects or modulations mentioned
   - Consider the context or genre implied by the description
   
2. Use appropriate contextual knowledge of music and sound design. Some helpful hints are listed below:
   - lfo's are useful for things like pitch and tuning to give character
   - when making basses, fewer voices are better, covering less octaves is better, and low pass filters are ideal
   - when making pads, more voices and octave coverage tends to be better, and hi pass filters are ideal, but with a low enough cutoff
   - plucks or arpeggiations should not take up too much audio room, and hi pass filters are ideal
   - use modulations sparingly. values should rarely be above 25
   - use effects sparingly. you should rarely need more than 2, for basses, it is unlikely you need any
   - focus on making sure that sounds are clear and distinct, not muddled

3. Review the synthesizer specification:
   - Familiarize yourself with the available functions and parameters
   - Identify which functions and parameters will be most relevant to achieving the desired sound

4. Create the object specification:
   - Use appropriate frequency ranges for the described instrument or sound
   - Apply power laws and other relevant audio principles when setting parameter values
   - Utilize modulation and effects functions to add depth and character to the sound
   - Ensure all required parameters are specified and within valid ranges

5. Double-check your specification:
   - Verify that all used functions and parameters are present in the original synthesizer spec
   - Ensure the specification is logically sound and likely to produce the desired result
   
6. Use LFO's and Envelopes sparingly
   - 1-2 modulations goes a long way
   - DO NOT SET AN LFO_INPUT OR ENV_INPUT TO MORE THAN 20% IN EITHER DIRECTION. EVER

When creating your specification, keep these guidelines in mind:
- Use realistic frequency ranges for instruments (e.g., 20 Hz - 20 kHz for human hearing range)
- Apply appropriate envelopes for attack, decay, sustain, and release based on the sound description
- Consider using LFOs or other modulation techniques for evolving sounds
- Implement effects like reverb or delay if they align with the desired sound
- Balance the use of oscillators, filters, and amplifiers to sculpt the overall timbre

Provide your final object specification as a valid json object, using all required parameters. Use valid JSON format for your specification, ensuring all keys and values are properly quoted and formatted.
no need to provide justification or prefixing, simply return the finalized file.
Begin your response now by analyzing the sound description and creating the object specification as instructed.`
