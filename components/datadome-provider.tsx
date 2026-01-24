'use client';

import { DataDomeComponent } from "@datadome/module-nextjs";

export function DataDomeProvider() {
  const isEnabled = process.env.NEXT_PUBLIC_DATADOME_ENABLED === 'true';
  const clientSideKey = process.env.NEXT_PUBLIC_DATADOME_CLIENT_SIDE_KEY;

  if (!isEnabled || !clientSideKey) {
    return null;
  }

  return (
    <DataDomeComponent 
      clientSideKey={clientSideKey} 
      options={{}} 
      tagsUrl="https://dd.odinglynn.com/tags.js" 
    />
  );
}
