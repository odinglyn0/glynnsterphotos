'use client';

import { DataDomeComponent } from "@datadome/module-nextjs";

export function DataDomeProvider() {
  const clientSideKey = process.env.NEXT_PUBLIC_DATADOME_CLIENT_SIDE_KEY;

  if (!clientSideKey) {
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
