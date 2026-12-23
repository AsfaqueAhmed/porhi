import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { describe, expect, it, vi } from 'vitest';
import { NotFoundException } from '@nestjs/common';
import { MediaPublicController } from './media-public.controller';

describe('MediaPublicController', () => {
  const controller = new MediaPublicController();

  it('serves files that exist in uploads', () => {
    let sentFile = '';
    const req = {
      params: ['interactive/five-kingdom-microscope-lab.html'],
      path: '/uploads/interactive/five-kingdom-microscope-lab.html',
    } as any;
    const res = {
      sendFile: vi.fn((file: string) => {
        sentFile = file;
      }),
    } as any;

    controller.serveFile(req, res);
    expect(res.sendFile).toHaveBeenCalled();
    expect(sentFile).toContain('five-kingdom-microscope-lab.html');
  });

  it('serves files requested via /interactive prefix', () => {
    let sentFile = '';
    const req = {
      params: ['mitosis-cell-division-lab.html'],
      path: '/interactive/mitosis-cell-division-lab.html',
      baseUrl: '/interactive',
    } as any;
    const res = {
      sendFile: vi.fn((file: string) => {
        sentFile = file;
      }),
    } as any;

    controller.serveFile(req, res);
    expect(res.sendFile).toHaveBeenCalled();
    expect(sentFile).toContain('mitosis-cell-division-lab.html');
  });

  it('falls back to prisma/sample-simulations if missing in uploads', () => {
    let sentFile = '';
    // Run from an empty folder: seeding copies the labs into the real uploads/
    const emptyDir = fs.mkdtempSync(path.join(os.tmpdir(), 'porhi-uploads-'));
    const cwd = vi.spyOn(process, 'cwd').mockReturnValue(emptyDir);
    const req = {
      params: ['interactive/chemical-bonding-simulator-lab.html'],
      path: '/uploads/interactive/chemical-bonding-simulator-lab.html',
    } as any;
    const res = {
      sendFile: vi.fn((file: string) => {
        sentFile = file;
      }),
    } as any;

    try {
      controller.serveFile(req, res);
    } finally {
      cwd.mockRestore();
      fs.rmdirSync(emptyDir);
    }
    expect(res.sendFile).toHaveBeenCalled();
    expect(sentFile).toContain('chemical-bonding-simulator-lab.html');
    expect(sentFile).toContain('sample-simulations');
  });

  it('throws NotFoundException on nonexistent file', () => {
    const req = {
      params: ['non-existent-lab-12345.html'],
      path: '/uploads/non-existent-lab-12345.html',
    } as any;
    const res = {
      sendFile: vi.fn(),
    } as any;

    expect(() => controller.serveFile(req, res)).toThrow(NotFoundException);
  });
});
