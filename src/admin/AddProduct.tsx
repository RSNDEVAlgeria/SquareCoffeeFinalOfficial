import { useState } from 'react'
import { supabase } from '../libs/supabase'
import { uploadToCloudinary } from '../libs/cloudinary'

export default function AddProduct() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [type, setType] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function submit() {
    if (!file) {
      setError('Image required')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const imageUrl = await uploadToCloudinary(file)
      const { error } = await supabase
        .from('products')
        .insert({
          title,
          description,
          price: Number(price),
          type,
          image_url: imageUrl
        })

      if (error) throw error

      
      setTitle('')
      setDescription('')
      setPrice('')
      setType('')
      setFile(null)

      alert('Product added successfully')
    } catch (e: any) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h2>Add Product</h2>

      <input
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={e => setPrice(e.target.value)}
      />

      <select value={type} onChange={e => setType(e.target.value)}>
        <option value="">Select type</option>
        <option value="drink">Drink</option>
        <option value="food">Food</option>
        <option value="other">Other</option>
      </select>

      <input
        type="file"
        accept="image/*"
        onChange={e => setFile(e.target.files?.[0] || null)}
      />

      <button onClick={submit} disabled={loading}>
        {loading ? 'Uploading...' : 'Add Product'}
      </button>

      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  )
}
