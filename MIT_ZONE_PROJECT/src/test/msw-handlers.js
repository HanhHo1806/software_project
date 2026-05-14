import { http, HttpResponse } from 'msw'

const mockProduct = {
  id: 101,
  name: 'MIT Zone Test Phone',
  description: 'Integration test product',
  categoryId: 1,
  categoryName: 'iPhone',
  basePrice: 25000000,
  originalPrice: 28000000,
  stockQuantity: 12,
  status: 'ACTIVE',
  rating: 4.6,
  imageUrl: null,
  variants: [],
}

const pagePayload = (items) => ({
  content: items,
  totalPages: 1,
  totalElements: items.length,
  number: 0,
  size: 500,
  first: true,
  last: true,
})

const apiSuccess = (data, message = 'ok') => ({
  success: true,
  statusCode: 200,
  message,
  data,
})

export const handlers = [
  http.get('*/api/products/category/:categoryId', ({ params }) => {
    const cid = String(params.categoryId)
    if (cid === '1') {
      return HttpResponse.json(apiSuccess(pagePayload([mockProduct]), 'Category products'))
    }
    return HttpResponse.json(apiSuccess(pagePayload([]), 'Empty'))
  }),

  http.get('*/api/products', () =>
    HttpResponse.json(apiSuccess(pagePayload([mockProduct, { ...mockProduct, id: 102, name: 'Second Item' }])))
  ),

  http.get('*/api/products/:id', ({ params }) => {
    const id = String(params.id)
    if (id === 'category') {
      return HttpResponse.json({ success: false }, { status: 404 })
    }
    if (id === '101' || id === '102') {
      const p = id === '101' ? mockProduct : { ...mockProduct, id: 102, name: 'Second Item' }
      return HttpResponse.json(apiSuccess(p, 'Product retrieved'))
    }
    return HttpResponse.json(apiSuccess(null, 'Not found'), { status: 404 })
  }),
]
