import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { EnvelopeConfig } from '@/components/synths/serum/config';
import React from 'react';
import EnvelopeModule from "./envelope-module";

type EnvelopeTabProps = {
  env1: EnvelopeConfig | null
  env2: EnvelopeConfig | null
  env3: EnvelopeConfig | null
}

const EnvelopeTabModule: React.FC<EnvelopeTabProps> = ({env1, env2, env3}: EnvelopeTabProps) =>  {
  return (
    <Tabs defaultValue="env1" className="w-[400px]">
      <TabsList>
        <TabsTrigger value="env1" className="uppercase">Env 1</TabsTrigger>
        <TabsTrigger value="env2" className="uppercase">Env 2</TabsTrigger>
        <TabsTrigger value="env3" className="uppercase">Env 3</TabsTrigger>
      </TabsList>
      <TabsContent value="env1"><EnvelopeModule title="Env 1" config={env1} /></TabsContent>
      <TabsContent value="env2"><EnvelopeModule title="Env 2" config={env2} /></TabsContent>
      <TabsContent value="env3"><EnvelopeModule title="Env 3" config={env3} /></TabsContent>
    </Tabs>
  );
};

export default EnvelopeTabModule;
