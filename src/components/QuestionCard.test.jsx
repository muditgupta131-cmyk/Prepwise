import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import QuestionCard from './QuestionCard';

describe('QuestionCard', () => {
  it('calls onSelect when an option is clicked', async () => {
    const onSelect = vi.fn(); // a fake function that remembers how it was called
    const question = { question: 'Capital of France?', options: ['Paris', 'Rome'] };
    render(<QuestionCard question={question} number={1} total={1} onSelect={onSelect} />);

    await userEvent.click(screen.getByText('Paris'));
    expect(onSelect).toHaveBeenCalledWith('Paris');
  });
});
