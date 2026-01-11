
'use client';

import { useEffect, useState } from 'react';
import * as fflate from 'fflate';

export function AssetLoader() {
  useEffect(() => {
    const loadAssets = async () => {
      let secureData = (window as any).GlynnsterSecure;
      
      if (!secureData || !secureData.token || !secureData.ticket) {
        await new Promise<void>(resolve => {
            const i = setInterval(() => {
                const s = (window as any).GlynnsterSecure;
                if (s && s.token && s.ticket) {
                    clearInterval(i);
                    resolve();
                }
            }, 50);
        });
        secureData = (window as any).GlynnsterSecure;
      }

      const { token, ticket } = secureData;

      try {
        const response = await fetch('/api/totallynotadrmthatdecryptsontheclientsidelolokbyeandpleasedonttryreverseengineerthisdanke', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ticket })
        });

        if (!response.ok) {
            console.error('Failed to load assets');
            return;
        }

        const encryptedBuffer = await response.arrayBuffer();
        const encryptedBytes = new Uint8Array(encryptedBuffer);

        const keyBytes = new Uint8Array(16);
        for (let i = 0; i < 16; i++) {
            keyBytes[i] = parseInt(token.substr(i * 2, 2), 16);
        }

        const iv = encryptedBytes.slice(0, 16);
        const data = encryptedBytes.slice(16);

        const key = await window.crypto.subtle.importKey(
          'raw',
          keyBytes,
          { name: 'AES-CTR' },
          false,
          ['decrypt']
        );

        const decryptedBuffer = await window.crypto.subtle.decrypt(
          {
            name: 'AES-CTR',
            counter: iv,
            length: 64,
          },
          key,
          data
        );

        const unzipData = new Uint8Array(decryptedBuffer);
        
        fflate.unzip(unzipData, (err, unzipped) => {
            if (err) {
                console.error("Unzip error", err);
                return;
            }

            const imageUrls: Record<string, string> = {};

            for (const [filename, fileData] of Object.entries(unzipped)) {
                if (filename.match(/\d+L\.jpg$/) && fileData.length > 0) {
                     const blob = new Blob([fileData], { type: 'image/jpeg' });
                     imageUrls[filename] = URL.createObjectURL(blob);
                }
            }

            (window as any).GlynnsterSecure.images = imageUrls;
            window.dispatchEvent(new Event('totallynotadrmthatdecryptsontheclientsidelolokbyeandpleasedonttryreverseengineerthisdanke-loaded'));
        });

      } catch (e) {
        console.error("Decryption failed", e);
      }
    };

    setTimeout(loadAssets, 0);
  }, []);

  return null;
}
