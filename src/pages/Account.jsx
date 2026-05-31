import { useState, useEffect, useRef } from 'react'
import Button from '../components/Button'

function Account() {
  const fileRef = useRef(null)
  const defaultProfile = {
    name: 'Marry Doe',
    email: 'Marry@gmail.com',
    description:
      'Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam',
    avatar: 'https://i.pravatar.cc/100',
  }

  const [profile, setProfile] = useState(defaultProfile)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    try {
      const raw = localStorage.getItem('popx_profile')
      if (raw) setProfile(JSON.parse(raw))
    } catch (e) {
      // ignore parse errors
    }
  }, [])

  function handleFile(e) {
    const file = e.target.files && e.target.files[0]
    if (!file) return
    // limit file size to 2MB
    const maxSize = 2 * 1024 * 1024
    if (file.size > maxSize) {
      setError('File is too large. Maximum size is 2MB.')
      return
    }
    setError('')
    const reader = new FileReader()
    reader.onload = (ev) => {
      setProfile((p) => ({ ...p, avatar: ev.target.result }))
    }
    reader.readAsDataURL(file)
  }

  function handleChange(e) {
    const { name, value } = e.target
    setProfile((p) => ({ ...p, [name]: value }))
  }

  function handleSave() {
    localStorage.setItem('popx_profile', JSON.stringify(profile))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  function handleReset() {
    // Only reset the About/description field; keep name/email/avatar intact
    setProfile((p) => {
      const next = { ...p, description: defaultProfile.description }
      try {
        const raw = localStorage.getItem('popx_profile')
        if (raw) {
          const stored = JSON.parse(raw)
          const merged = { ...stored, description: defaultProfile.description }
          localStorage.setItem('popx_profile', JSON.stringify(merged))
        }
      } catch (e) {
        // ignore
      }
      return next
    })
  }

  function handleRemove() {
    setProfile((p) => {
      const next = { ...p, avatar: '' }
      try {
        const raw = localStorage.getItem('popx_profile')
        if (raw) {
          const stored = JSON.parse(raw)
          const merged = { ...stored, avatar: '' }
          localStorage.setItem('popx_profile', JSON.stringify(merged))
        }
      } catch (e) {
        // ignore
      }
      return next
    })
  }

  return (
    <div className="account-page">
      <h2>Account Settings</h2>

      <div className="profile-box">
        {profile.avatar ? (
          <img src={profile.avatar} alt="profile" className="profile-img" />
        ) : (
          <div className="profile-img-blank"></div>
        )}

        <div className="profile-details">
              <div className="edit-row">
                <label>Name</label>
                <div className="fixed-text">{profile.name}</div>
              </div>

              <div className="edit-row">
                <label>Email</label>
                <div className="fixed-text">{profile.email}</div>
              </div>

          <div style={{ marginTop: 10, display: 'flex', gap: 8 }}>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFile}
              style={{ display: 'none' }}
            />
            <Button
              text="Change Photo"
              bgColor="#6C25FF"
              onClick={() => fileRef.current && fileRef.current.click()}
            />
            <Button text="Remove" bgColor="#CBCBCB" color="#1D1D1D" onClick={handleRemove} />
            
          </div>
        </div>
      </div>

      <div className="description-edit">
        <label>About</label>
        <textarea
          name="description"
          value={profile.description}
          onChange={handleChange}
          rows={5}
        />
      </div>

      <div style={{ marginTop: 18, display: 'flex', gap: 12 }}>
        <Button text="Save" bgColor="#6C25FF" onClick={handleSave} />
        <Button text="Reset" bgColor="#CBCBCB" color="#1D1D1D" onClick={handleReset} />
      </div>

      {saved && <div className="save-msg">Profile saved ✓</div>}
      {error && <div className="error-msg">{error}</div>}
    </div>
  )
}

export default Account
