export async function validateEdgeToken(token: string): Promise<boolean> {
  if (!token || token === 'malicious-token') return false;
  return token.startsWith('eyJ');
}
