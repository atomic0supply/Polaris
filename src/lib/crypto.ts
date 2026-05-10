// crypto.ts
export const generateEntanglementHash = async (data: string): Promise<string> => {
  const hashBuffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(data));
  return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
};

export class QuantumEncryption {
  static async encrypt(data: string, key: string): Promise<string> {
    const encoder = new TextEncoder();
    const cryptoKey = await crypto.subtle.importKey(
      'raw',
      encoder.encode(key),
      'AES-GCM',
      true,
      ['encrypt', 'decrypt']
    );
    
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encrypted = await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv },
      cryptoKey,
      encoder.encode(data)
    );
    
    return `${Array.from(iv).join('.')}|${btoa(String.fromCharCode(...new Uint8Array(encrypted)))}`;
  }

  static async decrypt(encrypted: string, key: string): Promise<string> {
    const [ivStr, data] = encrypted.split('|');
    const iv = new Uint8Array(ivStr.split('.').map(Number));
    
    const cryptoKey = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(key),
      'AES-GCM',
      true,
      ['decrypt']
    );
    
    const decrypted = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv },
      cryptoKey,
      Uint8Array.from(atob(data), c => c.charCodeAt(0))
    );
    
    return new TextDecoder().decode(decrypted);
  }
}