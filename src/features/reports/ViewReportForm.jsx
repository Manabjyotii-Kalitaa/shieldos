import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useDeletereportMutation } from "./reportsApiSlice.jsx"
import useAuth from '../../hooks/useAuth.jsx'
import { Trash2, ArrowLeft } from 'lucide-react'
import useTitle from '../../hooks/useTitle.jsx'

const ViewReportForm = ({ report }) => {

    useTitle('ShieldOS | Report')

    const { isOfficer } = useAuth()
    const navigate = useNavigate()

    const [deleteReport, {
        isLoading: isDelLoading,
        isSuccess: isDelSuccess,
        isError: isDelError,
        error: delerror
    }] = useDeletereportMutation()

    const canDelete = isOfficer && !isDelLoading

    const onDeleteReportClicked = async () => {
        await deleteReport({ id: report.id })
    }

    useEffect(() => {

        if (isDelSuccess) {
            navigate('/dash/reports')
        }

    }, [isDelSuccess, navigate])

    const errClass = (isDelError) ? "errmsg" : "offscreen"
    const errContent = (delerror?.data?.message) ?? ''
    return (

        <>
            <p className={errClass}>{errContent}</p>

            <form className="customform" onSubmit={(e) => e.preventDefault()}>
                <div className="customform__title-row">
                    <h2>Detail Report #{report.ticket}</h2>
                    <div className="customform__action-buttons">
                        <button
                            type="button"
                            className="customform__btn customform__btn--delete"
                            title="Delete"
                            disabled={!canDelete}
                            onClick={onDeleteReportClicked}
                        >
                            <Trash2 size={18} />
                        </button>
                        <button
                            type="button"
                            className="customform__btn customform__btn--back"
                            onClick={() => navigate('/dash/reports')}
                            title="Back to Reports"
                        >
                            <ArrowLeft size={18} />
                        </button>
                    </div>
                </div>

                <div className="customform__group">
                    <label className="customform__label" htmlFor="report-title">
                        Title:
                    </label>
                    <input
                        className="customform__input"
                        id="report-title"
                        type="text"
                        value={report.title || ''}
                        readOnly
                    />
                </div>

                <div className="customform__group">
                    <label className="customform__label" htmlFor="report-text">
                        Report:
                    </label>
                    <textarea
                        className="customform__textarea"
                        id="report-text"
                        value={report.text || ''}
                        readOnly
                    />
                </div>

                {/* Add your remaining report fields here wrapped in <div className="customform__group"> */}
            </form>
        </>

    )
}

export default ViewReportForm
