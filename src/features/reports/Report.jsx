import { useNavigate } from 'react-router-dom'
import { useGetReportsQuery } from './reportsApiSlice.jsx'
import { memo } from 'react'
import { Eye } from 'lucide-react'

const formatISTDateTime = (dateValue) => {
    if (!dateValue) return ''
    return new Date(dateValue).toLocaleString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
        timeZone: 'Asia/Kolkata',
    })
}


const Report = ({ reportId }) => {

    const { report } = useGetReportsQuery("reportsList", {
        selectFromResult: ({ data }) => ({
            report: data?.entities[reportId]
        }),
    })

    const navigate = useNavigate()

    if (report) {

        const created = formatISTDateTime(report.createdAt)

        const reportGlimpse = report.text?.length > 50
            ? `${report.text.slice(0, 50)}...`
            : report.text || ''

        const updated = new Date(report.updatedAt).toLocaleString('en-IN', { day: 'numeric', month: 'long', timeZone: 'Asia/Kolkata', })

        const handleEdit = () => navigate(`/dash/reports/${reportId}`)


        return (
            <tr className="customtable__row">
                <td className="customtable__cell customtable__username">{report.username}</td>
                <td className="customtable__cell customtable__title">{report.title}</td>
                <td
                    className="customtable__cell customtable__glimpse"
                    title={report.text}
                >
                    {reportGlimpse}
                </td>

                <td className="customtable__cell customtable__created">{created}</td>

                <td className="customtable__cell">
                    <button
                        className="icon-button customtable__button"
                        onClick={handleEdit}
                    >
                        <Eye size={17} />
                    </button>
                </td>

            </tr>
        )

    } else return null
}

const memoizedReport = memo(Report)

export default memoizedReport