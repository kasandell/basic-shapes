'use client'
import React from 'react';
import { SerumConfig } from '@/components/synths/serum/config';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import SerumOscPage from '@/components/synths/serum/serum-osc-page';
import SerumFxPage from '@/components/synths/serum/serum-fx-page';

type SerumProps = {
  config: SerumConfig
};
const SerumInterface: React.FC<SerumProps> = ({ config }: SerumProps) => {
  return (
    <div className="h-auto bg-black border border-white border-2 rounded-md p-4">
    <Tabs defaultValue="oscillators" className="w-">
      <TabsList>
        <TabsTrigger value="oscillators" className="uppercase">Osc</TabsTrigger>
        <TabsTrigger value="fx" className="uppercase">fx</TabsTrigger>
      </TabsList>
      <TabsContent value="oscillators"><SerumOscPage config={config}/></TabsContent>
      <TabsContent value="fx"><SerumFxPage config={config} /></TabsContent>
    </Tabs>
    </div>
  );
}

export default SerumInterface;
