import { Link } from 'react-router-dom'
import useTitle from '.././hooks/useTitle.jsx'


     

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
                                filter: 'drop-shadow(0 0 6px rgba(56, 189, 248, 0.45))'
                            }}
                        />
                    <h2>
                        Welcome to <span className="nowrap">ShieldOS!</span>
                    </h2>
                </header>

                <div className="customform__group">
                    <p className="customform__label">
                        Located in Jagiroad, Security services provides services ready to meet your security reporting needs.
                    </p>

                    <address className="customform__input" style={{ fontStyle: 'normal', lineHeight: '1.6' }}>
                        Security services<br />
                        Jagiroad<br />
                        <a
                            href="tel:+15555555555"
                            style={{ color: '#38bdf8', textDecoration: 'none', fontWeight: 600 }}
                        >
                            (555) 555-5555
                        </a>
                    </address>

                    <p className="customform__meta">Owner: Security services</p>
                </div>

                <footer className="customform__submit-row">
                    <Link
                        to="/login"
                        className="customform__btn customform__btn--save"
                        style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}
                    >
                        Security Login
                    </Link>
                </footer>
            </section>
        </main>
    )
    return content
}
export default Public