import React, { useState } from 'react'
import { db } from '../../../firebase/firebase'
import {
  collection,
  addDoc,
  serverTimestamp
} from 'firebase/firestore'
import { uploadImage } from '../../../utils/uploadCloudinary'
import { useNavigate } from 'react-router-dom'

const initialForm = {
  name: '',
  price: '',
  description: '',
  category: '',
  stock: '',
  currency: '₦',

  material: '',
  design: '',
  care: '',
  shipping: '',

  colors: '',
  sizes: '',

  isFeatured: false
}

const AddProduct = () => {
  const navigate = useNavigate()

  const [form, setForm] = useState(initialForm)
  const [image, setImage] = useState(null)
  const [loading, setLoading] = useState(false)

  const categories = [
    'Shirt',
    'Joggers',
    'Leather',
    'Bag',
    'Shoes',
    'SportWears',
    'Jeans',
    'Corporate',
    'Cap',
    'Belt',
    'Other'
  ]

  const currencies = ['₦', '$', '€']

  const handleChange = e => {
    const { name, value } = e.target

    setForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async e => {
    e.preventDefault()

    if (!form.name.trim()) {
      return alert('Product name is required')
    }

    if (!form.category) {
      return alert('Select a category')
    }

    if (!image) {
      return alert('Select a product image')
    }

    if (Number(form.price) <= 0) {
      return alert('Enter a valid price')
    }

    try {
      setLoading(true)

      const imageURL = await uploadImage(image)

      const slug = form.name
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')

      await addDoc(collection(db, 'products'), {
        name: form.name,
        slug,

        price: Number(form.price),
        stock: Number(form.stock),

        currency: form.currency,
        category: form.category,

        description: form.description,

        imageURL,

        isFeatured: form.isFeatured,

        salesCount: 0,

        sizes: form.sizes
          .split(',')
          .map(item => item.trim())
          .filter(Boolean),

        colors: form.colors
          .split(',')
          .map(item => item.trim())
          .filter(Boolean),

        details: {
          material: form.material,
          design: form.design,
          care: form.care,
          shipping: form.shipping
        },

        createdAt: serverTimestamp()
      })

      alert('Product created successfully')

      setForm(initialForm)
      setImage(null)

      navigate('/dashboard/products')
    } catch (error) {
      console.error(error)
      alert('Failed to create product')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='min-h-screen flex items-center justify-center p-6'>
      <div className='w-full max-w-2xl border rounded-lg p-6'>
        <h1 className='text-3xl font-bold mb-6'>
          Add Product
        </h1>

        <form onSubmit={handleSubmit} className='space-y-4'>

          <input
            type='text'
            name='name'
            placeholder='Product Name'
            value={form.name}
            onChange={handleChange}
            className='border p-3 w-full rounded'
            required
          />

          <select
            name='currency'
            value={form.currency}
            onChange={handleChange}
            className='border p-3 w-full rounded'
          >
            {currencies.map(currency => (
              <option key={currency} value={currency}>
                {currency}
              </option>
            ))}
          </select>

          <input
            type='number'
            name='price'
            placeholder='Price'
            value={form.price}
            onChange={handleChange}
            className='border p-3 w-full rounded'
            required
          />

          <select
            name='category'
            value={form.category}
            onChange={handleChange}
            className='border p-3 w-full rounded'
            required
          >
            <option value=''>
              Choose Category
            </option>

            {categories.map(category => (
              <option
                key={category}
                value={category}
              >
                {category}
              </option>
            ))}
          </select>

          <input
            type='number'
            name='stock'
            placeholder='Stock Quantity'
            value={form.stock}
            onChange={handleChange}
            className='border p-3 w-full rounded'
            required
          />

          <textarea
            name='description'
            placeholder='Description'
            value={form.description}
            onChange={handleChange}
            className='border p-3 w-full rounded'
            rows={4}
          />

          <input
            type='file'
            accept='image/*'
            onChange={e => setImage(e.target.files[0])}
            className='border p-3 w-full rounded'
          />

          <div className='space-y-3 border p-4 rounded'>
            <h2 className='font-semibold'>
              Product Details
            </h2>

            <input
              name='material'
              placeholder='Material'
              value={form.material}
              onChange={handleChange}
              className='border p-3 w-full rounded'
            />

            <input
              name='design'
              placeholder='Design'
              value={form.design}
              onChange={handleChange}
              className='border p-3 w-full rounded'
            />

            <input
              name='care'
              placeholder='Care Instructions'
              value={form.care}
              onChange={handleChange}
              className='border p-3 w-full rounded'
            />

            <input
              name='shipping'
              placeholder='Shipping Info'
              value={form.shipping}
              onChange={handleChange}
              className='border p-3 w-full rounded'
            />
          </div>

          <input
            name='sizes'
            placeholder='Sizes (S, M, L, XL)'
            value={form.sizes}
            onChange={handleChange}
            className='border p-3 w-full rounded'
          />

          <input
            name='colors'
            placeholder='Colors (Black, White, Blue)'
            value={form.colors}
            onChange={handleChange}
            className='border p-3 w-full rounded'
          />

          <div className='flex flex-col gap-2'>

            <label className='flex items-center gap-2'>
              <input
                type='checkbox'
                checked={form.isFeatured}
                onChange={e =>
                  setForm(prev => ({
                    ...prev,
                    isFeatured: e.target.checked
                  }))
                }
              />
              Featured Product
            </label>

          </div>

          <button
            type='submit'
            disabled={loading}
            className='w-full bg-black text-white p-3 rounded'
          >
            {loading ? 'Uploading...' : 'Add Product'}
          </button>

        </form>
      </div>
    </div>
  )
}

export default AddProduct