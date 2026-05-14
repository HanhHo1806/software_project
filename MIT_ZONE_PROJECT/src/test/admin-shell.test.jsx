import { describe, it, expect } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithApp } from './test-utils.jsx'

describe('admin shell', () => {
  it('shows dashboard on /admin/dashboard', async () => {
    renderWithApp('/admin/dashboard')
    const main = await screen.findByRole('main')
    expect(within(main).getByText('Dashboard')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Dashboard/i })).toBeInTheDocument()
  })

  it('navigates between dashboard and categories via sidebar', async () => {
    const user = userEvent.setup()
    renderWithApp('/admin/dashboard')

    const main = await screen.findByRole('main')
    expect(within(main).getByText('Dashboard')).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /Categories/i }))
    await waitFor(() => {
      expect(within(screen.getByRole('main')).getByText('Category')).toBeInTheDocument()
    })
  })
})
