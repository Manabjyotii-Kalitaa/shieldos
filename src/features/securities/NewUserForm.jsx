import { useState, useEffect } from "react"
import { useAddNewUserMutation } from "./usersApiSlice.jsx"
import { useNavigate } from "react-router-dom"
import { ROLES } from "../../config/roles.jsx"
import { Plus } from 'lucide-react'
import useTitle from '../../hooks/useTitle.jsx'

   

const USER_REGEX = /^[A-z]{3,20}$/
const PWD_REGEX = /^[A-z0-9!@#$%]{4,12}$/

const NewUserForm = () => {

     useTitle('ShieldOS | Member')

    const [addNewUser, {
        isLoading,
        isSuccess,
        isError,
        error
    }] = useAddNewUserMutation()

    const navigate = useNavigate()

    const [username, setUsername] = useState('')
    const [validUsername, setValidUsername] = useState(false)
    const [password, setPassword] = useState('')
    const [validPassword, setValidPassword] = useState(false)
    const [roles, setRoles] = useState([ROLES.Securityguard])

    useEffect(() => {
        setValidUsername(USER_REGEX.test(username))
    }, [username])

    useEffect(() => {
        setValidPassword(PWD_REGEX.test(password))
    }, [password])

    useEffect(() => {
        if (isSuccess) {
            setUsername('')
            setPassword('')
            setRoles([])
            navigate('/dash/securities')
        }
    }, [isSuccess, navigate])

    const onUsernameChanged = e => setUsername(e.target.value)
    const onPasswordChanged = e => setPassword(e.target.value)

    const onRolesChanged = e => {
        const values = Array.from(
            e.target.selectedOptions, //HTMLCollection 
            (option) => option.value
        )
        setRoles(values)
    }

    const canSave = [roles.length, validUsername, validPassword].every(Boolean) && !isLoading

    const onSaveUserClicked = async (e) => {
        e.preventDefault()
        if (canSave) {
            await addNewUser({ username, password, roles })
        }
    }

    const options = Object.values(ROLES).map(role => {
        return (
            <option
                key={role}
                value={role}

            > {role}</option >
        )
    })

    const errClass = isError ? "errmsg" : "offscreen"
    const validUserClass = !validUsername ? 'customform__input--incomplete' : ''
    const validPwdClass = !validPassword ? 'customform__input--incomplete' : ''
    const validRolesClass = !Boolean(roles.length) ? 'customform__input--incomplete' : ''


    const content = (

        <>
            <p className={errClass}>{error?.data?.message}</p>

            <form className="customform" onSubmit={onSaveUserClicked}>
                <div className="customform__title-row">
                    <h2>Add a Member</h2>
                    <div className="customform__action-buttons">
                        <button
                            type="submit"
                            className="customform__btn customform__btn--save"
                            title="Add"
                            disabled={!canSave}
                        >
                            <Plus size={18} />
                        </button>
                    </div>
                </div>

                <div className="customform__group">
                    <label className="customform__label" htmlFor="username">
                        Username: <span className="nowrap">[3-20 letters]</span>
                    </label>
                    <input
                        className={`customform__input ${validUserClass}`}
                        id="username"
                        name="username"
                        type="text"
                        autoComplete="off"
                        value={username}
                        onChange={onUsernameChanged}
                    />
                </div>

                <div className="customform__group">
                    <label className="customform__label" htmlFor="password">
                        Password: <span className="nowrap">[4-12 chars incl. !@#$%]</span>
                    </label>
                    <input
                        className={`customform__input ${validPwdClass}`}
                        id="password"
                        name="password"
                        type="password"
                        value={password}
                        onChange={onPasswordChanged}
                    />
                </div>

                <div className="customform__group">
                    <label className="customform__label" htmlFor="roles">
                        ASSIGNED ROLE:
                    </label>
                    <select
                        id="roles"
                        name="roles"
                        className={`customform__select ${validRolesClass}`}
                        multiple={false}
                        size="1"
                        value={roles[0] || ''}
                        onChange={onRolesChanged}
                    >
                        {options}
                    </select>
                </div>
            </form>
        </>

    )

    return content
}
export default NewUserForm