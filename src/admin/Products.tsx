import { useEffect, useState } from 'react'
import { supabase } from '../libs/supabase'
import type { Product } from '../types/index'

export default function Products() {
  const [products, setProducts] = useState<Product[]>([])

  async function load() {
    const { data } = await supabase.from('products').select('*')
    setProducts(data || [])
  }

  async function del(id: string) {
    await supabase.from('products').delete().eq('id', id)
    load()
  }

  async function update(p: Product) {
    await supabase.from('products').update({
      title: p.title,
      price: p.price
    }).eq('id', p.id)
  }

  useEffect(() => { load() }, [])

  return (
    <div>
      <h2>Products</h2>

      {products.map(p => (
        <div key={p.id}>
          <input
            value={p.title}
            onChange={e => {
              p.title = e.target.value
              setProducts([...products])
            }}
          />
          <input
            type="number"
            value={p.price}
            onChange={e => {
              p.price = +e.target.value
              setProducts([...products])
            }}
          />
          <button onClick={() => update(p)}>Save</button>
          <button onClick={() => del(p.id)}>Delete</button>
        </div>
      ))}
    </div>
  )
}
