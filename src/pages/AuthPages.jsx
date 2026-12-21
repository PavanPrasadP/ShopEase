import { useEffect, useState } from 'react'
import { Eye, EyeOff, LogOut, UserRound } from 'lucide-react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { supabase, isSupabaseConfigured } from '../lib/supabase'
import { Button, Input, Spinner, Toast } from '../components/common/UI'

function friendlyAuthError(error) {
  const message = error?.message || 'Please check your details and try again.'
  if (/invalid login/i.test(message)) return 'The email or password is incorrect.'
  if (/email.*confirm/i.test(message)) return 'Please confirm your email before signing in.'
  if (/already.*registered/i.test(message)) return 'An account already exists for this email.'
  return message
}

export function LoginPage() {
  const { user, loading, login } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [values, setValues] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [toast, setToast] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  if (loading) return <div className="page-loading"><Spinner /></div>
  if (user) return <Navigate to="/" replace />

  function validate() {
    const next = {}
    if (!/\S+@\S+\.\S+/.test(values.email)) next.email = 'Enter a valid email address.'
    if (!values.password) next.password = 'Enter your password.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function submit(event) {
    event.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    setToast(null)
    try {
      await login(values.email.trim(), values.password)
      const destination = location.state?.from?.pathname || '/'
      navigate(destination, { replace: true })
    } catch (error) {
      setToast({ tone: 'danger', message: friendlyAuthError(error) })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <p className="eyebrow">Welcome back</p>
        <h1>Sign in to ShopEase</h1>
        <form onSubmit={submit} noValidate>
          <Input id="email" label="Email" type="email" autoComplete="email" value={values.email} error={errors.email} onChange={(event) => setValues({ ...values, email: event.target.value })} />
          <div className="password-field">
            <Input id="password" label="Password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={values.password} error={errors.password} onChange={(event) => setValues({ ...values, password: event.target.value })} />
            <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
          </div>
          <Button type="submit" disabled={submitting}>{submitting ? <Spinner label="Signing in" /> : 'Sign in'}</Button>
        </form>
        {!isSupabaseConfigured && <p className="auth-note">Supabase credentials are not configured yet.</p>}
        <p className="auth-switch">New to ShopEase? <Link to="/register">Create an account</Link></p>
      </div>
      <Toast message={toast?.message} tone={toast?.tone} onClose={() => setToast(null)} />
    </section>
  )
}

export function RegisterPage() {
  const { user, loading, register } = useAuth()
  const navigate = useNavigate()
  const [values, setValues] = useState({ fullName: '', email: '', password: '', confirmPassword: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [toast, setToast] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  if (loading) return <div className="page-loading"><Spinner /></div>
  if (user) return <Navigate to="/" replace />

  function validate() {
    const next = {}
    if (!values.fullName.trim()) next.fullName = 'Enter your full name.'
    if (!/\S+@\S+\.\S+/.test(values.email)) next.email = 'Enter a valid email address.'
    if (values.password.length < 8) next.password = 'Password must be at least 8 characters.'
    if (values.confirmPassword !== values.password) next.confirmPassword = 'Passwords do not match.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function submit(event) {
    event.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    setToast(null)
    try {
      await register(values.fullName.trim(), values.email.trim(), values.password)
      setToast({ tone: 'success', message: 'Account created. Check your email if confirmation is required.' })
      setTimeout(() => navigate('/login'), 700)
    } catch (error) {
      setToast({ tone: 'danger', message: friendlyAuthError(error) })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <p className="eyebrow">Join ShopEase</p>
        <h1>Create your account</h1>
        <form onSubmit={submit} noValidate>
          <Input id="full-name" label="Full name" autoComplete="name" value={values.fullName} error={errors.fullName} onChange={(event) => setValues({ ...values, fullName: event.target.value })} />
          <Input id="register-email" label="Email" type="email" autoComplete="email" value={values.email} error={errors.email} onChange={(event) => setValues({ ...values, email: event.target.value })} />
          <div className="password-field">
            <Input id="register-password" label="Password" type={showPassword ? 'text' : 'password'} autoComplete="new-password" value={values.password} error={errors.password} onChange={(event) => setValues({ ...values, password: event.target.value })} />
            <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
          </div>
          <Input id="confirm-password" label="Confirm password" type={showPassword ? 'text' : 'password'} autoComplete="new-password" value={values.confirmPassword} error={errors.confirmPassword} onChange={(event) => setValues({ ...values, confirmPassword: event.target.value })} />
          <Button type="submit" disabled={submitting}>{submitting ? <Spinner label="Creating account" /> : 'Create account'}</Button>
        </form>
        {!isSupabaseConfigured && <p className="auth-note">Supabase credentials are not configured yet.</p>}
        <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
      </div>
      <Toast message={toast?.message} tone={toast?.tone} onClose={() => setToast(null)} />
    </section>
  )
}

export function ProfilePage() {
  const { user, profile, updateProfile, logout, isSupabaseConfigured } = useAuth()
  const navigate = useNavigate()
  const [fullName, setFullName] = useState(profile?.full_name || user?.user_metadata?.full_name || '')
  const [phone, setPhone] = useState(profile?.phone || '')
  const [toast, setToast] = useState(null)
  const [saving, setSaving] = useState(false)
  const [avatarUrl, setAvatarUrl] = useState(profile?.avatar_url || '')

  useEffect(() => {
    setFullName(profile?.full_name || user?.user_metadata?.full_name || '')
    setPhone(profile?.phone || '')
    setAvatarUrl(profile?.avatar_url || '')
  }, [profile, user])


  async function save(event) {
    event.preventDefault()
    if (!fullName.trim()) {
      setToast({ tone: 'danger', message: 'Enter your full name.' })
      return
    }
    setSaving(true)
    try {
      await updateProfile({ fullName: fullName.trim(), phone: phone.trim() })
      setToast({ tone: 'success', message: 'Profile saved.' })
    } catch (error) {
      setToast({ tone: 'danger', message: error.message || 'Could not save your profile.' })
    } finally {
      setSaving(false)
    }
  }

  async function signOut() {
    try {
      await logout()
      navigate('/login', { replace: true })
    } catch (error) {
      setToast({ tone: 'danger', message: error.message || 'Could not sign out.' })
    }
  }

  async function uploadAvatar(event) {
    const file = event.target.files?.[0]
    if (!file || !isSupabaseConfigured) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setToast({ tone: 'danger', message: 'Choose a JPG, PNG or WebP image.' })
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      setToast({ tone: 'danger', message: 'Avatar must be smaller than 2 MB.' })
      return
    }
    const path = `avatars/${user.id}/${file.name}`
    const { error: uploadError } = await supabase.storage.from('product-images').upload(path, file, { upsert: true })
    if (uploadError) {
      setToast({ tone: 'danger', message: uploadError.message })
      return
    }
    const { data } = supabase.storage.from('product-images').getPublicUrl(path)
    await supabase.from('profiles').update({ avatar_url: data.publicUrl }).eq('id', user.id)
    setAvatarUrl(data.publicUrl)
    setToast({ tone: 'success', message: 'Avatar uploaded.' })
  }

  return (
    <section className="page profile-page">
      <div className="profile-heading"><UserRound /><div><p className="eyebrow">Personal account</p><h1>Your profile</h1></div></div>
      <div className="profile-grid">
        <aside className="profile-avatar-card">
          {avatarUrl ? <img src={avatarUrl} alt="Profile avatar" /> : <div className="avatar-placeholder"><UserRound /></div>}
          <label className="upload-label" htmlFor="avatar">Change avatar<input id="avatar" type="file" accept="image/jpeg,image/png,image/webp" onChange={uploadAvatar} /></label>
          <p>JPG, PNG or WebP. Maximum 2 MB.</p>
        </aside>
        <form className="profile-form" onSubmit={save}>
          <Input id="profile-email" label="Email" value={user?.email || ''} disabled />
          <Input id="profile-name" label="Full name" value={fullName} onChange={(event) => setFullName(event.target.value)} />
          <Input id="profile-phone" label="Phone number" type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} />
          <div className="profile-actions"><Button type="submit" disabled={saving}>{saving ? <Spinner /> : 'Save changes'}</Button><Button type="button" variant="secondary" onClick={signOut}><LogOut size={17} />Sign out</Button></div>
        </form>
      </div>
      <Toast message={toast?.message} tone={toast?.tone} onClose={() => setToast(null)} />
    </section>
  )
}
