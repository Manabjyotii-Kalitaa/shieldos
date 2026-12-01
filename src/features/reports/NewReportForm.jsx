import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useAddNewreportMutation } from "./reportsApiSlice.jsx"
import useAuth from "../../hooks/useAuth.jsx"
import { Plus } from 'lucide-react'
import useTitle from '../../hooks/useTitle.jsx'


const NewReportForm = ({ users }) => {

    useTitle('ShieldOS | Report')

    const MAX_TEXT_LENGTH = 2000
    const { username } = useAuth()
    const currentUser = users?.find(user => user.username === username)

    const [addNewReport, {
        isLoading,
        isSuccess,
        isError,
        error
    }] = useAddNewreportMutation()

    const navigate = useNavigate()

    const [title, setTitle] = useState('')
    const [text, setText] = useState('')
    const [userId, setUserId] = useState(currentUser?.id || '')

    useEffect(() => {
        if (currentUser?.id) {
            setUserId(currentUser.id)
        }
    }, [currentUser])

    useEffect(() => {
        if (isSuccess) {
            setTitle('')
            setText('')
            setUserId('')
            navigate('/dash/reports')
        }
    }, [isSuccess, navigate])

    const onTitleChanged = e => setTitle(e.target.value)
    const onTextChanged = e => setText(e.target.value)

    const canSave = [title, text, userId].every(Boolean) && !isLoading

    const onSaveReportClicked = async (e) => {
        e.preventDefault()
        if (canSave) {
            await addNewReport({ user: userId, title, text })
        }
    }

    const errClass = isError ? "errmsg" : "offscreen"
    const validTitleClass = !title ? "customform__input--incomplete" : ''
    const validTextClass = !text ? "customform__input--incomplete" : ''

    const content = (
 
        <>
            <p className={errClass}>{error?.data?.message}</p>

            <form className="customform" onSubmit={onSaveReportClicked}>
                <div className="customform__title-row">
                    <h2>Add a Report</h2>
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
            </form>
        </>


    )

    return content
}

export default NewReportForm
