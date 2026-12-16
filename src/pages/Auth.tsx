import { useState } from 'react'
import { shell, dark, outline, textLink, title, eyebrow, Icon, Link, Crumbs, Choices } from '../components/primitives'
import { usePageTitle } from '../hooks/usePageTitle'
import type { Customer } from '../types'

function Input({ label, value, change, type = 'text', pattern, required = true }: { label: string; value: string; change: (v: string) => void; type?: string; pattern?: string; required?: boolean }) {
  return (
    <label className="grid gap-1.5 text-sm font-bold">
      {label}
      <input className="min-h-11 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm font-normal text-ink" value={value} type={type} pattern={pattern} required={required} onChange={e => change(e.target.value)} />
    </label>
  )
}

export function Login({ signIn }: { signIn: (customer: Customer) => void }) {
  usePageTitle('Sign in / Register')
  const [register, setRegister] = useState(false)
  const [method, setMethod] = useState('Email')
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [otp, setOtp] = useState('')
  const [verify, setVerify] = useState(false)
  const [error, setError] = useState('')

  return (
    <main className={`${shell} pb-14`}>
      <Crumbs current={register ? 'Register' : 'Sign in'} />
      <div className="mx-auto mt-4 max-w-lg rounded-2xl border border-line bg-white p-5 sm:p-8">
        <p className={eyebrow}>Your Restwell account</p>
        <h1 className={`${title} mt-2`}>
          {verify ? 'Verify your code' : register ? 'Create an account' : 'Welcome back'}
        </h1>
        <p className="my-3 text-sm text-muted">
          {verify
            ? `Use demo code 123456 to verify ${contact}. No real message was sent.`
            : 'Explore a demo account without sending a real verification code.'}
        </p>

        <form className="grid gap-3" onSubmit={e => {
          e.preventDefault()
          if (!verify) { setVerify(true); setError('') }
          else if (otp !== '123456') setError("That code doesn't match. Try 123456.")
          else signIn({ name: name.trim() || 'Restwell shopper', email: method === 'Email' ? contact : '', mobile: method === 'Mobile number' ? contact : '' })
        }}>
          {verify
            ? <Input label="6-digit verification code" value={otp} change={setOtp} pattern="[0-9]{6}" />
            : (
              <>
                <Choices label="Continue using" options={['Email', 'Mobile number']} selected={method} change={value => { setMethod(value); setContact('') }} />
                {register && <Input label="Full name" value={name} change={setName} />}
                <Input label={method === 'Email' ? 'Email address' : 'Mobile number (10 digits)'} value={contact} change={setContact} type={method === 'Email' ? 'email' : 'tel'} pattern={method === 'Email' ? undefined : '[0-9]{10}'} />
              </>
            )
          }
          {error && <p role="alert" className="text-sm text-clay">{error}</p>}
          <button className={dark}>{verify ? 'Verify and continue' : 'Continue to demo verification'}</button>
          {verify && (
            <button type="button" className={textLink} onClick={() => { setVerify(false); setOtp(''); setError('') }}>
              Change {method.toLowerCase()}
            </button>
          )}
        </form>

        {!verify && (
          <div className="mt-3 grid gap-2">
            <button className={outline} onClick={() => signIn({ name: 'Demo shopper', email: 'shopper@example.com', mobile: '' })}>
              <Icon name="zap" size={16} /> Simulate Google sign-in
            </button>
            <button className={textLink} onClick={() => setRegister(!register)}>
              {register ? 'Already have an account? Sign in' : 'New to Restwell? Register'}
            </button>
          </div>
        )}
        <Link to="/checkout" className={`${textLink} mt-3 text-clay`}>Continue as a guest <Icon name="arrow" size={16} /></Link>
      </div>
    </main>
  )
}
