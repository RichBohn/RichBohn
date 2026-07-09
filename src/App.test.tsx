import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from './App'

function renderApp(initialRoute = '/') {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <App />
    </MemoryRouter>,
  )
}

describe('SellMoreNow site', () => {
  it('renders the home hero headline', () => {
    renderApp()
    expect(
      screen.getByRole('heading', {
        name: /cut through 15,000 solutions/i,
      }),
    ).toBeInTheDocument()
  })

  it('renders audience doors on the home page', () => {
    renderApp()
    expect(screen.getByText(/I'm a software developer/i)).toBeInTheDocument()
    expect(screen.getByText(/I'm choosing a CRM/i)).toBeInTheDocument()
  })

  it('renders the CRM Stack page', () => {
    renderApp('/crm-stack')
    expect(screen.getByRole('heading', { name: /CRM Stack/i })).toBeInTheDocument()
    expect(screen.getByText(/CRM Core/i)).toBeInTheDocument()
  })

  it('renders a software snapshot page', () => {
    renderApp('/snapshot/hubspot-crm')
    expect(screen.getByRole('heading', { name: /HubSpot CRM/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Buy the Kindle review on Amazon/i })).toBeInTheDocument()
  })
})
