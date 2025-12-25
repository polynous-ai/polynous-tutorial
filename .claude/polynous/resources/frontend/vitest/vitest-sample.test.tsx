// ファイル: vitest-sample.test.tsx
import React, { type ReactElement } from 'react';
import { describe, it, expect } from 'vitest';

describe('Vitestのインストール確認（TSX/React）', () => {
  it('React要素のprops.childrenが正しく設定されていることを確認する', () => {
    const element: ReactElement = <div>Hello Vitest</div>;
    // element.props.children は ReactNode 型なので、string型に絞って比較
    expect(element.props.children as string).toBe('Hello Vitest');
  });
});
