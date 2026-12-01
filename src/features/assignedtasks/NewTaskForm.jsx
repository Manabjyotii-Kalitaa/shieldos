import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useAddNewassignedtaskMutation } from "./assignedtasksApiSlice.jsx"
import { Plus } from 'lucide-react'
import useTitle from '../../hooks/useTitle.jsx'



const NewTaskForm = ({ users }) => {

    useTitle('ShieldOS | Tasks')
    const MAX_TEXT_LENGTH = 1000
    const [addNewTAsk, {
        isLoading,
        isSuccess,
        isError,
        error
    }] = useAddNewassignedtaskMutation()

    const navigate = useNavigate()

    const [title, setTitle] = useState('')
    const [text, setText] = useState('')
    const [userId, setUserId] = useState(users[0].id)

    useEffect(() => {
        if (isSuccess) {
            setTitle('')
            setText('')
            setUserId('')
            navigate('/dash/tasks')
        }
    }, [isSuccess, navigate])

    const onTitleChanged = e => setTitle(e.target.value)
    const onTextChanged = e => setText(e.target.value)
    const onUserIdChanged = e => setUserId(e.target.value)

    const canSave = [title, text, userId].every(Boolean) && !isLoading

    const onSaveNoteClicked = async (e) => {
        e.preventDefault()
        if (canSave) {
            await addNewTAsk({ user: userId, title, text })
        }
    }

    const options = users.map(user => {
        return (
            <option
                key={user.id}
                value={user.id}
            > {user.username}</option >
        )
    })

    const errClass = isError ? "errmsg" : "offscreen"
    const validTitleClass = !title ? "customform__input--incomplete" : ''
    const validTextClass = !text ? "customform__input--incomplete" : ''

    const content = (

        <>
            <p className={errClass}>{error?.data?.message}</p>

            <form className="customform" onSubmit={onSaveNoteClicked}>
                <div className="customform__title-row">
                    <h2>Add a task</h2>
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
                    <label className="customform__label" htmlFor="title">
                        Title:
                    </label>
                    <input
                        className={`customform__input ${validTitleClass}`}
                        id="title"
                        name="title"
                        type="text"
                        autoComplete="off"
                        value={title}
                        onChange={onTitleChanged}
                    />
                </div>

                <div className="customform__group">
                    <label className="customform__label" htmlFor="text">
                        Description:
                    </label>
                    <textarea
                        className={`customform__textarea ${validTextClass}`}
                        id="text"
                        name="text"
                        value={text}
                        maxLength={MAX_TEXT_LENGTH}
                        onChange={onTextChanged}
                    />
                    <span className="customform__meta" style={{ alignSelf: 'flex-end' }}>
                        {text.length} / {MAX_TEXT_LENGTH}
                    </span>
                </div>

                <div className="customform__group">
                    <label className="customform__label" htmlFor="username">
                        ASSIGNED TO:
                    </label>
                    <select
                        id="username"
                        name="username"
                        className="customform__select"
                        value={userId}
                        onChange={onUserIdChanged}
                    >
                        {options}
                    </select>
                </div>
            </form>
        </>

    )

    return content
}

export default NewTaskForm