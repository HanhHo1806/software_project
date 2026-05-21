import React from 'react'
import { render } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter, Routes } from 'react-router-dom'
import { configureStore } from '@reduxjs/toolkit'
import productsReducer from '../store/productsSlice'
import authReducer from '../store/authSlice'
import renderRoutes from '../pages/Routes'

const appReducer = (state = {}) => state

export function createTestStore(preloadedState) {
  return configureStore({
    reducer: {
      app: appReducer,
      products: productsReducer,
      auth: authReducer,
    },
    preloadedState,
  })
}

export function renderWithApp(initialPath = '/', { preloadedState } = {}) {
  const store = createTestStore(preloadedState)
  return {
    store,
    ...render(
      <Provider store={store}>
        <MemoryRouter initialEntries={[initialPath]}>
          <Routes>{renderRoutes()}</Routes>
        </MemoryRouter>
      </Provider>
    ),
  }
}
