import type { Product } from '../types'

const API_BASE_URL = 'https://fakestoreapi.com'

export const apiService = {
  async getProducts(): Promise<Product[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/products`)
      if (!response.ok) {
        throw new Error('Error al obtener productos')
      }
      return await response.json()
    } catch (error) {
      console.error('Error fetching products:', error)
      throw error
    }
  },

  async getProductById(id: number): Promise<Product> {
    try {
      const response = await fetch(`${API_BASE_URL}/products/${id}`)
      if (!response.ok) {
        throw new Error('Error al obtener el producto')
      }
      return await response.json()
    } catch (error) {
      console.error('Error fetching product:', error)
      throw error
    }
  },

  async getProductsByCategory(category: string): Promise<Product[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/products/category/${category}`)
      if (!response.ok) {
        throw new Error('Error al obtener productos por categoría')
      }
      return await response.json()
    } catch (error) {
      console.error('Error fetching products by category:', error)
      throw error
    }
  },

  async getCategories(): Promise<string[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/products/categories`)
      if (!response.ok) {
        throw new Error('Error al obtener categorías')
      }
      return await response.json()
    } catch (error) {
      console.error('Error fetching categories:', error)
      throw error
    }
  }
}
