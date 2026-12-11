import { useRef, useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'

import { useDispatch } from 'react-redux'
import { setCredentials } from './authSlice.jsx'
import { useLoginMutation } from './authApiSlice.jsx'
import usePersist from '../../hooks/usePersist.jsx'
import useTitle from '../../hooks/useTitle.jsx'

const Login = () => {
    useTitle('ShieldOS | Login')

    const userRef = useRef()
    const errRef = useRef()
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [errMsg, setErrMsg] = useState('')
    const [persist, setPersist] = usePersist()

    const navigate = useNavigate()
    const dispatch = useDispatch()

    const [login, { isLoading }] = useLoginMutation()

    useEffect(() => {
        userRef.current.focus()
    }, [])

    useEffect(() => {
        setErrMsg('')
    }, [username, password])

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const { accessToken } = await login({
                username: username.trim(),
                password: password.trim()
            }).unwrap()
            dispatch(setCredentials({ accessToken }))
            setUsername('')
            setPassword('')
            navigate('/dash')
        } catch (err) {
            if (!err.status) {
                setErrMsg('No Server Response')
            } else if (err.status === 400) {
                setErrMsg('Missing Username or Password')
            } else if (err.status === 401) {
                setErrMsg('Unauthorized')
            } else {
                setErrMsg(err.data?.message)
            }
            errRef.current.focus()
        }
    }

    const handlePasteCredentials = (e) => {
        const pastedText = e.clipboardData?.getData('text') || ''

        if (pastedText.includes('/')) {
            e.preventDefault()
            const [rawUser = '', rawPass = ''] = pastedText.split('/')
            setUsername(rawUser.trim())
            setPassword(rawPass.trim())
        }
    }

    const handleUserInput = (e) => setUsername(e.target.value.trim())
    const handlePwdInput = (e) => setPassword(e.target.value.trim())
    const handleToggle = () => setPersist(prev => !prev)

    const errClass = errMsg ? "errmsg" : "offscreen"

    if (isLoading) return <p>Loading...</p>

    const content = (
        <section>
            <main className="login">
                <p ref={errRef} className={errClass} aria-live="assertive">{errMsg}</p>

                <form className="customform" onSubmit={handleSubmit}>
                    <div className="customform__title-row">
                        <h2>Member Login</h2>
                    </div>

                    <div className="customform__group">
                        <label className="customform__label" htmlFor="username">
                            Username:
                        </label>
                        <input
                            className="customform__input"
                            type="text"
                            id="username"
                            ref={userRef}
                            value={username}
                            onChange={handleUserInput}
                            onPaste={handlePasteCredentials}
                            autoComplete="off"
                            required
                        />
                    </div>

                    <div className="customform__group">
                        <label className="customform__label" htmlFor="password">
                            Password:
                        </label>
                        <input
                            className="customform__input"
                            type="password"
                            id="password"
                            onChange={handlePwdInput}
                            onPaste={handlePasteCredentials}
                            value={password}
                            required
                        />
                    </div>

                    <label htmlFor="persist" className="customform__checkbox-container">
                        <input
                            type="checkbox"
                            className="customform__checkbox"
                            id="persist"
                            onChange={handleToggle}
                            checked={persist}
                        />
                        Trust This Device
                    </label>

                    <div className="customform__submit-row">
                        <button type="submit" className="customform__btn customform__btn--save">
                            Sign In
                        </button>
                    </div>

                    <p className="customform__meta">
                        <Link to="/" style={{ color: '#38bdf8', textDecoration: 'none' }}>
                            &larr; Back to Home
                        </Link>
                    </p>
                </form>
            </main>
        </section>
    )

    return content
}

export default Login