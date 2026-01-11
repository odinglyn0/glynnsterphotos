
import { randomBytes, createCipheriv, createDecipheriv } from 'crypto';

export function generateSecureToken(): string {
  return randomBytes(16).toString('hex');
}

export function generateObfuscationKey(): string {
  return randomBytes(8).toString('hex');
}

export function xorCipher(text: string, key: string): string {
  let result = '';
  for (let i = 0; i < text.length; i++) {
    result += String.fromCharCode(text.charCodeAt(i) ^ key.charCodeAt(i % key.length));
  }
  return Buffer.from(result).toString('base64');
}

export function randomVarName(): string {
  return '_' + randomBytes(4).toString('hex');
}

const SERVER_SECRET = Buffer.from('91827364509182736450918273645091', 'hex');

const SERVER_KEY = createHash('sha256').update('GLYNNSTER_INTERNAL_SECRET_SALT_2025').digest();

import { createHash } from 'crypto';

export function encryptTokenForTransport(token: string): string {
    const iv = randomBytes(12);
    const cipher = createCipheriv('aes-256-gcm', SERVER_KEY, iv);
    const encrypted = Buffer.concat([cipher.update(token, 'utf8'), cipher.final()]);
    const tag = cipher.getAuthTag();
    return Buffer.concat([iv, tag, encrypted]).toString('base64');
}

export function decryptTokenFromTransport(transportToken: string): string | null {
    try {
        const buf = Buffer.from(transportToken, 'base64');
        const iv = buf.slice(0, 12);
        const tag = buf.slice(12, 28);
        const encrypted = buf.slice(28);
        
        const decipher = createDecipheriv('aes-256-gcm', SERVER_KEY, iv);
        decipher.setAuthTag(tag);
        const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]);
        return decrypted.toString('utf8');
    } catch (e) {
        return null;
    }
}
