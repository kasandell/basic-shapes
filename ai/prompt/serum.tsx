export const SERUM_SPEC =
`components:
  schemas:
    synth:
      description: the wavetable synth object. note that nulling out any parameter is equivalent to turning it off. the only required param is osc_a
      params:
        osc_a:
          $ref: "#/components/schemas/oscillator"
          required: true
        osc_b:
          $ref: "#/components/schemas/oscillator"
          nullable: true
        sub:
          $ref: "#/components/schemas/sub"
          nullable: true
        noise:
          $ref: "#/components/schemas/noise"
          nullable: true
        filter:
          $ref: "#/components/schemas/filter"
          nullable: true
        env_1:
          $ref: "#/components/schemas/envelope"
          nullable: false
          description: Envelope 1. this specific envelope translates how a keypress affects the final output sound of the synth (plucky, sustained, etc)
        env_2:
          description: an arbitrary envelope that can be set if it is to be linked with other synth controls
          $ref: "#/components/schemas/envelope"
          nullable: true
        env_3:
          description: an arbitrary envelope that can be set if it is to be linked with other synth controls
          $ref: "#/components/schemas/envelope"
          nullable: true
        lfo_1:
          description: an arbitrary lfo that can be set if it is to be linked with other synth controls
          $ref: "#/components/schemas/lfo"
          nullable: true
        lfo_2:
          description: an arbitrary lfo that can be set if it is to be linked with other synth controls
          $ref: "#/components/schemas/lfo"
          nullable: true
        lfo_3:
          description: an arbitrary lfo that can be set if it is to be linked with other synth controls
          $ref: "#/components/schemas/lfo"
          nullable: true
        lfo_4:
          description: an arbitrary lfo that can be set if it is to be linked with other synth controls
          $ref: "#/components/schemas/lfo"
          nullable: true
        effects_rack:
          description: the effect rack for this synth
          $ref: "#/components/effect_rack"
          nullable: true
    oscillator:
      params:
        shape:
          description: the shape of the oscillator wave
          $ref: "#/components/schemas/oscillator_shape"
        unison:
          description: the number of unique voices to use with this oscillator (plays the waveform on several channels)
          $ref: "#/components/schemas/controllable_value"
          params:
            value:
              type: number
              format: integer
              min: 1
              max: 16
              default: 1
        detune:
          description: how different the unique voices of unison should be from eachother (more detune makes a more full sound)
          $ref: "#/components/schemas/controllable_value"
          params:
            value:
              type: number
              format: float
              min: 0
              max: 1
              default: 0.5
        blend:
          $ref: "#/components/schemas/controllable_value"
          description: how much the voices should be blended together
          params:
            value:
              $ref: "#/components/schemas/positive_percentage"
        phase:
          $ref: "#/components/schemas/controllable_value"
          params:
            value:
              $ref: "#/components/schemas/phase"
        rand:
          $ref: "#/components/schemas/controllable_value"
          description: the randomization of where to start the phase value
          params:
            value:
              $ref: "#/components/schemas/positive_percentage"
        # figure out how to represent wt position
        pan:
          $ref: "#/components/schemas/controllable_value"
          params:
            value:
              $ref: "#/components/schemas/pan"
        level:
          $ref: "#/components/schemas/controllable_value"
          description: the output level of this oscillator
          params:
            value:
              $ref: "#/components/schemas/positive_percentage"
        coarse:
          $ref: "#/components/schemas/controllable_value"
          description: the coarse tuning of this oscillator relative to the root note played
          params:
            value:
              $ref: "#/components/schemas/coarse_tuning"
        fine:
          $ref: "#/components/schemas/controllable_value"
          description: the fine tuning of this oscillator relative to the root note played. a value of 100 goes up 1 semitone, -100 down 1 semitone
          params:
            value:
              $ref: "#/components/schemas/positive_negative_percentage"
    sub:
      params:
        on:
          description: whether this sub is on. if off, no other params need to be set
          $ref: "#/components/schemas/on_off"
          default: true
        shape:
          description: the shape of the subwoofer wave
          $ref: "#/components/schemas/sub_shape"
        direct_out:
          description: whether to send the sub out without applying the filter or any additional effects
          $ref: "#/components/schemas/on_off"
        pan:
          $ref: "#/components/schemas/controllable_value"
          params:
            value:
              $ref: "#/components/schemas/pan"
        level:
          $ref: "#/components/schemas/controllable_value"
          description: the output level of this subwoofer
          params:
            value:
              $ref: "#/components/schemas/positive_percentage"
        octave:
          $ref: "#/components/schemas/controllable_value"
          description: the octave to play the subwoofer at relative to the triggered note
          params:
            value:
              type: number
              format: integer
              min: -4
              max: 4
              default: 0
    noise:
      params:
        direct_out:
          description: whether to send the noise out without applying the filter or any additional effects
          $ref: "#/components/schemas/on_off"
          default: false
        key_map:
          description: whether to change the noise pitch relative to the note that was triggered
          $ref: "#/components/schemas/on_off"
          default: false
        phase:
          # todo: why is this phase not in degrees
          description: the phase of the noise file to start playing at
          $ref: "#/components/schemas/controllable_value"
          params:
            value:
              type: integer
              min: 0
              max: 100
              default: 0
        rand:
          $ref: "#/components/schemas/controllable_value"
          description: the randomization of the start of the audio from the noise file
          params:
            value:
              $ref: "#/components/schemas/positive_percentage"
        pitch:
          $ref: "#/components/schemas/controllable_value"
          description: how much to modify the pitch of the noise file
          params:
            value:
              $ref: "#/components/schemas/positive_percentage"
              default: 50
        pan:
          $ref: "#/components/schemas/controllable_value"
          params:
            value:
              $ref: "#/components/schemas/pan"
        level:
          $ref: "#/components/schemas/controllable_value"
          description: the sound level of this noise
          params:
            value:
              $ref: "#/components/schemas/positive_percentage"
              default: 25
    filter:
      params:
        shape:
          description: which shape this filter should be
          $ref: "#/components/schemas/filter_shape"
          required: true
        filter_osc_a:
          description: whether to apply the filter to the output of oscillator A
          $ref: "#/components/schemas/on_off"
          default: true
        filter_osc_b:
          description: whether to apply the filter to the output of oscillator B
          $ref: "#/components/schemas/on_off"
          default: false
        filter_noise:
          description: whether to apply the filter to the output of the noise module
          $ref: "#/components/schemas/on_off"
          default: true
        filter_sub:
          description: whether to apply the filter to the output of the sub module
          $ref: "#/components/schemas/on_off"
          default: true
        cutoff:
          $ref: "#/components/schemas/controllable_value"
          description: the cutoff frequency to apply the filter at
          params:
            value:
              $ref: "#/components/schema/frequency"
              default: 440
        resonance:
          $ref: "#/components/schemas/controllable_value"
          description: the amount of resonance/feedback from the filter circuit
          params:
            value:
              $ref: "#/components/schemas/positive_percentage"
              default: 10
        pan:
          $ref: "#/components/schemas/controllable_value"
          params:
            value:
              $ref: "#/components/schemas/pan"
              default: 0
        drive:
          $ref: "#/components/schemas/controllable_value"
          description: the amount of gain to apply to the output
          params:
            value:
              $ref: "#/components/schemas/positive_percentage"
              default: 0
        mix:
          $ref: "#/components/schemas/controllable_value"
          description: how wet the sound should be (how much of the filter should be applied over the input)
          params:
            value:
              $ref: "#/components/schemas/positive_percentage"
              default: 100
    chorus:
      description: a chorus filter that copies the input sound several times with slightly altered pitch and timing to give a fuller sound. there are two sets of chorus voices
      params:
        order:
          $ref: "#/components/schemas/effect_rack_order"
        rate:
          $ref: "#/components/schemas/rate"
          default: 1_BAR
        delay_1:
          description: the delay for the first group of chorus voices
          $ref: "#/components/schemas/controllable_value"
          params:
            value:
              $ref: "#/components/schemas/time_ms"
              default: 5
              min: 0
              max: 20
        delay_2:
          description: the delay for the second group of chorus voices
          $ref: "#/components/schemas/controllable_value"
          params:
            value:
              $ref: "#/components/schemas/time_ms"
              default: 0
              min: 0
              max: 20
        depth:
          description: how much pitch warble occurs
          $ref: "#/components/schemas/controllable_value"
          params:
            value:
              $ref: "#/components/schemas/time_ms"
              default: 26
              min: 0
              max: 26
        feed:
          description: how much the voices feed back into the filter
          $ref: "#/components/schemas/controllable_value"
          params:
            value:
              $ref: "#/components/schemas/positive_percentage"
              default: 9
              min: 0
              max: 95
        filter:
          description: the filter to apply on the chorus effect
          type: object
          params:
            shape:
              $ref: "#/components/schemas/filter_shape"
              default: "LOW"
            cutoff:
              $ref: "#/components/schemas/controllable_value"
              params:
                value:
                  $ref: "#/components/schemas/frequency"
                  default: 1000
        mix:
          description: how much to mix the wet sound with the underlying dry signal
          $ref: "#/components/schemas/controllable_value"
          params:
            value:
              $ref: "#/components/schemas/positive_percentage"
              default: 50
    distortion:
      description: a distortion filter
      params:
        order:
          $ref: "#/components/schemas/effect_rack_order"
        type:
          $ref: "#/components/schemas/distortion_type"
        drive:
          description: the amount of distortion to apply
          $ref: "#/components/schemas/controllable_value"
          params:
            value:
              $ref: "#/components/schemas/positive_percentage"
              default: 25
        filter:
          description: the type of distortion filtering to apply
          type: string
          enum:
            - OFF
            - PRE
            - POST
          x-enumDescriptions:
            OFF - no filtering applied on top of the distortion
            PRE - apply filtering to the sound before the distortion
            POST - apply filtering after the distortion
        cutoff:
          $ref: "#/components/schemas/controllable_value"
          description: the cutoff frequency to apply the filter at
          params:
            value:
              $ref: "#/components/schema/frequency"
              default: 440
              min: 0
              max: 13290
        resonance:
          $ref: "#/components/schemas/controllable_value"
          description: the amount of resonance/feedback from the filter circuit
          params:
            value:
              type: number
              format: float
              min: 0.1
              max: 7.6
              default: 3
        mix:
          description: how much to mix the wet sound with the underlying dry signal
          $ref: "#/components/schemas/controllable_value"
          params:
            value:
              $ref: "#/components/schemas/positive_percentage"
              default: 100
    compressor:
      # TODO: add multiband settings
      description: an internal compressor filter
      type: object
      params:
        order:
          $ref: "#/components/schemas/effect_rack_order"
        type:
          $ref: "#/components/schemas/compressor_type"
        threshold:
          $ref: "#/components/schemas/controllable_value"
          description: the audio threshold to apply the compressor at. 0db is no compression
          params:
            value:
              $ref: "#/components/schema/relative_decibel"
              default: 440
        ratio:
          description: the compression ratio. each enum value is the numerator with an implied denominator of 1
          type: string
          enum: [1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2, 3, 4, 5, 6, 7, 8, 10, 16, 32]
        attack:
          $ref: "#/components/schemas/controllable_value"
          description: the attack time of the compression
          params:
            value:
              $ref: "#/components/schema/time_ms"
              default: 90
              min: 0
              max: 1000
        release:
          $ref: "#/components/schemas/controllable_value"
          description: the release time of the compression
          params:
            value:
              $ref: "#/components/schema/time_ms"
              default: 90
              min: 0
              max: 1000
        gain:
          $ref: "#/components/schemas/controllable_value"
          description: the decibel gain of the compressor
          params:
            value:
              $ref: "#/components/schema/decibel"
              default: 0
              min: 0
              max: 30
        mix:
          description: how much to mix the wet signal on top of the dry signal
          $ref: "#/components/schemas/controllable_value"
          params:
            value:
              $ref: "#/components/schemas/positive_percentage"
              default: 100

    delay:
      description: a delay effect
      type: object
      params:
        order:
          $ref: "#/components/schemas/effect_rack_order"
        type:
          $ref: "#/components/schemas/delay_type"
        left_tempo:
          $ref: "#/components/scheams/rate"
          default: 1_4
        right_tempo:
          $ref: "#/components/scheams/rate"
          default: 1_4
        cutoff:
          $ref: "#/components/schemas/controllable_value"
          description: the cutoff frequency to apply the filter at
          params:
            value:
              $ref: "#/components/schema/frequency"
              default: 440
              min: 0
              max: 13290
        resonance:
          $ref: "#/components/schemas/controllable_value"
          description: the amount of resonance/feedback from the filter circuit
          params:
            value:
              type: number
              format: float
              min: 0.1
              max: 7.6
              default: 3
        feedback:
          description: the feedback of the delay circuit
          $ref: "#/components/schemas/controllable_value"
          params:
            value:
              $ref: "#/components/schemas/positive_percentage"
              default: 0
        mix:
          description: how much to mix the wet signal on top of the dry signal
          $ref: "#/components/schemas/controllable_value"
          params:
            value:
              $ref: "#/components/schemas/positive_percentage"
              default: 30

    equalizer:
      description: an equalizer effect
      type: object
      params:
        order:
          $ref: "#/components/schemas/effect_rack_order"
        low_type:
          description: the equalizer type for the low end frequency eq
          $ref: "#/components/schemas/equalizer_type"
          default: SHELF
        low_cutoff:
          $ref: "#/components/schemas/controllable_value"
          description: the cutoff frequency to apply the low eq type at
          params:
            value:
              $ref: "#/components/schema/frequency"
              default: 210
              min: 22
              max: 20000
        low_resonance:
          $ref: "#/components/schemas/controllable_value"
          description: the resonance of the low eq filter
          params:
            value:
              $ref: "#/components/schema/positive_percentage"
              default: 60
        low_gain:
          $ref: "#/components/schemas/controllable_value"
          description: the gain of the low eq filter
          params:
            value:
              $ref: "#/components/schema/relative_decibel"
              default: 0
              min: -24
              max: 24
        high_type:
          description: the equalizer type for the low end frequency eq
          $ref: "#/components/schemas/equalizer_type"
          default: SHELF
        high_cutoff:
          $ref: "#/components/schemas/controllable_value"
          description: the cutoff frequency to apply the low eq type at
          params:
            value:
              $ref: "#/components/schema/frequency"
              default: 2040
              min: 22
              max: 20000
        high_resonance:
          $ref: "#/components/schemas/controllable_value"
          description: the resonance of the low eq filter
          params:
            value:
              $ref: "#/components/schema/positive_percentage"
              default: 60
        high_gain:
          $ref: "#/components/schemas/controllable_value"
          description: the gain of the low eq filter
          params:
            value:
              $ref: "#/components/schema/relative_decibel"
              default: 0
              min: -24
              max: 24
    phaser:
      description: a phaser object
      type: object
      params:
        order:
          $ref: "#/components/schemas/effect_rack_order"
        rate:
          $ref: "#/components/schemas/rate"
          description: The phaser rate. Values above 1/32 are cliped to 1/32
        depth:
          $ref: "#/components/schemas/controllable_value"
          description: the depth of the phaser effect
          params:
            value:
              $ref: "#/components/schema/positive_percentage"
              default: 50
        frequency:
          $ref: "#/components/schemas/controllable_value"
          description: the depth of the phaser effect
          params:
            value:
              $ref: "#/components/schema/frequency"
              default: 660
              min: 20
              max: 18000
        feedback:
          $ref: "#/components/schemas/controllable_value"
          description: the feedback of the phaser effect
          params:
            value:
              $ref: "#/components/schema/positive_percentage"
              default: 80
        phase:
          $ref: "#/components/schemas/controllable_value"
          description: the phase of the phaser oscillation
          params:
            value:
              $ref: "#/components/schema/phase"
              default: 180
        mix:
          $ref: "#/components/schemas/controllable_value"
          description: the mix of wet vs dry effect
          params:
            value:
              $ref: "#/components/schema/positive_percentage"
              default: 100
    flanger:
      description: a flanger object
      type: object
      params:
        order:
          $ref: "#/components/schemas/effect_rack_order"
        rate:
          $ref: "#/components/schemas/rate"
          description: The phaser rate. Values above 1/32 are cliped to 1/32
        depth:
          $ref: "#/components/schemas/controllable_value"
          description: the depth of the phaser effect
          params:
            value:
              $ref: "#/components/schema/positive_percentage"
              default: 50
        feedback:
          $ref: "#/components/schemas/controllable_value"
          description: the feedback of the flanger effect
          params:
            value:
              $ref: "#/components/schema/positive_percentage"
              default: 50
        phase:
          $ref: "#/components/schemas/controllable_value"
          description: the phase of the phaser oscillation
          params:
            value:
              $ref: "#/components/schema/phase"
              default: 180
        mix:
          $ref: "#/components/schemas/controllable_value"
          description: the mix of wet vs dry effect
          params:
            value:
              $ref: "#/components/schema/positive_percentage"
              default: 100
    reverb:
      description: a reverb effect
      type: object
      params:
        order:
          $ref: "#/components/schemas/effect_rack_order"
        type:
          $ref: "#/components/schemas/reverb_type"
          default: "PLATE"
          description: The reverb algorithm to use. do not use HALL it is unsupported
        size:
          $ref: "#/components/schemas/controllable_value"
          description: the size of the reverb effect
          params:
            value:
              $ref: "#/components/schema/positive_percentage"
              default: 50
        pre_delay:
          $ref: "#/components/schemas/controllable_value"
          description: how long to wait before applying the reverb. no effect if reverb_type is HALL
          params:
            value:
              $ref: "#/components/schema/time_ms"
              default: 65
              min: 0
              max: 250
        decay:
          $ref: "#/components/schemas/controllable_value"
          description: the decay of the reverb. no effect if reverb type is PLATE
          params:
            value:
              $ref: "#/components/schema/time_ms"
              default: 6500
              min: 800
              max: 12000
        low_cut:
          $ref: "#/components/schemas/controllable_value"
          description: the low cut of the reverb effect
          params:
            value:
              $ref: "#/components/schema/positive_percentage"
              default: 50
        high_cut:
          $ref: "#/components/schemas/controllable_value"
          description: the high cut of the reverb effect
          params:
            value:
              $ref: "#/components/schema/positive_percentage"
              default: 50
        damp:
          $ref: "#/components/schemas/controllable_value"
          description: additional high frequency cut for the reverb. no effect if reverb type is PLATE
          params:
            value:
              $ref: "#/components/schema/positive_percentage"
              default: 50
        width:
          $ref: "#/components/schemas/controllable_value"
          description: additional high frequency cut for the reverb. no effect if reverb type is PLATE
          params:
            value:
              $ref: "#/components/schema/positive_percentage"
              default: 50
        spin_rate:
          $ref: "#/components/schemas/controllable_value"
          description: the spin rate of the reverb. no effect if reverb type is HALL
          params:
            value:
              $ref: "#/components/schema/positive_percentage"
              default: 50
        spin_depth:
          $ref: "#/components/schemas/controllable_value"
          description: the spin depth of the reverb. no effect if reverb type is HALL
          params:
            value:
              $ref: "#/components/schema/positive_percentage"
              default: 50
        mix:
          $ref: "#/components/schemas/controllable_value"
          description: the wet mix of the effect
          params:
            value:
              $ref: "#/components/schema/positive_percentage"
              default: 50
    effect_rack:
      description: the effect rack of the synth, order of elements matters, where the first element processes the signal first, then the second. the order parameter should be set on each object to be used, in strictly increasing order of which the filter should be applied (0 based).
      # TODO: filter flanger phaser reverb
      type: object
      params:
        chorus:
          $ref: "#/components/schemas/chorus"
          nullable: true
        distortion:
          $ref: "#/components/schemas/distortion"
          nullable: true
        compressor:
          $ref: "#/components/schemas/compressor"
          nullable: true
        delay:
          $ref: "#/components/schemas/delay"
          nullable: true
        equalizer:
          $ref: "#/components/schemas/equalizer"
          nullable: true
        phaser:
          $ref: "#/components/schemas/phaser"
          nullable: true
        flanger:
          $ref: "#/components/schemas/phaser"
          nullable: true
        reverb:
          $ref: "#/components/schemas/reverb"
          nullable: true
    envelope:
      description: an envelope function, which is triggered on every note input to the synth. can be used to control other synth parameters dynamically
      params:
        attack:
          description: The time until the envelope reaches full value
          $ref: "#/components/schemas/time_ms"
          default: 0.5
        hold:
          description: The time to hold this envelope
          $ref: "#/components/schemas/time_ms"
          default: 0.0
        decay:
          description: The time until the envelope reaches its sustain value
          $ref: "#/components/schemas/time_ms"
          default: 1000 # 1 second
        sustain:
          description: The relative decibel amount to sustain at
          $ref: "#/components/schemas/positive_percentage"
          # TODO: this is only relative decibel on env 1, the rest are percentages
          default: 100
        release:
          description: The time until the envelope is fully decayed to 0 after release
          $ref: "#/components/schemas/time_ms"
          default: 15
    lfo:
      description: a low frequency oscillating sine wave, whose value can be used to control other synth parameters dynamically
      params:
        rate:
          $ref: "#/components/schemas/rate"
        mode:
          description: the mode of the LFO
          type: string
          default: TRIG
          enum:
            - OFF
            - ENV
            - TRIG
          x-enumDescriptions:
            OFF - the lfo oscillates continuously forever, regardless of notes triggering
            ENV - the lfo oscillates once when a new note is triggered, and acts as an envelope
            TRIG - the lfo restarts every time a note is triggered, but oscillates continuously until the note is finished
        shape:
          $ref: "#/components/schemas/lfo_shape"
    lfo_input:
      description: a modulation for a given control based on an LFO. LFO represents how much of the input control the lfo takes up
      params:
        lfo:
          description: which lfo on the synth to map to this parameter
          type: string
          enum:
            - LFO_1
            - LFO_2
        amount:
          description: the percentage of the input range to use. negative percentage will trigger the lfo backwards through input space. the lfo will move through the input space until it reaches the static value defined for the given control
          $ref: "#/components/schemas/positive_negative_modulation"
    envelope_input:
      description: a modulation for a given control based on an envelope. envelope range represents how much of the input control the envelope takes up
      params:
        envelope:
          description: which envelope on the synth to map to this parameter
          type: string
          enum:
            - ENV_1
            - ENV_2
            - ENV_3
        amount:
          description: the percentage of the input range to use. negative percentage will trigger the envelope backwards through input space. the envelope will move through the input space until it reaches the static value defined for the given control
          $ref: "#/components/schemas/positive_negative_modulation"
    controllable_value:
      description: a controllable value that has a set value, and a possible modulation through an envelope OR low frequency oscillator. DO NOT SET BOTH. inhereting objects will override the value and description for what they control
      type: object
      params:
        value:
          type: number
        env_mod:
          $ref: "#/components/schemas/envelope_input"
          nullable: true
        lfo_mod:
          $ref: "#/components/schemas/lfo_input"
          nullable: true
    on_off:
      description: a boolean toggle representing if an element is on or off
      type: boolean
      default: false
    positive_percentage:
      description: a percentage value
      type: integer
      min: 0
      max: 100
    positive_negative_percentage:
      description: a percentage value that can be positive or negative (negative inverts the effect)
      type: integer
      min: -100
      max: 100
    positive_negative_modulation:
      description: a percentage value that can be positive or negative (negative inverts the effect)
      type: integer
      min: -20
      max: 20
    coarse_tuning:
      description: a float value representing a smooth distribution over semitones from the root note to change the tuning by. note 12 semitones in an octave
      type: number
      format: float
      min: -64
      max: 64
    frequency:
      description: the frequency in Hz
      type: number
      format: float
      min: 8
      max: 22090
    time_ms:
      description: a time value in milliseconds
      type: number
      format: float
      min: 0
      max: 32000
    phase:
      description: the phase of the wave to start in (180 starts in the middle of the waveform)
      type: integer
      min: 0
      max: 360
      default: 0
    decibel:
      type: number
      format: float
      min: -140
      max: 32
      default: 0
    relative_decibel:
      description: relative decibel amount
      type: number
      format: float
      min: -140
      max: 0
      default: 0
    pan:
      description: pan audio left to right (-50 is full left, 50 is full right, 0 is in the middle)
      type: integer
      min: -50
      max: 50
      default: 0
    rate:
      description: a rate at which something occurs, in terms of musical timing
      type: string
      enum:
        - 32_BAR
        - 16_BAR
        - 8_BAR
        - 4_BAR
        - 2_BAR
        - 1_BAR
        - 1_2
        - 1_4
        - 1_8
        - 1_16
        - 1_32
        - 1_64
        - 1_128
        - 1_256
      x-enumDescriptions:
        32_BAR - oscillates one cycle every 32 bars
        16_BAR - oscillates one cycle every 16 bars
        8_BAR - oscillates one cycle every 8 bars
        4_BAR - oscillates one cycle every 4 bars
        2_BAR - oscillates one cycle every 2 bars
        1_BAR - oscillates one cycle every 1 bar
        1_2 - half note oscillation
        1_4 - quarter note oscillation
        1_8 - eighth note oscillation
        1_16 - sixteenth note oscillation
        1_32 - 1/32 note oscillation
        1_64 - 1/64 note oscillation
        1_128 - 1/128 note oscillation
        1_256 - 1/256 note oscillation
    sub_shape:
      description: the shape of the underlying sub wave
      type: string
      enum:
        - SINE
        - ROUND_RECTANGLE
        - TRIANGLE
        - SQUARE
        - PULSE
        - SAW
      x-enumDescriptions:
        SINE: a sine wave that will produce smooth and clean outputs
        ROUND_RECTANGLE: a mix between a sine and a  square wave
        TRIANGLE: waves are a compromise between the pulse waveforms's computery timbre with the smoothness of the sine. Triangle waveforms are the smoothest one can get while preserving the computery nature. The next waveforms will have a perceived "edge" to them, in the form of buzziness or upper-frequency sizzle, because their waveform involves a sharp slope (or no slope) to the other vertical half of the audio track.
        SQUARE: make "beepy" and "boopy" computery noises but generally lack fuzz like the triangle. Squares are a step away from smoothness and more toward buzziness. Square waveforms drone at low frequencies, and by the nature of their upper and lower envelopes are the loudest waveform.
        PULSE: have a slight tinny quality at the higher frequencies. At lower frequencies, they buzz and drone. They are like square waves, except that the balance of staying on one vertical half vs staying on the other vertical half can be uneven.
        SAW: buzziest sounding of them all, sounding even harsher than a square wave, and that’s because it’s the richest in terms of harmonics.
    oscillator_shape:
      description: the shape of the underlying oscillator wave
      type: string
      enum:
        - SINE
        - TRIANGLE
        - SQUARE
        - PULSE
        - SAW
        - BASIC_MINI
      x-enumDescriptions:
        SINE - a sine wave that will produce smooth and clean outputs
        TRIANGLE - waves are a compromise between the pulse waveforms's computery timbre with the smoothness of the sine. Triangle waveforms are the smoothest one can get while preserving the computery nature. The next waveforms will have a perceived "edge" to them, in the form of buzziness or upper-frequency sizzle, because their waveform involves a sharp slope (or no slope) to the other vertical half of the audio track.
        SQUARE -  make "beepy" and "boopy" computery noises but generally lack fuzz like the triangle. Squares are a step away from smoothness and more toward buzziness. Square waveforms drone at low frequencies, and by the nature of their upper and lower envelopes are the loudest waveform.
        PULSE - have a slight tinny quality at the higher frequencies. At lower frequencies, they buzz and drone. They are like square waves, except that the balance of staying on one vertical half vs staying on the other vertical half can be uneven.
        SAW - buzziest sounding of them all, sounding even harsher than a square wave, and that’s because it’s the richest in terms of harmonics.
        BASIC_MINI - modeled after the moog synthesizer, this waveform is shaped similar to a logarithm and produces a very full, soft sound good for pads and leads
    lfo_shape:
      description: the shape of the underlying lfo wave
      type: string
      enum:
        - SINE
        - TRIANGLE
        - SAW_UP
        - SAW_DOWN
        - SQUARE
      x-enumDescriptions:
        SINE - the lfo will oscillate through a smooth sine wave
        TRIANGLE - the lfo will oscillate to a sharp peak and back down
        SAW_UP - the lfo will rise up to a maximum value and then clip down to 0
        SAW_DOWN - the lfo will fall to 0 and then clip back to its maximum value
        SQUARE - the lfo will sharply clip from 1 to 0
    effect_rack_order:
      description: the 0 based order in which to apply a certain effect in the effects rack. no duplicates, strictly increasing.
      type: integer
      min: 0
      max: 9
    distortion_type:
      description: the type of distortion filter
      type: string
      enum:
        - SOFT_CLIP
        - HARD_CLIP
        - LINEAR_FOLD
        - SINE_FOLD
        - DOWN_SAMPLE
      x-enumDescriptions:
        SOFT_CLIP - TODO
        HARD_CLIP - TODO
        LINEAR_FOLD - TODO
        SINE_FOLD - TODO
        DOWN_SAMPLE - TODO
    compressor_type:
      description: the type of compressor
      type: string
      enum:
        - SINGLE_BAND
        - MULTI_BAND
      x-enumDescriptions:
        SINGLE_BAND - TODO
        MULTI_BAND - TODO
    delay_type:
      description: the type of delay
      type: string
      enum:
        - NORMAL
        - PING_PONG
        - TAP_DELAY
      x-enumDescriptions:
        NORMAL - a standard diminishing delay
        PING_PONG - the delay of L and R feed into eachother, causing sound to alternate from left to right side
        TAP_DELAY - both delays are put in mono, in series - the L signal fires once with no feedback (tap) followed by the R signal operating as a typical delay
    filter_shape:
      description: the shape of the filter cutoff
      type: string
      enum:
        - LOW
        - HIGH
      x-enumDescriptions:
        LOW - a low pass filter to cut out high end frequencies
        HIGH - a high pass filter to cut out low end frequencies
    equalizer_type:
      description: the shape of the equalizer for a given spectrum
      type: string
      enum:
        - SHELF
        - PASS
      x-enumDescriptions:
        SHELF - a shelf filter that boosts frequencies above or below the specified frequency
        PASS - a high or low pass filter that cuts off frequencies above or below the specified frequency
  reverb_type:
    description: the type of reverb
    type: string
    enum:
      - PLATE
      - HALL
    x-enumDescriptions:
      PLATE - plate reverb
      HALL - hall reverb
`
