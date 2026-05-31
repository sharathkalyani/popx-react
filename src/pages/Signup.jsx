import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import InputField from '../components/InputField'
import Button from '../components/Button'

function Signup() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    agency: 'yes',
  })

  function handleChange(e) {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  function handleCreate() {
    // create a profile object and persist
    const profile = {
      name: form.name || 'Marry Doe',
      email: form.email || 'Marry@gmail.com',
      description:
        'Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam',
      avatar: 'https://i.pravatar.cc/100',
    }
    localStorage.setItem('popx_profile', JSON.stringify(profile))
    // optionally save auth / form fields if needed
    navigate('/account')
  }

  return (
    <div className="page">
      <h1>Create your PopX account</h1>

      <InputField label="Full Name*" name="name" placeholder="Marry Doe" value={form.name} onChange={handleChange} />
      <InputField label="Phone number*" name="phone" placeholder="Enter phone" value={form.phone} onChange={handleChange} />
      <InputField label="Email address*" name="email" placeholder="Enter email" value={form.email} onChange={handleChange} />
      <InputField label="Password*" name="password" placeholder="Enter password" type="password" value={form.password} onChange={handleChange} />
      <InputField label="Company name" name="company" placeholder="Company name" value={form.company} onChange={handleChange} />

      <div className="radio-section">
        <p>Are you an Agency?*</p>
        <div className="radio-options">
          <label>
            <input type="radio" name="agency" value="yes" checked={form.agency === 'yes'} onChange={handleChange} /> Yes
          </label>
          <label>
            <input type="radio" name="agency" value="no" checked={form.agency === 'no'} onChange={handleChange} /> No
          </label>
        </div>
      </div>

      <div className="bottom-btn">
        <Button text="Create Account" bgColor="#6C25FF" onClick={handleCreate} />
      </div>
    </div>
  )
}

export default Signup
