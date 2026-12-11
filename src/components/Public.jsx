import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
    LogIn,
    KeyRound,
    Copy,
    Check,
    Bot,
    FileCheck2,
    ShieldAlert,
    Lock,
    FileSpreadsheet,
    ClipboardCheck,
    Users,
    Cpu,
    Layers
} from 'lucide-react'
import useTitle from '../hooks/useTitle.jsx'

const FEATURE_PILLARS = [
    {
        category: 'AI & Compliance Intelligence',
        icon: Cpu,
        items: [
            {
                icon: Bot,
                title: 'AI Operations Assistant',
                description:
                    'Manage operations using plain English. Generate incident reports, assign shift tasks, and query live records instantly through an embedded assistant powered by the Model Context Protocol (MCP).',
            },
            {
                icon: FileCheck2,
                title: 'Automated SOP Compliance Auditing',
                description:
                    'Upload Standard Operating Procedure PDFs and automatically audit incident reports using vector search. Detects policy breaches and generates structured violation breakdowns citing exact SOP clauses.',
            },
        ],
    },
    {
        category: 'Operations, Evidence & Access Control',
        icon: Layers,
        items: [
            {
                icon: ShieldAlert,
                title: 'Multi-Tier Role-Based Access Control (RBAC)',
                description:
                    'Dedicated workflows and strict permission boundaries ensuring every team member accesses only the actions they are authorized to perform.',
            },
            {
                icon: Lock,
                title: 'Protected Multimedia Evidence',
                description:
                    'Attach photos and PDF documents directly to incident reports, with full resolution access restricted to Security Officers while lower tiers retain secure preview-only protection.',
            },
            {
                icon: FileSpreadsheet,
                title: 'Custom Excel & PDF Reporting',
                description:
                    'Filter incident logs by day, week, month, or all time and export tailored datasets with custom column selection into formatted Excel spreadsheets or print-ready PDFs.',
            },
            {
                icon: ClipboardCheck,
                title: 'Shift & Task Orchestration',
                description:
                    'Assign, track, and update site tasks across personnel in real time so critical security checks and follow-ups stay accountable.',
            },
            {
                icon: Users,
                title: 'Centralized Team Management',
                description:
                    'Authorized members can onboard new personnel and configure role permissions in seconds.',
            },
        ],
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
    const [copiedUser, setCopiedUser] = useState('')

    const handleCopy = (acc) => {
        navigator.clipboard?.writeText(`${acc.username.trim()} / ${acc.password.trim()}`)
        setCopiedUser(acc.username)
        setTimeout(() => setCopiedUser(''), 2000)
    }

    return (
        <main className="public-page">
            <div className="public__split-layout">
                {/* Left Column: Sticky Brand, Login & Demo Box */}
                <aside className="customform public__sidebar">
                    <header className="public__brand-header">
                        

                        <div className="public__brand-row">
                            <img
                                src="/img/logo1.png"
                                alt="ShieldOS Logo"
                                className="public__logo"
                            />
                            <h1 className="public__title">
                                <span className="nowrap">ShieldOS</span>
                            </h1>
                        </div>

                        <p className="public__subtitle">
                            AI-enabled Security Operations &amp; Incident Reporting platform with agent orchestration and automated SOP compliance auditing.
                        </p>
                    </header>

                    <Link
                        to="/login"
                        className="customform__btn customform__btn--save public__login-btn"
                    >
                        <LogIn size={17} />
                        Member Login
                    </Link>

                    <div className="public__demo-box">
                        <span className="public__section-tag">
                            <KeyRound size={14} />
                            Quick Demo Access
                        </span>

                        {DEMO_ACCOUNTS.map((acc) => (
                            <div key={acc.username} className="public__demo-item">
                                <div>
                                    <div className="public__demo-role">{acc.label}</div>
                                    <code className="public__demo-creds">
                                        {acc.username} / {acc.password}
                                    </code>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => handleCopy(acc)}
                                    className="customform__btn customform__btn--back public__copy-btn"
                                >
                                    {copiedUser === acc.username ? (
                                        <>
                                            <Check size={13} />
                                            Copied
                                        </>
                                    ) : (
                                        <>
                                            <Copy size={13} />
                                            Copy
                                        </>
                                    )}
                                </button>
                            </div>
                        ))}

                        <p className="public__render-notice">
                            Hosted on Render free tier — initial server wake-up may take ~30 seconds.
                        </p>
                    </div>
                </aside>

                {/* Right Column: Categorized Capabilities Showcase */}
                <section className="customform public__showcase">
                    {FEATURE_PILLARS.map((pillar) => {
                        const PillarIcon = pillar.icon
                        return (
                            <div key={pillar.category} className="public__pillar">
                                <div className="public__pillar-header">
                                    <span className="public__section-tag">
                                        <PillarIcon size={14} />
                                        {pillar.category}
                                    </span>
                                </div>

                                <div className="public__feature-list">
                                    {pillar.items.map((feature) => {
                                        const FeatureIcon = feature.icon
                                        return (
                                            <article key={feature.title} className="public__feature-row">
                                                <div className="public__feature-icon">
                                                    <FeatureIcon size={18} />
                                                </div>
                                                <div>
                                                    <h2 className="public__feature-title">
                                                        {feature.title}
                                                    </h2>
                                                    <p className="public__feature-desc">
                                                        {feature.description}
                                                    </p>
                                                </div>
                                            </article>
                                        )
                                    })}
                                </div>
                            </div>
                        )
                    })}
                </section>
            </div>
        </main>
    )
}

export default Public