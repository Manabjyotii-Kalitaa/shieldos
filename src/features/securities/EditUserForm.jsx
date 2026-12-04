import { useState, useEffect } from "react"
import { useUpdateUserMutation, useDeleteUserMutation } from "./usersApiSlice"
import useAuth from '../../hooks/useAuth.jsx'
import { useNavigate } from "react-router-dom"
import { ROLES } from "../../config/roles"
import { Save, Trash2 } from 'lucide-react'
import useTitle from '../../hooks/useTitle.jsx'



const USER_REGEX = /^[A-z]{3,20}$/
const PWD_REGEX = /^[A-z0-9!@#$%]{4,12}$/

const EditUserForm = ({ user }) => {

    useTitle('ShieldOS | Member')
    const { isOfficer } = useAuth()
    const isProtectedAdmin = user.username?.trim().toLowerCase() === 'admin'

    const [updateUser, {
        isLoading,
        isSuccess,
        isError,
        error
    }] = useUpdateUserMutation()

    const [deleteUser, {
        isLoading: isDelLoading,
        isSuccess: isDelSuccess,
        isError: isDelError,
        error: delerror
    }] = useDeleteUserMutation()

    const canDelete = isOfficer && !isDelLoading

    const navigate = useNavigate()

    const [username, setUsername] = useState(user.username)
    const [validUsername, setValidUsername] = useState(false)
    const [password, setPassword] = useState('')
    const [validPassword, setValidPassword] = useState(false)
    const [roles, setRoles] = useState(user?.roles?.[0] ?? ROLES.Securityguard) //checkings
    const [active, setActive] = useState(user.active)

    useEffect(() => {
        setValidUsername(USER_REGEX.test(username))
    }, [username])

    useEffect(() => {
        setValidPassword(PWD_REGEX.test(password))
    }, [password])

    useEffect(() => {
        // console.log(isSuccess)
        if (isSuccess || isDelSuccess) {
            setUsername('')
            setPassword('')
            setRoles([])
            navigate('/dash/securities')
        }

    }, [isSuccess, isDelSuccess, navigate])

    const onUsernameChanged = e => setUsername(e.target.value)
    const onPasswordChanged = e => setPassword(e.target.value)

    const onRolesChanged = e => {
        const values = Array.from(
            e.target.selectedOptions,
            (option) => option.value
        )
        setRoles(values)
    }

    const onActiveChanged = () => setActive(prev => !prev)

    const onSaveUserClicked = async (e) => {
        if (password) {
            await updateUser({ id: user.id, username, password, roles, active })
        } else {
            await updateUser({ id: user.id, username, roles, active })
        }
    }

    const onDeleteUserClicked = async () => {
        await deleteUser({ id: user.id })
    }

    const options = Object.values(ROLES).map(role => {
        return (
            <option
                key={role}
                value={role}

            > {role}</option >
        )
    })

    let canSave
    if (password) {
        canSave = [roles.length, validUsername, validPassword].every(Boolean) && !isLoading
    } else {
        canSave = [roles.length, validUsername].every(Boolean) && !isLoading
    }

    const errClass = (isError || isDelError) ? "errmsg" : "offscreen"
    const validUserClass = !validUsername ? 'customform__input--incomplete' : ''
    const validPwdClass = password && !validPassword ? 'customform__input--incomplete' : ''
    const validRolesClass = !Boolean(roles.length) ? 'customform__input--incomplete' : ''

    const errContent = (error?.data?.message || delerror?.data?.message) ?? ''


    const content = (

        <>
            <p className={errClass}>{errContent}</p>

            <form className="customform" onSubmit={e => e.preventDefault()}>
                <div className="customform__title-row">
                    <h2>Edit Member details</h2>
                    {!isProtectedAdmin && (
                        <div className="customform__action-buttons">
                            <button
                                type="button"
                                className="customform__btn customform__btn--save"
                                title="Save"
                                onClick={onSaveUserClicked}
                                disabled={!canSave}
                            >
                                <Save size={18} />
                            </button>

                            <button
                                type="button"
                                className="customform__btn customform__btn--delete"
                                title="Delete"
                                disabled={!canDelete}
                                onClick={onDeleteUserClicked}
                            >
                                <Trash2 size={18} />
                            </button>

                        </div>
                    )}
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
                        Password: <span className="nowrap">[empty = no change]</span> <span className="nowrap">[4-12 chars incl. !@#$%]</span>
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

                <div className="customform__row">
                    <div className="customform__group">
                        <label className="customform__label" htmlFor="roles">
                            ASSIGNED ROLES:
                        </label>
                        <select
                            id="roles"
                            name="roles"
                            className={`customform__select ${validRolesClass}`}
                            multiple={false}
                            size="1"
                            value={roles}
                            onChange={onRolesChanged}
                        >
                            {options}
                        </select>
                    </div>

                    <div className="customform__group">
                        <span className="customform__label">STATUS:</span>
                        <label className="customform__checkbox-container" htmlFor="user-active">
                            <input
                                className="customform__checkbox"
                                id="user-active"
                                name="user-active"
                                type="checkbox"
                                checked={active}
                                onChange={onActiveChanged}
                            />
                            ACTIVE
                        </label>
                    </div>
                </div>
            </form>
        </>

    )

    return content
}
export default EditUserForm