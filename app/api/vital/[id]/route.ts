import { createClient } from '@/utils/supabase/server';
const fs = require("fs");
const path = require("path");
import { NextResponse, NextRequest } from 'next/server';
import { getSpecificGeneration, getUser } from '@/utils/supabase/queries';
import { SerumConfig } from '@/components/synths/serum/config';
import { translateSerumToVital } from '@/utils/synth/translate';
import { insertDownloadHistory } from '@/utils/supabase/admin';

export async function GET(request: NextRequest, {params}: {params: {id: string}}) {
  try {
    // todo: protect this, so can't be hit from client side. and also
    const { id } = params;
    const supabase = createClient();
    const [user, generation] = await Promise.all([
      getUser(supabase),
      getSpecificGeneration(supabase, id),
    ]);
    if (user) {
      try {
        let serumConfig: SerumConfig = JSON.parse(generation.output);
        let vital = translateSerumToVital(serumConfig);
        let filename = generation.prompt.replace(/[^a-zA-Z0-9]/g, '-') + `-${Date.now()}.vital`;
        await insertDownloadHistory(user, generation.public_id, 'SUCCESS');
        return new NextResponse(JSON.stringify(vital), {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
            'Content-Disposition': `attachment; filename=${filename}`,
          },
        });
      } catch (error) {
        await insertDownloadHistory(user, generation.public_id, 'FAILURE');
        console.error('Error downloading file:', error);
        return NextResponse.json({ error: 'Error downloading file' }, { status: 500 });
      }
    } else {
      return NextResponse.json({ error: 'Error downloading file' }, { status: 500 });
    }
  } catch (error) {
    console.error('Error downloading file:', error);
    return NextResponse.json({ error: 'Error downloading file' }, { status: 500 });
  }
}
