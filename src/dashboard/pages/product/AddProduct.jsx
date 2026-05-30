import React, { useState } from 'react'
import { db } from '../../../firebase/firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { uploadImage } from '../../../utils/uploadCloudinary'

const AddProduct = () => {
  const [form, setForm] = useState({
    name: '',
    price: '',
    description: '',
    category: '',
    stock: '',
    currencies: '',
    isNewArrival: false
  })

  const currencies = ['₦', '$', '€']

  const Category = [
    'Shirt',
    'Joggers',
    'Leather',
    'Bag',
    'Shoes',
    'SportWears',
    'Jeans',
    'Coperate',
    'Cap',
    'Belt',
    'Other...'
  ]

  const [image, setImage] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async e => {
    e.preventDefault()

    try {
      setLoading(true)

      const imageURL = await uploadImage(image)

      await addDoc(collection(db, 'products'), {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        imageURL,
        createdAt: serverTimestamp()
      })

      alert('Product created!')

      setForm({
        name: '',
        price: '',
        description: '',
        category: '',
        stock: ''
      })

      setImage(null)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='flex flex-col items-center justify-center min-h-screen'>
      <h1 className='text-2xl font-bold mb-6'>Add New Product</h1>
      <form onSubmit={handleSubmit} className='space-y-3'>
        <input
          name='name'
          placeholder='Product name'
          value={form.name}
          onChange={handleChange}
          className='border p-2 w-full'
        />

        <select
          name='currencies'
          value={form.currencies}
          onChange={handleChange}
          className='border p-2 w-full'
        >
          {currencies.map((currency, idx) => (
            <option key={idx} value={currency}>
              {currency}
            </option>
          ))}
        </select>

        <input
          name='price'
          placeholder='Price'
          value={form.price}
          onChange={handleChange}
          className='border p-2 w-full'
        />

        <select
          name='category'
          placeholder='Category'
          value={form.category}
          onChange={handleChange}
          className=' w-full p-2 border '
          required
        >
          <option className='' value=''>
            Choose Category
          </option>
          {Category.map((cate, idx) => (
            <option key={idx} value={cate}>
              {cate}
            </option>
          ))}
        </select>
        <label>
          <input
            type='checkbox'
            checked={form.isNewArrival}
            onChange={e => setForm({ ...form, isNewArrival: e.target.checked })}
            className='mr-2'
          />
          New Arrival
        </label>

        <input
          name='stock'
          placeholder='Stock'
          value={form.stock}
          onChange={handleChange}
          className='border p-2 w-full'
        />

        <input
          type='file'
          onChange={e => setImage(e.target.files[0])}
          className='border p-2 w-full'
        />

        <textarea
          name='description'
          placeholder='Description'
          value={form.description}
          onChange={handleChange}
          className='border p-2 w-full'
        />

        <button
          disabled={loading}
          navigate='/products'
          className='bg-black text-white p-3 w-full'
        >
          {loading ? 'Uploading...' : 'Add Product'}
        </button>
      </form>
    </div>
  )
}

export default AddProduct
