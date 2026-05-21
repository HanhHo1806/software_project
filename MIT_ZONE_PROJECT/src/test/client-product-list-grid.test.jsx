import { describe, it, expect } from 'vitest'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import ProductListGrid from '../pages/WebTemplate/ProductListGrid'
import ProductDetail from '../pages/WebTemplate/ProductDetail'
import { createTestStore } from './test-utils.jsx'

describe('client: ProductListGrid (all products)', () => {
  it('lists products and navigates to the correct product page on card click', async () => {
    const user = userEvent.setup()
    const store = createTestStore()

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/shop']}>
          <Routes>
            <Route path="/shop" element={<ProductListGrid title="All Products" />} />
            <Route path="/product/:productId" element={<ProductDetail />} />
          </Routes>
        </MemoryRouter>
      </Provider>
    )

    await waitFor(() => {
      expect(screen.queryByText('Loading products...')).not.toBeInTheDocument()
    })

    const grid = screen.getByRole('heading', { name: /All Products/i }).closest('.w-full')
    const card = within(grid).getByText('MIT Zone Test Phone').closest('.product-card')
    expect(card).toBeTruthy()
    await user.click(card)

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /MIT Zone Test Phone/i })).toBeInTheDocument()
    })
  })
})
