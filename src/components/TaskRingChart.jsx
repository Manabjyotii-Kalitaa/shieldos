// frontend/src/components/TaskRingChart.jsx

const TaskRingChart = ({ openCount, completedCount, totalCount }) => {
    const size = 64
    const strokeWidth = 8
    const center = size / 2
    const radius = center - strokeWidth / 2
    const circumference = 2 * Math.PI * radius

    const completedRatio = totalCount > 0 ? completedCount / totalCount : 0
    const openRatio = totalCount > 0 ? openCount / totalCount : 0

    const completedDash = completedRatio * circumference
    const openDash = openRatio * circumference

    // ShieldOS Theme Palette
    const COMPLETED_COLOR = '#38bdf8' // Electric Cyan
    const OPEN_COLOR = '#a855f7'      // Neon Violet
    const TRACK_COLOR = '#162032'     // Deep Navy Slate track

    return (
        <div
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.85rem',
                marginLeft: 'auto',
                paddingLeft: '0.75rem'
            }}
        >
            {/* Ring (Donut) SVG */}
            <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
                <svg
                    width={size}
                    height={size}
                    style={{
                        transform: 'rotate(-90deg)',
                        filter: 'drop-shadow(0 0 6px rgba(56, 189, 248, 0.25))'
                    }}
                >
                    {/* Base track */}
                    <circle
                        cx={center}
                        cy={center}
                        r={radius}
                        fill="transparent"
                        stroke={TRACK_COLOR}
                        strokeWidth={strokeWidth}
                    />
                    {/* Completed segment (Electric Cyan) */}
                    {completedCount > 0 && (
                        <circle
                            cx={center}
                            cy={center}
                            r={radius}
                            fill="transparent"
                            stroke={COMPLETED_COLOR}
                            strokeWidth={strokeWidth}
                            strokeDasharray={`${completedDash} ${circumference}`}
                            strokeDashoffset={0}
                            strokeLinecap="butt"
                        >
                            <title>Completed: {completedCount}</title>
                        </circle>
                    )}
                    {/* Open / Active segment (Neon Violet) */}
                    {openCount > 0 && (
                        <circle
                            cx={center}
                            cy={center}
                            r={radius}
                            fill="transparent"
                            stroke={OPEN_COLOR}
                            strokeWidth={strokeWidth}
                            strokeDasharray={`${openDash} ${circumference}`}
                            strokeDashoffset={-completedDash}
                            strokeLinecap="butt"
                        >
                            <title>Open: {openCount}</title>
                        </circle>
                    )}
                </svg>

                {/* Center Percentage */}
                <span
                    style={{
                        position: 'absolute',
                        inset: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: '#38bdf8'
                    }}
                >
                    {totalCount > 0 ? `${Math.round(completedRatio * 100)}%` : '0%'}
                </span>
            </div>

            {/* Legends */}
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.35rem',
                    fontSize: '0.78rem',
                    color: '#94a3b8',
                    whiteSpace: 'nowrap'
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <span
                        style={{
                            width: '9px',
                            height: '9px',
                            borderRadius: '50%',
                            backgroundColor: COMPLETED_COLOR,
                            boxShadow: '0 0 6px rgba(56, 189, 248, 0.6)',
                            display: 'inline-block'
                        }}
                    />
                    <span>Completed: <strong style={{ color: '#f8fafc' }}>{completedCount}</strong></span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <span
                        style={{
                            width: '9px',
                            height: '9px',
                            borderRadius: '50%',
                            backgroundColor: OPEN_COLOR,
                            boxShadow: '0 0 6px rgba(168, 85, 247, 0.6)',
                            display: 'inline-block'
                        }}
                    />
                    <span>Open: <strong style={{ color: '#f8fafc' }}>{openCount}</strong></span>
                </div>
            </div>
        </div>
    )
}

export default TaskRingChart