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

  it('navigates 8-lesson roadmap, pitch rules, 9 pronunciation rules, and conversations', () => {
    act(() => {
      root.render(<App />);
    });

    const clickBtn = (text: string) => {
      const btn = Array.from(container.querySelectorAll('button')).find((b) =>
        b.textContent?.includes(text)
      );
      expect(btn, `Expected button containing "${text}"`).toBeTruthy();
      act(() => {
        btn!.click();
      });
    };

    clickBtn('Lộ trình 8 Bài');
    expect(container.textContent).toContain('Triết lý Thiên (ㆍ) · Địa (ㅡ) · Nhân (ㅣ)');
    expect(container.textContent).toContain('Bài 6: 9 Quy tắc phát âm & Biến âm cơ bản');

    clickBtn('6. Trọng âm Seoul');
    expect(container.textContent).toContain('4 Quy Tắc Trọng Âm Chuẩn Seoul');
    expect(container.textContent).toContain('가게');
    expect(container.textContent).toContain('꽃집');

    clickBtn('7. 9 Quy tắc biến âm');
    expect(container.textContent).toContain('9 Quy Tắc Phát Âm & Biến Âm Cơ Bản');
    expect(container.textContent).toContain('[추카]');
    expect(container.textContent).toContain('[가치]');

    clickBtn('8. Chào hỏi & Lớp học');
    expect(container.textContent).toContain('저는 투이예요.');
    expect(container.textContent).toContain('초급 1에서 만나요.');

    // Test interactive -예요 / -이에요 copula selector with batchim name 란
    const input = container.querySelector('input[aria-label="Nhập tên bằng Hangul"]') as HTMLInputElement;
    expect(input).toBeTruthy();
    clickBtn('란 · Lan');
    expect(container.textContent).toContain('저는 란이에요.');

    // Switch to Practice -> 9 Quy tắc biến âm
    clickBtn('Luyện Liên Tục');
    clickBtn('9 Quy tắc biến âm (Bài 6)');
    expect(container.textContent).toContain('Áp dụng Quy tắc phát âm Bài 6');
  });
});
