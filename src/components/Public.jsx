import { Link } from 'react-router-dom'
import useTitle from '../hooks/useTitle.jsx'

const CORE_FEATURES = [
    {
        title: 'Multi-Tier Role-Based Access Control (RBAC)',
        description:
            'Dedicated workflows and strict permission boundaries ensuring every team member accesses only the actions they are authorized to perform.',
    },
    {
        title: 'AI Operations Assistant (MCP-Powered)',
        description:
            'Manage operations using plain English. Generate incident reports, assign shift tasks, and query live records instantly through an embedded assistant powered by the Model Context Protocol (MCP).',
    },
    {
        title: 'Shift & Task Orchestration',
        description:
            'Assign, track, and update site tasks across personnel in real time so critical security checks and follow-ups stay accountable.',
    },
    {
        title: 'Centralized Team Management',
        description:
            'Authorized members can onboard new personnel and configure role permissions in seconds.',
    },
]

const DEMO_ACCOUNTS = [
    {
        label: 'Admin (Full Access + AI)',
        username: 'Admin',
        password: 'shieldos@123',
    },
]

const Public = () => {
    useTitle('ShieldOS')

    const content = (
        <main className="public-page">
            <section className="customform">
                <header className="customform__title-row">
                    <img
                        src="/img/logo1.png"
                        alt="Shield Logo"
                        style={{
                            width: '32px',
                            height: '32px',
                            objectFit: 'contain',
                            filter: 'drop-shadow(0 0 6px rgba(56, 189, 248, 0.45))',
                        }}
                    />
                    <h2>
                        Welcome to <span className="nowrap">ShieldOS!</span>
                    </h2>
                </header>

                <div className="customform__group">
                    <p
                        className="customform__label"
                        style={{ fontSize: '1rem', lineHeight: '1.5', marginBottom: '0.75rem' }}
                    >
                        ShieldOS — AI enabled Security Operations &amp; Incident Reporting Demo Platform.
                    </p>

                    <div
                        className="customform__input"
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.75rem',
                            padding: '1rem',
                        }}
                    >
                        <span
                            style={{
                                fontSize: '0.8rem',
                                fontWeight: 700,
                                letterSpacing: '0.06em',
                                textTransform: 'uppercase',
                                color: '#38bdf8',
                            }}
                        >
                            Core Product Features
                        </span>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                                gap: '0.75rem',
                            }}
                        >
                            {CORE_FEATURES.map((feature) => (
                                <div
                                    key={feature.title}
                                    style={{
                                        padding: '0.85rem 1rem',
                                        borderRadius: '8px',
                                        background: 'rgba(15, 23, 42, 0.55)',
                                        border: '1px solid rgba(56, 189, 248, 0.22)',
                                        borderLeft: '3px solid #38bdf8',
                                    }}
                                >
                                    <h3
                                        style={{
                                            margin: '0 0 0.35rem 0',
                                            fontSize: '0.95rem',
                                            fontWeight: 600,
                                            color: '#f8fafc',
                                        }}
                                    >
                                        {feature.title}
                                    </h3>
                                    <p
                                        style={{
                                            margin: 0,
                                            fontSize: '0.85rem',
                                            lineHeight: '1.5',
                                            color: '#cbd5e1',
                                        }}
                                    >
                                        {feature.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <footer
                    className="customform__submit-row"
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                        gap: '0.35rem',
                    }}
                >
                    <Link
                        to="/login"
                        className="customform__btn customform__btn--save"
                        style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}
                    >
                        Member Login
                    </Link>
                    <small
                        style={{
                            fontSize: '0.75rem',
                            color: '#94a3b8',
                        }}
                    >
                        Go to login page
                    </small>
                </footer>

                {/* Quick Demo Access Box for Recruiters */}
                <div
                    style={{
                        marginTop: '1.25rem',
                        padding: '1rem',
                        borderRadius: '8px',
                        background: 'rgba(15, 23, 42, 0.65)',
                        border: '1px solid rgba(56, 189, 248, 0.3)',
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '0.75rem',
                        }}
                    >
                        <span
                            style={{
                                fontSize: '0.8rem',
                                fontWeight: 700,
                                letterSpacing: '0.06em',
                                textTransform: 'uppercase',
                                color: '#38bdf8',
                            }}
                        >
                            Quick Demo Access
                        </span>
                        <span
                            style={{
                                fontSize: '0.75rem',
                                color: '#94a3b8',
                            }}
                        >
                            Use &ldquo;these credentials&rdquo; to login
                        </span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {DEMO_ACCOUNTS.map((acc) => (
                            <div
                                key={acc.username}
                                style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    padding: '0.6rem 0.85rem',
                                    borderRadius: '6px',
                                    background: 'rgba(2, 6, 23, 0.65)',
                                    border: '1px solid rgba(148, 163, 184, 0.2)',
                                }}
                            >
                                <div>
                                    <div
                                        style={{
                                            fontSize: '0.85rem',
                                            fontWeight: 600,
                                            color: '#f8fafc',
                                        }}
                                    >
                                        {acc.label}
                                    </div>
                                    <code
                                        style={{
                                            fontSize: '0.8rem',
                                            color: '#38bdf8',
                                        }}
                                    >
                                        {acc.username} / {acc.password}
                                    </code>
                                </div>
                            </div>
                        ))}
                    </div>

                    <p
                        style={{
                            margin: '0.75rem 0 0 0',
                            fontSize: '0.78rem',
                            color: '#94a3b8',
                            textAlign: 'center',
                        }}
                    >
                        Hosted on Render free tier initial wake up may take ~30 seconds.
                    </p>
                </div>
            </section>
        </main>
    )

    return content
}

export default Public