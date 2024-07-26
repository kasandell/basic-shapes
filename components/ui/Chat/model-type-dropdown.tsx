import { Description, Field, Label, Select } from '@headlessui/react'
import clsx from 'clsx'

export function ModelTypeDropdown() {
  return (
    <div className="w-full max-w-md px-4">
      <Field>
        <div className="relative">
          <Select
            className={clsx(
              'mt-3 block w-full appearance-none rounded-lg border-none bg-white/5 py-1.5 px-3 text-sm/6 text-white',
              'focus:outline-none data-[focus]:outline-2 data-[focus]:-outline-offset-2 data-[focus]:outline-white/25',
              // Make the text of each option black on Windows
              '*:text-black'
            )}
          >
            <option value="active">Serum</option>
            <option value="paused">Operator</option>
            <option value="delayed">Sylenth</option>
          </Select>
        </div>
      </Field>
    </div>
  );
}