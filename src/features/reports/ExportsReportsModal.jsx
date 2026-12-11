import { useState, useMemo } from 'react'
import * as XLSX from 'xlsx'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { Download, X, FileSpreadsheet, FileText } from 'lucide-react'

const AVAILABLE_COLUMNS = [
    { key: 'ticket', label: 'Ticket #' },
    { key: 'title', label: 'Title' },
    { key: 'text', label: 'Description' },
    { key: 'username', label: 'Reported By' },
    { key: 'createdAt', label: 'Created Date & Time' }
]

const ExportReportsModal = ({ reports, onClose }) => {
    // Column selection state (all checked by default)
    const [selectedCols, setSelectedCols] = useState(
        AVAILABLE_COLUMNS.map((col) => col.key)
    )

    // Time filter state: 'day' | 'week' | 'month' | 'all'
    const [timeRange, setTimeRange] = useState('day')
    const [selectedDate, setSelectedDate] = useState(
        new Date().toISOString().split('T')[0] // YYYY-MM-DD
    )
    const [selectedMonth, setSelectedMonth] = useState(
        new Date().toISOString().slice(0, 7) // YYYY-MM
    )

    // File format state: 'excel' | 'pdf'
    const [format, setFormat] = useState('excel')
    const [errorMsg, setErrorMsg] = useState('')

    const toggleColumn = (key) => {
        setSelectedCols((prev) =>
            prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
        )
    }

    // Filter reports based on selected Day, Week, Month, or All
    const filteredReports = useMemo(() => {
        if (!reports?.length) return []
        if (timeRange === 'all') return reports

        return reports.filter((report) => {
            const reportDate = new Date(report.createdAt)

            if (timeRange === 'day') {
                const target = new Date(selectedDate)
                return (
                    reportDate.getFullYear() === target.getFullYear() &&
                    reportDate.getMonth() === target.getMonth() &&
                    reportDate.getDate() === target.getDate()
                )
            }

            if (timeRange === 'week') {
                // 7-day window ending on selectedDate (inclusive)
                const end = new Date(selectedDate)
                end.setHours(23, 59, 59, 999)
                const start = new Date(end)
                start.setDate(end.getDate() - 6)
                start.setHours(0, 0, 0, 0)
                return reportDate >= start && reportDate <= end
            }

            if (timeRange === 'month') {
                const [year, month] = selectedMonth.split('-').map(Number)
                return (
                    reportDate.getFullYear() === year &&
                    reportDate.getMonth() + 1 === month
                )
            }

            return true
        })
    }, [reports, timeRange, selectedDate, selectedMonth])

    // Format a single cell value cleanly
    const formatCellValue = (report, colKey) => {
        switch (colKey) {
            case 'ticket':
                return `#${report.ticket}`
            case 'title':
                return report.title || ''
            case 'text':
                return report.text || ''
            case 'username':
                return report.username || 'Unknown'
            case 'createdAt':
                return new Date(report.createdAt).toLocaleString('en-IN')
            default:
                return ''
        }
    }

    const handleExport = () => {
        setErrorMsg('')

        if (selectedCols.length === 0) {
            setErrorMsg('Please select at least one column to export.')
            return
        }

        if (filteredReports.length === 0) {
            setErrorMsg('No reports found for the selected time period.')
            return
        }

        // Preserve column order from AVAILABLE_COLUMNS
        const activeColumns = AVAILABLE_COLUMNS.filter((c) =>
            selectedCols.includes(c.key)
        )

        const fileLabel =
            timeRange === 'day'
                ? selectedDate
                : timeRange === 'week'
                ? `week-ending-${selectedDate}`
                : timeRange === 'month'
                ? selectedMonth
                : 'all-reports'

        if (format === 'excel') {
            const rows = filteredReports.map((report) => {
                const rowObj = {}
                activeColumns.forEach((col) => {
                    rowObj[col.label] = formatCellValue(report, col.key)
                })
                return rowObj
            })

            const worksheet = XLSX.utils.json_to_sheet(rows)
            const workbook = XLSX.utils.book_new()
            XLSX.utils.book_append_sheet(workbook, worksheet, 'Security Reports')
            XLSX.writeFile(workbook, `ShieldOS_Reports_${fileLabel}.xlsx`)
        } else {
            const doc = new jsPDF({ orientation: 'landscape' })

            doc.setFontSize(14)
            doc.text('ShieldOS - Security Operations Report', 14, 15)
            doc.setFontSize(10)
            doc.text(
                `Period: ${fileLabel} | Total Reports: ${filteredReports.length}`,
                14,
                22
            )

            const head = [activeColumns.map((col) => col.label)]
            const body = filteredReports.map((report) =>
                activeColumns.map((col) => formatCellValue(report, col.key))
            )

            autoTable(doc, {
                startY: 28,
                head,
                body,
                styles: { fontSize: 8.5, cellPadding: 3 },
                headStyles: { fillColor: [15, 23, 42] }
            })

            doc.save(`ShieldOS_Reports_${fileLabel}.pdf`)
        }

        onClose()
    }

    return (
        <div className="export-modal__overlay">
            <div className="export-modal__dialog">
                <div className="export-modal__header">
                    <h3 className="export-modal__title">Export Security Reports</h3>
                    <button
                        type="button"
                        onClick={onClose}
                        className="customform__btn customform__btn--back export-modal__close-btn"
                    >
                        <X size={16} />
                    </button>
                </div>

                {errorMsg && <p className="errmsg export-modal__error">{errorMsg}</p>}

                {/* 1. Time Period */}
                <div>
                    <label className="customform__label">1. Select Time Period:</label>
                    <div className="export-modal__range-group">
                        {[
                            { id: 'day', label: 'Single Day' },
                            { id: 'week', label: 'Single Week (7 Days)' },
                            { id: 'month', label: 'Single Month' },
                            { id: 'all', label: 'All Time' }
                        ].map((opt) => (
                            <button
                                key={opt.id}
                                type="button"
                                onClick={() => setTimeRange(opt.id)}
                                className={`customform__btn customform__btn--back export-modal__range-btn ${
                                    timeRange === opt.id ? 'export-modal__range-btn--active' : ''
                                }`}
                            >
                                {opt.label}
                            </button>
                        ))}
                    </div>

                    {(timeRange === 'day' || timeRange === 'week') && (
                        <div className="export-modal__date-picker">
                            <small className="export-modal__date-label">
                                {timeRange === 'day' ? 'Choose Date:' : 'Choose Week End Date:'}
                            </small>
                            <input
                                type="date"
                                className="customform__input"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                            />
                        </div>
                    )}

                    {timeRange === 'month' && (
                        <div className="export-modal__date-picker">
                            <small className="export-modal__date-label">
                                Choose Month:
                            </small>
                            <input
                                type="month"
                                className="customform__input"
                                value={selectedMonth}
                                onChange={(e) => setSelectedMonth(e.target.value)}
                            />
                        </div>
                    )}
                </div>

                {/* 2. Columns Selection */}
                <div>
                    <label className="customform__label">2. Select Columns to Export:</label>
                    <div className="export-modal__columns-grid">
                        {AVAILABLE_COLUMNS.map((col) => (
                            <label key={col.key} className="export-modal__checkbox-label">
                                <input
                                    type="checkbox"
                                    checked={selectedCols.includes(col.key)}
                                    onChange={() => toggleColumn(col.key)}
                                />
                                {col.label}
                            </label>
                        ))}
                    </div>
                </div>

                {/* 3. File Format Selection */}
                <div>
                    <label className="customform__label">3. Choose File Format:</label>
                    <div className="export-modal__format-group">
                        <button
                            type="button"
                            onClick={() => setFormat('excel')}
                            className={`customform__btn customform__btn--back export-modal__format-btn ${
                                format === 'excel' ? 'export-modal__format-btn--excel-active' : ''
                            }`}
                        >
                            <FileSpreadsheet size={16} />
                            Excel (.xlsx)
                        </button>
                        <button
                            type="button"
                            onClick={() => setFormat('pdf')}
                            className={`customform__btn customform__btn--back export-modal__format-btn ${
                                format === 'pdf' ? 'export-modal__format-btn--pdf-active' : ''
                            }`}
                        >
                            <FileText size={16} />
                            PDF (.pdf)
                        </button>
                    </div>
                </div>

                {/* Summary & Export Trigger */}
                <div className="export-modal__footer">
                    <span className="export-modal__count">
                        Matching reports: <strong>{filteredReports.length}</strong>
                    </span>
                    <button
                        type="button"
                        onClick={handleExport}
                        className="customform__btn customform__btn--save"
                    >
                        <Download size={16} />
                        Download {format.toUpperCase()}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ExportReportsModal