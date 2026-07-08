import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renders the hero name', () => {
    render(<App />)
    expect(
      screen.getByRole('heading', { level: 1, name: /rich bohn/i }),
    ).toBeInTheDocument()
  })

  it('renders navigation links', () => {
    render(<App />)
    expect(screen.getByRole('link', { name: /projects/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /contact/i })).toBeInTheDocument()
  })

  it('renders all project cards', () => {
    render(<App />)
    expect(
      screen.getByRole('heading', { name: /realtime analytics dashboard/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /distributed task scheduler/i }),
    ).toBeInTheDocument()
  })

  it('submits the contact form and shows a success message', () => {
    render(<App />)
    fireEvent.change(screen.getByPlaceholderText(/you@example.com/i), {
      target: { value: 'test@example.com' },
    })
    fireEvent.change(screen.getByPlaceholderText(/tell me about your project/i), {
      target: { value: 'Hello there' },
    })
    fireEvent.click(screen.getByRole('button', { name: /send message/i }))
    expect(screen.getByRole('status')).toHaveTextContent(
      /your message has been sent/i,
    )
  })
})
