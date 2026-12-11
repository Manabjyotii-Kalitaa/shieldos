import { useState, useEffect, useRef } from "react"
import { useNavigate } from "react-router-dom"
import { useAddNewreportMutation } from "./reportsApiSlice.jsx"
import useAuth from "../../hooks/useAuth.jsx"
import { Plus, Upload, Eye, X, FileText } from 'lucide-react'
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
    const fileInputRef = useRef(null)

    const [title, setTitle] = useState('')
    const [text, setText] = useState('')
    const [userId, setUserId] = useState(currentUser?.id || '')
    // Attachment states: max 2 images, max 1 PDF
    const [images, setImages] = useState([]) // [{ file, preview }]
    const [pdfFile, setPdfFile] = useState(null) // { file, preview, name }
    const [fileError, setFileError] = useState('')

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
            setImages([])
            setPdfFile(null)
            navigate('/dash/reports')
        }
    }, [isSuccess, navigate])

    const onTitleChanged = e => setTitle(e.target.value)
    const onTextChanged = e => setText(e.target.value)

    const canSave = [title, text, userId].every(Boolean) && !isLoading

    // Handle selecting up to 2 images and 1 PDF
    const handleFileChange = (e) => {
        setFileError('')
        const selectedFiles = Array.from(e.target.files)

        let nextImages = [...images]
        let nextPdf = pdfFile

        for (const file of selectedFiles) {
            if (file.type.startsWith('image/')) {
                if (nextImages.length >= 2) {
                    setFileError('Maximum 2 images allowed per report.')
                    continue
                }
                nextImages.push({
                    file,
                    preview: URL.createObjectURL(file)
                })
            } else if (file.type === 'application/pdf') {
                if (nextPdf) {
                    setFileError('Maximum 1 PDF allowed. Delete the current PDF first to re-upload.')
                    continue
                }
                nextPdf = {
                    file,
                    preview: URL.createObjectURL(file),
                    name: file.name
                }
            } else {
                setFileError('Only image files (JPG, PNG, WEBP) and PDF files are allowed.')
            }
        }

        setImages(nextImages)
        setPdfFile(nextPdf)
        e.target.value = '' // Reset input so the same file can be re-selected after deleting
    }

    // Delete an image so user can remove or re-upload
    const handleRemoveImage = (indexToRemove) => {
        setImages((prev) => {
            const target = prev[indexToRemove]
            if (target?.preview) URL.revokeObjectURL(target.preview)
            return prev.filter((_, idx) => idx !== indexToRemove)
        })
        setFileError('')
    }

    // Delete the PDF so user can remove or re-upload
    const handleRemovePdf = () => {
        if (pdfFile?.preview) URL.revokeObjectURL(pdfFile.preview)
        setPdfFile(null)
        setFileError('')
    }

    const onSaveReportClicked = async (e) => {
        e.preventDefault()
        if (!canSave) return

        const formData = new FormData()
        formData.append('user', userId)
        formData.append('title', title)
        formData.append('text', text)

        images.forEach((img) => {
            if (img.file) formData.append('images', img.file)
        })

        if (pdfFile?.file) {
            formData.append('pdf', pdfFile.file)
        }

        await addNewReport(formData)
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
                    <span className="customform__meta new-report__char-count">
                        {text.length} / {MAX_TEXT_LENGTH}
                    </span>
                </div>

                <div className="customform__group">
                    <label className="customform__label">
                        Attachments ({images.length}/2 Images, {pdfFile ? '1' : '0'}/1 PDF):
                    </label>

                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*,.pdf"
                        multiple
                        onChange={handleFileChange}
                        className="new-report__file-input"
                    />

                    <button
                        type="button"
                        className="customform__btn customform__btn--back new-report__upload-btn"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={images.length >= 2 && Boolean(pdfFile)}
                    >
                        <Upload size={16} />
                        Upload
                    </button>

                    {fileError && <p className="errmsg new-report__file-error">{fileError}</p>}

                    {/* Image Previews */}
                    {images.length > 0 && (
                        <div className="new-report__images-grid">
                            {images.map((img, idx) => (
                                <div key={idx} className="new-report__image-card">
                                    <a href={img.preview} target="_blank" rel="noreferrer" title="Preview full image">
                                        <img
                                            src={img.preview}
                                            alt={`Attachment ${idx + 1}`}
                                            className="new-report__thumbnail"
                                        />
                                    </a>
                                    <div className="new-report__image-actions">
                                        <a
                                            href={img.preview}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="customform__btn customform__btn--back new-report__btn-sm"
                                            title="Preview Image"
                                        >
                                            <Eye size={13} />
                                        </a>
                                        <button
                                            type="button"
                                            className="customform__btn customform__btn--delete new-report__btn-sm"
                                            onClick={() => handleRemoveImage(idx)}
                                            title="Delete Image"
                                        >
                                            <X size={13} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* PDF Preview */}
                    {pdfFile && (
                        <div className="new-report__pdf-row">
                            <span className="new-report__pdf-name">
                                <FileText size={16} className="new-report__pdf-icon" />
                                {pdfFile.name}
                            </span>
                            <div className="new-report__pdf-actions">
                                <a
                                    href={pdfFile.preview}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="customform__btn customform__btn--back new-report__btn-md"
                                >
                                    <Eye size={14} />
                                    Preview
                                </a>
                                <button
                                    type="button"
                                    className="customform__btn customform__btn--delete new-report__btn-md"
                                    onClick={handleRemovePdf}
                                >
                                    <X size={14} />
                                    Delete
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </form>
        </>
    )

    return content
}

export default NewReportForm