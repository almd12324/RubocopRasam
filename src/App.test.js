// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders RubocopRasam title', () => {
    render(<App />);
    const titleElement = screen.getByText(/RubocopRasam/i);
    expect(titleElement).toBeInTheDocument();
});
