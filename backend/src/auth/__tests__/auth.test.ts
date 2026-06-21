import { describe, it, expect } from 'vitest';
import { validateEdgeToken } from '../index.js';

describe('Edge Authentication Suite', () => {
  it('should validate structural integrity of tokens', async () => {
    const isValid = await validateEdgeToken('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9');
    expect(isValid).toBe(true);
    const isInvalid = await validateEdgeToken('malicious-token');
    expect(isInvalid).toBe(false);
  });
});
