export interface Product {
  id: string
  title: string
  description: string
  price: number
  type: string
  image_url: string
}

export type Profile = {
  id: string
  email: string
  balance: number
  is_admin: boolean
}

