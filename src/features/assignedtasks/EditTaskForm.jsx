import { useState, useEffect } from "react"
import { useUpdateassignedtaskMutation, useDeleteassignedtaskMutation } from "./assignedtasksApiSlice.jsx"
import { useNavigate } from "react-router-dom"
import useAuth from '../../hooks/useAuth.jsx'
import { Save, Trash2 } from 'lucide-react'
import useTitle from '../../hooks/useTitle.jsx'

const formatISTDateTime = (dateValue) => {
    if (!dateValue) return '—'
    return new Date(dateValue).toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
        hour12: true
    })
}

const EditTaskForm = ({ assignedtask, users }) => {
    useTitle('ShieldOS | Tasks')
    const MAX_TEXT_LENGTH = 1000
    const { username, isOfficer } = useAuth()

    const [updateTAsk, {
        isLoading,
        isSuccess,
        isError,
        error
    }] = useUpdateassignedtaskMutation()

    const [deleteTask, {
        isLoading: isDelLoading,
        isSuccess: isDelSuccess,
        isError: isDelError,
        error: delerror
    }] = useDeleteassignedtaskMutation()

    const navigate = useNavigate()

    const [title, setTitle] = useState(assignedtask.title)
    const [text, setText] = useState(assignedtask.text)
    const [completed, setCompleted] = useState(assignedtask.completed)
    const [userId, setUserId] = useState(assignedtask.user)

    useEffect(() => {
        if (isSuccess || isDelSuccess) {
            setTitle('')
            setText('')
            setUserId('')
            navigate('/dash/tasks')
        }
    }, [isSuccess, isDelSuccess, navigate])

    const onTitleChanged = e => setTitle(e.target.value)
    const onTextChanged = e => setText(e.target.value)
    const onCompletedChanged = () => setCompleted(prev => !prev)

    const canEditDetails = isOfficer
    const canToggleCompleted = username === assignedtask.username
    const canSave = [title, text, userId].every(Boolean) && (canEditDetails || canToggleCompleted) && !isLoading
    const canDelete = isOfficer && !isDelLoading && !isLoading

    const onSaveNoteClicked = async () => {
        if (canSave) {
            await updateTAsk({ id: assignedtask.id, user: userId, title, text, completed })
        }
    }

    const onDeleteNoteClicked = async () => {
        await deleteTask({ id: assignedtask.id })
    }

    const created = formatISTDateTime(assignedtask.createdAt)
    const completedDisplay = assignedtask.completed
        ? formatISTDateTime(assignedtask.updatedAt)
        : '—'

    const options = users.map(user => (
        <option key={user.id} value={user.id}>
            {user.username}
        </option>
    ))

    const errClass = (isError || isDelError) ? "errmsg" : "offscreen"
    const validTitleClass = !title ? "customform__input--incomplete" : ''
    const validTextClass = !text ? "customform__input--incomplete" : ''

    const errContent = (error?.data?.message || delerror?.data?.message) ?? ''

    return (
        <>
            <p className={errClass}>{errContent}</p>

            <form className="customform" onSubmit={e => e.preventDefault()}>
                <div className="customform__title-row">
                    <h2>Edit Task #{assignedtask.ticket}</h2>
                    <div className="customform__action-buttons">
                        <button
                            type="button"
                            className="customform__btn customform__btn--save"
                            title="Save"
                            onClick={onSaveNoteClicked}
                            disabled={!canSave}
                        >
                            <Save size={18} />
                        </button>
                        
                        <button
                            type="button"
                            className="customform__btn customform__btn--delete"
                            title="Delete"
                            disabled={!canDelete}
                            onClick={onDeleteNoteClicked}
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>
                </div>

                <div className="customform__group">
                    <label className="customform__label" htmlFor="note-title">
                        Title:
                    </label>
                    <input
                        className={`customform__input ${validTitleClass}`}
                        id="note-title"
                        name="title"
                        type="text"
                        autoComplete="off"
                        value={title}
                        readOnly={!canEditDetails}
                        onChange={onTitleChanged}
                    />
                </div>

                <div className="customform__group">
                    <label className="customform__label" htmlFor="note-text">
                        Description:
                    </label>
                    <textarea
                        className={`customform__textarea ${validTextClass}`}
                        id="note-text"
                        name="text"
                        value={text}
                        maxLength={MAX_TEXT_LENGTH}
                        readOnly={!canEditDetails}
                        onChange={onTextChanged}
                    />
                    <span className="customform__meta" style={{ alignSelf: 'flex-end' }}>
                        {text.length} / {MAX_TEXT_LENGTH}
                    </span>
                </div>

                <div className="customform__row">
                    <div className="customform__group">
                        <label className="customform__label customform__checkbox-container" htmlFor="note-completed">
                            <input
                                className="customform__checkbox"
                                id="note-completed"
                                name="completed"
                                type="checkbox"
                                checked={completed}
                                disabled={!canToggleCompleted}
                                onChange={onCompletedChanged}
                            />
                            WORK COMPLETE
                        </label>
                        {!canToggleCompleted && (
                            <span className="customform__meta">
                                Only {assignedtask.username} can mark this task as completed.
                            </span>
                        )}

                        
                    </div>

                    <div className="customform__group">
                        <p className="customform__meta">Created:<br />{created}</p>
                        <p className="customform__meta">Completed:<br />{completedDisplay}</p>
                    </div>
                </div>
            </form>
        </>
    )
}

export default EditTaskForm