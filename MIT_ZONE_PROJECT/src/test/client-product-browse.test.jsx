import { describe, it, expect } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithApp } from './test-utils.jsx'

describe('client store: product browsing', () => {
  it('loads category products on iPhone page and navigates to product detail when a product is clicked', async () => {
    const user = userEvent.setup()
    renderWithApp('/iphone')

    const link = await waitFor(() =>
      screen.getByRole('link', { name: /MIT Zone Test Phone/i })
    )
    await user.click(link)

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /MIT Zone Test Phone/i })).toBeInTheDocument()
    })
    expect(screen.getByText(/Integration test product/i)).toBeInTheDocument()
  })

  it('opens product detail when visiting /product/:id directly', async () => {
    renderWithApp('/product/101')

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /MIT Zone Test Phone/i })).toBeInTheDocument()
    })
  })
})
