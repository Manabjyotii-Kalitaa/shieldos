import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useDeletereportMutation, useAuditReportMutation } from "./reportsApiSlice.jsx"
import useAuth from '../../hooks/useAuth.jsx'
import { Trash2, ArrowLeft, Paperclip, FileText, ExternalLink, Lock, ShieldCheck } from 'lucide-react'
import useTitle from '../../hooks/useTitle.jsx'

const ViewReportForm = ({ report }) => {

    useTitle('ShieldOS | Report')

    const { isOfficer } = useAuth()
    const navigate = useNavigate()
    const [showFiles, setShowFiles] = useState(false)

    const [deleteReport, {
        isLoading: isDelLoading,
        isSuccess: isDelSuccess,
        isError: isDelError,
        error: delerror
    }] = useDeletereportMutation()

    const [auditReport, {
        data: auditData,
        isLoading: isAuditing,
        isError: isAuditError,
        error: auditError
    }] = useAuditReportMutation()

    const canDelete = isOfficer && !isDelLoading

    const onDeleteReportClicked = async () => {
        await deleteReport({ id: report.id })
    }

    const handleRunAudit = async () => {
        await auditReport(report.id)
    }

    useEffect(() => {
        if (isDelSuccess) {
            navigate('/dash/reports')
        }
    }, [isDelSuccess, navigate])

    const images = report.images || []
    const pdfFile = report.pdf?.url ? report.pdf : null
    const totalFiles = images.length + (pdfFile ? 1 : 0)

    const errClass = (isDelError) ? "errmsg" : "offscreen"
    const errContent = (delerror?.data?.message) ?? ''

    const statusBadgeClass = auditData?.complianceStatus === 'COMPLIANT'
        ? 'view-report__status-badge view-report__status-badge--compliant'
        : 'view-report__status-badge view-report__status-badge--noncompliant'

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

                {/* Attachments Section */}
                <div className="customform__group">
                    <button
                        type="button"
                        className="customform__btn customform__btn--back view-report__toggle-btn"
                        onClick={() => setShowFiles((prev) => !prev)}
                    >
                        <Paperclip size={16} />
                        {showFiles ? `Hide Files (${totalFiles})` : `View Files (${totalFiles})`}
                    </button>

                    {showFiles && (
                        <div className="view-report__files-box">
                            {totalFiles === 0 ? (
                                <p className="view-report__empty-text">
                                    No files attached to this report.
                                </p>
                            ) : (
                                <>
                                    {!isOfficer && (
                                        <span className="view-report__preview-notice">
                                            <Lock size={13} />
                                            Preview only — only Security Officers can open full files
                                        </span>
                                    )}

                                    {/* Images */}
                                    {images.length > 0 && (
                                        <div className="view-report__images-grid">
                                            {images.map((img, idx) =>
                                                isOfficer ? (
                                                    <a
                                                        key={img.public_id || idx}
                                                        href={img.url}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        title="Click to open full image"
                                                        className="view-report__image-card view-report__image-card--link"
                                                    >
                                                        <img
                                                            src={img.url}
                                                            alt={`Attachment ${idx + 1}`}
                                                            className="view-report__thumbnail"
                                                        />
                                                        <span className="view-report__image-caption">
                                                            Image {idx + 1} <ExternalLink size={11} />
                                                        </span>
                                                    </a>
                                                ) : (
                                                    <div
                                                        key={img.public_id || idx}
                                                        onContextMenu={(e) => e.preventDefault()}
                                                        className="view-report__image-card view-report__image-card--locked"
                                                    >
                                                        <img
                                                            src={img.url}
                                                            alt={`Thumbnail ${idx + 1}`}
                                                            draggable={false}
                                                            className="view-report__thumbnail view-report__thumbnail--locked"
                                                        />
                                                        <span className="view-report__image-caption">
                                                            Image {idx + 1}
                                                        </span>
                                                    </div>
                                                )
                                            )}
                                        </div>
                                    )}

                                    {/* PDF */}
                                    {pdfFile && (
                                        <div className="view-report__pdf-row">
                                            {isOfficer ? (
                                                <a
                                                    href={pdfFile.url}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    title="Click to open PDF"
                                                    className="view-report__pdf-link"
                                                >
                                                    <FileText size={16} />
                                                    <span>{pdfFile.name || 'Attached_Report.pdf'}</span>
                                                    <ExternalLink size={13} />
                                                </a>
                                            ) : (
                                                <span className="view-report__pdf-locked">
                                                    <FileText size={16} className="view-report__pdf-icon--locked" />
                                                    <span>{pdfFile.name || 'Attached_Report.pdf'}</span>
                                                </span>
                                            )}
                                        </div>
                                    )}
                                </>
                            )}
                        </div>
                    )}
                </div>

                {/* Officer-Only SOP RAG Audit Section */}
                {isOfficer && (
                    <div className="customform__group">
                        <button
                            type="button"
                            className="customform__btn customform__btn--save view-report__toggle-btn"
                            disabled={isAuditing}
                            onClick={handleRunAudit}
                        >
                            <ShieldCheck size={16} />
                            {isAuditing ? 'Running SOP Audit...' : 'Run SOP Audit'}
                        </button>

                        {isAuditError && (
                            <p className="errmsg view-report__audit-error">
                                {auditError?.data?.message || 'SOP Audit failed'}
                            </p>
                        )}

                        {auditData && (
                            <div className="view-report__audit-panel">
                                <div className="view-report__audit-header">
                                    SOP Compliance Audit (Ref: {auditData.sourceFile})
                                </div>

                                <div className="view-report__status-row">
                                    <strong>Compliance Status: </strong>
                                    <span className={statusBadgeClass}>
                                        {auditData.complianceStatus}
                                    </span>
                                </div>

                                {auditData.violations?.length > 0 ? (
                                    <div className="view-report__table-wrapper">
                                        <table className="view-report__table">
                                            <thead>
                                                <tr>
                                                    <th className="view-report__col-type">
                                                        Violation Type
                                                    </th>
                                                    <th className="view-report__col-ref">
                                                        SOP Rule Reference
                                                    </th>
                                                    <th className="view-report__col-desc">
                                                        Description of the Violated Rule
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {auditData.violations.map((item, idx) => (
                                                    <tr key={idx}>
                                                        <td className="view-report__cell-type">
                                                            {item.violationType}
                                                        </td>
                                                        <td className="view-report__cell-ref">
                                                            {item.sopRuleReference}
                                                        </td>
                                                        <td className="view-report__cell-desc">
                                                            {item.ruleDescription}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                ) : (
                                    <p className="view-report__compliant-msg">
                                        No SOP violations detected in this report.
                                    </p>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </form>
        </>
    )
}

export default ViewReportForm