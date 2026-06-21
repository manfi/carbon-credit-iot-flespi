import { prisma } from '../db.js';

interface RegisterDeviceInput {
    name: string;
    type: string;
}

export async function registerNewDevice(data: RegisterDeviceInput) {
    return await prisma.device.create({
        data: {
            name: data.name,
            type: data.type
        }
    });
}