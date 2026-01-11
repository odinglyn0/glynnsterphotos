
import { decryptTokenFromTransport } from '@/lib/secure-generation';
import { createCipheriv, randomBytes } from 'crypto';
import fs from 'fs';
import path from 'path';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { ticket } = body;

        if (!ticket) {
            return NextResponse.json({ error: 'Missing ticket' }, { status: 400 });
        }

        const token = decryptTokenFromTransport(ticket);
        if (!token) {
            return NextResponse.json({ error: 'Invalid ticket' }, { status: 403 });
        }

        const zipPath = path.join(process.cwd(), 'images', 'i.zip');
        if (!fs.existsSync(zipPath)) {
            return NextResponse.json({ error: 'Assets not found' }, { status: 404 });
        }

        const zipData = fs.readFileSync(zipPath);

        const aesKey = Buffer.from(token, 'hex');
        const iv = randomBytes(16);
        const cipher = createCipheriv('aes-128-ctr', aesKey, iv);
        
        const encrypted = Buffer.concat([iv, cipher.update(zipData), cipher.final()]);

        return new NextResponse(encrypted, {
            headers: {
                'Content-Type': 'application/octet-stream',
            }
        });

    } catch (e) {
        console.error('Asset API Error', e);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
