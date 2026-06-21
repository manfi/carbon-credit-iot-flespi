// src/devices/__tests__/device.test.ts
import { describe, it, expect, beforeEach } from 'vitest';
import { prisma } from '../../db.js';
import { registerNewDevice } from '../index.js'; // Imports cleanly from your barrel file

describe('Device Management TDD Ingestion Pipeline', () => {

    // Wipe the database before each test run so we start fresh
    beforeEach(async () => {
        try {
            await prisma.device.deleteMany({});
        } catch (error) {
            console.error("Failed to clear device table before test:", error);
        }
    });

    it('should successfully register a brand new IoT device in core_metadata', async () => {
        // 1. Arrange: Define your input payload matching the schema fields exactly
        const newDevicePayload = {
            name: 'Smart Carbon Sensor v1',
            type: 'EMISSION_MONITOR'
        };

        // 2. Act: Call your actual service package function via the index export
        const createdDevice = await registerNewDevice(newDevicePayload);

        // 3. Assert: Verify the returned properties are correct
        expect(createdDevice).toHaveProperty('id'); // Confirms the UUID was auto-generated
        expect(createdDevice.name).toBe(newDevicePayload.name);
        expect(createdDevice.type).toBe(newDevicePayload.type);
        expect(createdDevice.createdAt).toBeInstanceOf(Date);

        // Verify the record actually landed inside the core_metadata database
        const savedDevice = await prisma.device.findUnique({
            where: { id: createdDevice.id } // replace 'newDevice' with whatever your registered device variable name is
        });
        expect(savedDevice).toBeDefined();
        expect(savedDevice?.name).toBe(newDevicePayload.name);
    });
});