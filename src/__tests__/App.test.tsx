import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';

vi.mock('../components/PdfPreviewPane', () => ({
  PdfPreviewPane: () => <div data-testid="pdf-preview-mock">Preview</div>,
}));

describe('App editor and language integration', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renders English by default and switches UI & CV labels to Spanish', () => {
    render(<App />);

    expect(screen.getByText('Harvard CV Builder')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'ES' }));
    expect(screen.getByText('Generador de CV Harvard')).toBeTruthy();
    expect(screen.getByText('Descargar PDF Completo')).toBeTruthy();
  });

  it('allows editing personal info and adding new education entries', () => {
    render(<App />);

    const fullNameInput = screen.getByLabelText('Full Name') as HTMLInputElement;
    fireEvent.change(fullNameInput, { target: { value: 'Elena Navarro' } });
    expect(fullNameInput.value).toBe('Elena Navarro');

    const addEduBtn = screen.getByRole('button', { name: /Add Education/i });
    fireEvent.click(addEduBtn);

    const institutionInputs = screen.getAllByLabelText('University / Institution');
    expect(institutionInputs).toHaveLength(2);
  });
});
