// src/credits/__tests__/credit.test.ts
import { describe, it, expect, beforeEach } from 'vitest';
import { prisma } from '../../db.js';
import { mintCarbonCredit } from '../index.js'; // 👈 Import mintCarbonCredit here

describe('Carbon Credit Engine TDD Suite', () => {

  beforeEach(async () => {
    try {
      await prisma.credit.deleteMany({});
      await prisma.device.deleteMany({});
    } catch (error) {
      console.error("Failed to clear credit/device workspace tables:", error);
    }
  });

  it('should cleanly execute credit allocation logic', async () => {
    // 1. Arrange: Register an active IoT device first
    const testDevice = await prisma.device.create({
      data: {
        name: 'Solar Panel Array Alpha',
        type: 'RENEWABLE_INVERTER'
      }
    });

    const creditPayload = {
      deviceId: testDevice.id,
      amount: 1.0
    };

    // 2. Act: Execute your minting logic
    const mintedAsset = await mintCarbonCredit(creditPayload);

    // 3. Assert: Verify everything hit the ledger perfectly
    expect(mintedAsset).toBeDefined();
    expect(mintedAsset.amount).toBe(1.0);
    expect(mintedAsset.status).toBe('AVAILABLE');
    expect(mintedAsset.deviceId).toBe(testDevice.id);

    const creditCount = await prisma.credit.count();
    expect(creditCount).toBe(1);
  });
});