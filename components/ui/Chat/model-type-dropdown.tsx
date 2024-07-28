import { SynthType } from '@/constants/synth-type';
import { Description, Field, Label, Select } from '@headlessui/react'
import clsx from 'clsx'

export function ModelTypeDropdown({value, setValue, options}: {value: string, setValue: any, options: typeof SynthType}) {
  return (
    <div className="w-full h-full px-2">
      <Field>
        <div className="relative">
          <Select
            className={clsx(
              'mt-3 block w-full appearance-none rounded-lg border-none bg-white/5 py-1.5 px-6 text-sm/6 text-white',
              'focus:outline-none data-[focus]:outline-2 data-[focus]:-outline-offset-2 data-[focus]:outline-white/25',
              // Make the text of each option black on Windows
              '*:text-black'
            )}
            value={value}
            onChange={e => setValue(e.target.value)}
          >
            {Object.values(SynthType).map(o => (
              <option key={o} value={o}>{o}</option>
            ))}
          </Select>
        </div>
      </Field>
    </div>
  );
}