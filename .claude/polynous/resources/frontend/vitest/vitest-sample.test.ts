// vitestの動作確認用
import { describe, it, expect } from 'vitest';

describe('Vitestのインストール確認（TS）', () => {
  it('1 + 1 が 2 になることを確認する', () => {
    const sum: number = 1 + 1;
    expect(sum).toBe(2);
  });
});
