import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

// Mock URL.createObjectURL / revokeObjectURL cleanly for jsdom + vitest 5
vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:mock-preview-url');
vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});

// Mock window.scrollTo
window.scrollTo = vi.fn();
