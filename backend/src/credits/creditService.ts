import { prisma } from '../db.js';

interface MintCreditInput {
  deviceId: string;
  amount: number;
}

export async function mintCarbonCredit(data: MintCreditInput) {
  // 1. Verify the device exists before allowing a credit asset to be minted
  const deviceExists = await prisma.device.findUnique({
    where: { id: data.deviceId }
  });

  if (!deviceExists) {
    throw new Error(`Cannot mint credit: Device with ID ${data.deviceId} does not exist.`);
  }

  // 2. Insert the credit transaction asset record cleanly into core_metadata
  return await prisma.credit.create({
    data: {
      amount: data.amount,
      status: 'AVAILABLE',
      deviceId: data.deviceId
    }
  });
}