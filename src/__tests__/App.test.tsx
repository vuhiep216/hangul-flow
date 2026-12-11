// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';

vi.mock('virtual:pwa-register', () => ({
  registerSW: vi.fn(() => () => Promise.resolve()),
}));

import App from '../App';

describe('HangulFlow App UI integration', () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    const store = new Map<string, string>();
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      value: {
        getItem: (k: string) => store.get(k) ?? null,
        setItem: (k: string, v: string) => store.set(k, v),
        removeItem: (k: string) => store.delete(k),
        clear: () => store.clear(),
      },
    });
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it('renders Learn view, opens ㅎ detail modal, switches writing variants, and navigates to Write', () => {
    act(() => {
      root.render(<App />);
    });

    expect(container.textContent).toContain('Lộ Trình Học Bảng Chữ Cái Hangul');

    // Switch to Basic Consonants
    const buttons = Array.from(container.querySelectorAll('button'));
    const consBtn = buttons.find((b) => b.textContent?.includes('2. Phụ âm cơ bản'));
    expect(consBtn).toBeTruthy();
    act(() => {
      consBtn!.click();
    });

    // Click ㅎ card
    const cards = Array.from(container.querySelectorAll('[role="button"]'));
    const hieutCard = cards.find((c) => c.textContent?.includes('ㅎ'));
    expect(hieutCard).toBeTruthy();
    act(() => {
      (hieutCard as HTMLElement).click();
    });

    expect(container.textContent).toContain('히읗 (Hi-ưt)');
    expect(container.textContent).toContain('So sánh 4 kiểu chữ thực tế');

    // Switch to handwriting variant
    const modalButtons = Array.from(container.querySelectorAll('button'));
    const handBtn = modalButtons.find((b) =>
      b.textContent?.includes('Viết tay phổ biến (nét dọc trên)')
    );
    expect(handBtn).toBeTruthy();
    act(() => {
      handBtn!.click();
    });
    expect(container.textContent).toContain(
      'Đây là chữ gây bỡ ngỡ nhất cho người mới học'
    );

    // Jump to Write view from modal
    const goWriteBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Tập viết kiểu này ngay')
    );
    expect(goWriteBtn).toBeTruthy();
    act(() => {
      goWriteBtn!.click();
    });

    expect(container.textContent).toContain('Phòng Tập Viết Nét (Đánh Máy & Viết Tay)');
  });

  it('navigates across Syllable Lab, Practice, and Progress views', () => {
    act(() => {
      root.render(<App />);
    });

    const navButtons = () => Array.from(container.querySelectorAll('button'));

    // Syllable Lab
    const sylBtn = navButtons().find((b) => b.textContent?.includes('Ghép Vần'));
    expect(sylBtn).toBeTruthy();
    act(() => {
      sylBtn!.click();
    });
    expect(container.textContent).toContain('Phòng Ghép Vần & Khối Âm Tiết');
    expect(container.textContent).toContain('한');

    // Practice & answer 1 multiple-choice question
    const pracBtn = navButtons().find((b) => b.textContent?.includes('Luyện Liên Tục'));
    expect(pracBtn).toBeTruthy();
    act(() => {
      pracBtn!.click();
    });
    expect(container.textContent).toContain('Luyện Tập Liên Tục (SRS Thông Minh)');
    const optionButtons = Array.from(container.querySelectorAll('button')).filter(
      (b) => b.querySelector('span')?.textContent === '1'
    );
    if (optionButtons[0]) {
      act(() => {
        optionButtons[0].click();
      });
      expect(container.textContent).toContain('Câu tiếp theo');
    }

    // Progress
    const progBtn = navButtons().find((b) => b.textContent?.includes('Tiến Độ & Offline'));
    expect(progBtn).toBeTruthy();
    act(() => {
      progBtn!.click();
    });
    expect(container.textContent).toContain('Bản Đồ Thành Thạo 40 Chữ Cái Hangul');
    expect(container.textContent).toContain('Trên iPhone / iPad (Safari)');
  });
});
