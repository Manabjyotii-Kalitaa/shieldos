import { useState } from 'react'
import { useGetReportsQuery } from './reportsApiSlice.jsx'
import Report from './Report.jsx'
import useAuth from "../../hooks/useAuth.jsx"
import useTitle from '../../hooks/useTitle.jsx'
import { Download } from 'lucide-react'
import ExportReportsModal from './ExportsReportsModal.jsx'

const ReportsList = () => {

    useTitle('ShieldOS | Report')

    const { username, isOfficer, isSupervisor } = useAuth()
    const [showExportModal, setShowExportModal] = useState(false)

    const {
        data: reports,
        isLoading,
        isSuccess,
        isError,
        error
    } = useGetReportsQuery('reportsList', {
        pollingInterval: 15000,
        refetchOnFocus: true,
        refetchOnMountOrArgChange: true
    })

    let content

    if (isLoading) content = <p>Loading....</p>

    if (isError) {
        content = <p className="errmsg">{error?.data?.message}</p>
    }

    if (isSuccess) {

        const { ids, entities } = reports

        let filteredIds
        if (isOfficer || isSupervisor) {
            filteredIds = [...ids]
        } else {
            filteredIds = ids.filter(reportId => entities[reportId].username === username)
        }

        const allReportsArray = filteredIds.map(reportId => entities[reportId])
        const tableContent = ids?.length && filteredIds.map(reportId => <Report key={reportId} reportId={reportId} />)

        content = (
            <>
                {isOfficer && (
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'flex-end',
                            marginBottom: '0.75rem'
                        }}
                    >
                        <button
                            type="button"
                            className="customform__btn customform__btn--back"
                            onClick={() => setShowExportModal(true)}
                            title="Export Reports"
                        >
                            <Download size={16} />
                            Export
                        </button>
                    </div>
                )}

                {isOfficer && showExportModal && (
                    <ExportReportsModal
                        reports={allReportsArray}
                        onClose={() => setShowExportModal(false)}
                    />
                )}

                <div className="customtable-wrapper">
                    <table className="customtable customtable--reports">
                        <thead className="customtable__thead">
                            <tr>
                                <th scope="col" className="customtable__th customtable__username">Reported By</th>
                                <th scope="col" className="customtable__th customtable__title">Title</th>
                                <th scope="col" className="customtable__th customtable__glimpse">Details</th>
                                <th scope="col" className="customtable__th customtable__created">Created</th>
                                <th scope="col" className="customtable__th customtable__edit">View</th>
                            </tr>
                        </thead>
                        <tbody className="customtable__tbody">
                            {tableContent}
                        </tbody>
                    </table>
                </div>
            </>
        )
    }

    return content
}

export default ReportsList