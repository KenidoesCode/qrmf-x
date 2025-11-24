import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import axios from 'axios';
import PayloadForm from '../components/PayloadForm';

jest.mock('axios');

describe('PayloadForm Component', () => {
  beforeEach(() => {
    axios.post.mockReset();
  });

  test('renders form inputs and submit button', () => {
    render(<PayloadForm />);
    expect(screen.getByLabelText(/from/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/to/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/chain/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/data/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/nonce/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /send transaction/i })).toBeInTheDocument();
  });

  test('validates inputs before submitting', async () => {
    render(<PayloadForm />);
    fireEvent.click(screen.getByRole('button', { name: /send transaction/i }));
    expect(await screen.findByText(/please fill all fields/i)).toBeInTheDocument();
  });

  test('submits form and shows success message', async () => {
    axios.post.mockResolvedValueOnce({ data: { success: true, result: { payload: {}, logs: [] } } });
    render(<PayloadForm />);

    fireEvent.change(screen.getByLabelText(/from/i), { target: { value: '0xTestFrom' } });
    fireEvent.change(screen.getByLabelText(/to/i), { target: { value: '0xTestTo' } });
    fireEvent.change(screen.getByLabelText(/chain/i), { target: { value: 'ethereum' } });
    fireEvent.change(screen.getByLabelText(/data/i), { target: { value: '0x1234' } });
    fireEvent.change(screen.getByLabelText(/nonce/i), { target: { value: '1' } });

    fireEvent.click(screen.getByRole('button', { name: /send transaction/i }));

    await waitFor(() => {
      expect(screen.getByText(/transaction sent successfully/i)).toBeInTheDocument();
    });
  });

  test('shows error message on API failure', async () => {
    axios.post.mockRejectedValueOnce({ response: { data: { error: 'Error occurred' } } });
    render(<PayloadForm />);

    fireEvent.change(screen.getByLabelText(/from/i), { target: { value: '0xTestFrom' } });
    fireEvent.change(screen.getByLabelText(/to/i), { target: { value: '0xTestTo' } });
    fireEvent.change(screen.getByLabelText(/chain/i), { target: { value: 'ethereum' } });
    fireEvent.change(screen.getByLabelText(/data/i), { target: { value: '0x1234' } });
    fireEvent.change(screen.getByLabelText(/nonce/i), { target: { value: '1' } });

    fireEvent.click(screen.getByRole('button', { name: /send transaction/i }));

    await waitFor(() => {
      expect(screen.getByText(/error occurred/i)).toBeInTheDocument();
    });
  });
});
