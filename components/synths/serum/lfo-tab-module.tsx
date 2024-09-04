import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { EnvelopeConfig, LFOConfig } from '@/components/synths/serum/config';
import React from 'react';
import EnvelopeModule from "./envelope-module";
import LfoModule from '@/components/synths/serum/lfo-module';
import LFOModule from '@/components/synths/serum/lfo-module';

type LfoTabProps = {
  lfo1: LFOConfig | null
  lfo2: LFOConfig | null
  lfo3: LFOConfig | null
  lfo4: LFOConfig | null
}

const LfoTabModule: React.FC<LfoTabProps> = ({lfo1, lfo2, lfo3, lfo4}: LfoTabProps) =>  {

  return (
    <Tabs defaultValue="lfo1" className="w-[400px]">
      <TabsList>
        <TabsTrigger value="lfo1" className="uppercase">Lfo 1</TabsTrigger>
        <TabsTrigger value="lfo2" className="uppercase">Lfo 2</TabsTrigger>
        <TabsTrigger value="lfo3" className="uppercase">Lfo 3</TabsTrigger>
        <TabsTrigger value="lfo4" className="uppercase">Lfo 4</TabsTrigger>
      </TabsList>
      <TabsContent value="lfo1"><LFOModule title="Lfo 1" config={lfo1 ?? null} /></TabsContent>
      <TabsContent value="lfo2"><LFOModule title="Lfo 2" config={lfo2 ?? null} /></TabsContent>
      <TabsContent value="lfo3"><LFOModule title="Lfo 3" config={lfo3 ?? null} /></TabsContent>
      <TabsContent value="lfo4"><LFOModule title="Lfo 4" config={lfo4 ?? null} /></TabsContent>
    </Tabs>
  );
};

export default LfoTabModule;
