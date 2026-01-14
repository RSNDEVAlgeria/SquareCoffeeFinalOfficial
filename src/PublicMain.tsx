import { useEffect, useState } from 'react'
import { supabase } from './libs/supabase'
import type { Product } from './types'

export default function PublicMain() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false })

      if (!error) setProducts(data || [])
    }

    load()
  }, [])

  return (
    <div>
      <h1>Products</h1>

      {products.map(p => (
        <div key={p.id} style={{ marginBottom: 20 }}>
          <img src={p.image_url} width={200} />
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <strong>{p.price}</strong>
        </div>
      ))}
    </div>
  )
}
