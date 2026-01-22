import { useState, useEffect } from 'react'
import './App.css'
import { translations, languageNames } from './translations'

function App() {
  const [verifyData, setVerifyData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [language, setLanguage] = useState('en')
  const [showLanguageMenu, setShowLanguageMenu] = useState(false)
  
  const t = translations[language]

  // 模拟从 URL 获取防伪码并验证
  useEffect(() => {
    // 模拟 API 请求延迟
    setTimeout(() => {
      // 模拟验证通过的数据
      setVerifyData({
        verifyStatus: 'PASS', // PASS / USED / INVALID
        productInfo: {
          name: 'Square-Toe Lace-Up Satin Sneakerina (Cristina)',
          image: '/product-shoe.jpg',
          sku: 'shsneake2307050001002',
          spec: 'wide',
          upc: '810158537804',
          color: 'peach blush',
          size: 'EU35',
          price: '¥899'
        },
        batchInfo: {
          batchNo: '2104748-1',
          factory: '完成生产并激光印唯一身份码',
          productionDate: '2025-01-15',
          status: '唯一认证'
        },
        qcInfo: {
          qcNo: 'ZJ26010700***6',
          result: '合格',
          qcDate: '2025-01-16'
        },
        outboundInfo: {
          warehouse: '2025-01-18 10:25:33',
          outboundNo: 'OUT***5566',
          outboundDate: '2025-01-18',
          status: '已验证'
        },
        scanInfo: {
          code: '303813658328810000000007',
          scanCount: 1,
          firstScanTime: '2025-01-20 14:30:22',
          firstScanRegion: '上海市 · 静安区',
          currentScanTime: '2025-01-20 14:30:22',
          currentScanRegion: '上海市 · 静安区'
        }
      })
      setLoading(false)
    }, 1200)
  }, [])

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>{t.verifying}</p>
      </div>
    )
  }

  const { verifyStatus, productInfo, batchInfo, qcInfo, outboundInfo, scanInfo } = verifyData

  return (
    <div className="app-container">
      {/* 顶部导航 */}
      <header className="header">
        <div className="brand-logo">
          <span className="brand-text">VIVAIA</span>
        </div>
        <div className="header-right">
          <div className="language-selector">
            <button className="language-btn" onClick={() => setShowLanguageMenu(!showLanguageMenu)}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.2"/>
                <path d="M2 8h12M8 2c1.5 1.5 2 4 2 6s-.5 4.5-2 6M8 2c-1.5 1.5-2 4-2 6s.5 4.5 2 6" stroke="currentColor" strokeWidth="1.2"/>
              </svg>
              <span>{language.toUpperCase()}</span>
            </button>
            {showLanguageMenu && (
              <div className="language-menu">
                {Object.keys(languageNames).map((lang) => (
                  <button
                    key={lang}
                    className={`language-option ${language === lang ? 'active' : ''}`}
                    onClick={() => {
                      setLanguage(lang)
                      setShowLanguageMenu(false)
                    }}
                  >
                    {languageNames[lang]}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="official-tag" onClick={() => window.location.href = 'https://www.vivaia.com/'} style={{ cursor: 'pointer' }}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 1L7.5 4.5L11 6L7.5 7.5L6 11L4.5 7.5L1 6L4.5 4.5L6 1Z" fill="white"/>
            </svg>
            <span>{t.officialVerification}</span>
          </div>
        </div>
      </header>

      {/* 验证状态卡片 */}
      <section className="verify-section">
        <div className="verify-card">
          <div className="verify-icon-wrapper">
            <div className="verify-icon">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <path d="M24 4L26 14L36 16L26 18L24 28L22 18L12 16L22 14L24 4Z" fill="white" fillOpacity="0.15"/>
                <path d="M24 8C24 8 18 10 12 10V20C12 28 18 34 24 40C30 34 36 28 36 20V10C30 10 24 8 24 8Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M18 22L22 26L30 18" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
          <h1 className="verify-title">{t.verifyTitle}</h1>
          <p className="verify-subtitle">{t.verifySubtitle}</p>
          <div className="verify-code-box">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="2" y="2" width="5" height="5" rx="0.5" stroke="currentColor" strokeWidth="1.2"/>
              <rect x="9" y="2" width="5" height="5" rx="0.5" stroke="currentColor" strokeWidth="1.2"/>
              <rect x="2" y="9" width="5" height="5" rx="0.5" stroke="currentColor" strokeWidth="1.2"/>
              <rect x="3.5" y="3.5" width="2" height="2" fill="currentColor"/>
              <rect x="10.5" y="3.5" width="2" height="2" fill="currentColor"/>
              <rect x="3.5" y="10.5" width="2" height="2" fill="currentColor"/>
              <rect x="9" y="9" width="2" height="2" fill="currentColor"/>
              <rect x="12" y="9" width="2" height="2" fill="currentColor"/>
              <rect x="9" y="12" width="2" height="2" fill="currentColor"/>
              <rect x="12" y="12" width="2" height="2" fill="currentColor"/>
            </svg>
            <span>{scanInfo.code}</span>
          </div>
          <div className="verify-time">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.2"/>
              <path d="M7 3.5V7L9.5 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
            <span>{t.firstVerification}: {scanInfo.firstScanTime}</span>
          </div>
        </div>
      </section>

      {/* 商品信息卡片 */}
      <section className="product-section">
        <div className="product-card">
          <div className="product-image-container">
            <img src={productInfo.image} alt={productInfo.name} className="product-image" />
            <div className="product-badge">{t.productBadge}</div>
          </div>
          <div className="product-content">
            <h2 className="product-name">{productInfo.name}</h2>
            <div className="product-meta-grid">
              <div className="meta-row">
                <span className="meta-label">{t.sku}</span>
                <span className="meta-value">{productInfo.sku}</span>
              </div>
              <div className="meta-row">
                <span className="meta-label">{t.upc}</span>
                <span className="meta-value">{productInfo.upc}</span>
              </div>
              <div className="meta-row">
                <span className="meta-label">{t.spec}</span>
                <span className="meta-value">{productInfo.spec}</span>
              </div>
              <div className="meta-row">
                <span className="meta-label">{t.color}</span>
                <span className="meta-value">{productInfo.color}</span>
              </div>
              <div className="meta-row">
                <span className="meta-label">{t.size}</span>
                <span className="meta-value">{productInfo.size}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 全链路溯源 */}
      <section className="trace-section">
        <div className="section-header">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M10 6V10L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <h3>{t.traceTitle}</h3>
          <span className="section-badge">{t.traceBadge}</span>
        </div>

        <div className="trace-list">
          {/* 生产批次 */}
          <div className="trace-card">
            <div className="trace-icon-box production">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="4" y="10" width="16" height="10" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M8 10V7C8 5.89543 8.89543 5 10 5H14C15.1046 5 16 5.89543 16 7V10" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="12" cy="15" r="1.5" fill="currentColor"/>
              </svg>
            </div>
            <div className="trace-info">
              <div className="trace-top">
                <h4 className="trace-title">{t.productionTitle}</h4>
                <span className="trace-date">{batchInfo.productionDate}</span>
              </div>
              <div className="trace-code-row">
                <span className="trace-code">{batchInfo.batchNo}</span>
                <span className="trace-badge unique">{t.uniqueCert}</span>
              </div>
              <p className="trace-description">{t.productionDesc}</p>
            </div>
          </div>

          {/* 一物一检 */}
          <div className="trace-card">
            <div className="trace-icon-box qc">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="5" y="4" width="14" height="16" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M9 9H15M9 13H15M9 17H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="trace-info">
              <div className="trace-top">
                <h4 className="trace-title">{t.qcTitle}</h4>
                <span className="trace-date">{qcInfo.qcDate}</span>
              </div>
              <div className="trace-code-row">
                <span className="trace-code">{qcInfo.qcNo}</span>
                <span className="trace-badge pass">{t.qcPass}</span>
              </div>
              <p className="trace-description">{t.qcDesc}</p>
            </div>
          </div>

          {/* 扫码出库 */}
          <div className="trace-card">
            <div className="trace-icon-box outbound">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M4 12L12 4L20 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 4V20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M6 20H18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="trace-info">
              <div className="trace-top">
                <h4 className="trace-title">{t.outboundTitle}</h4>
                <span className="trace-date">{outboundInfo.outboundDate}</span>
              </div>
              <div className="trace-code-row">
                <span className="trace-code">{outboundInfo.outboundNo}</span>
                <span className="trace-badge verified">{t.outboundVerified}</span>
              </div>
              <p className="trace-description">{outboundInfo.warehouse}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 验证记录 */}
      <section className="record-section">
        <div className="record-header">
          <h3>{t.recordTitle}</h3>
        </div>
        <div className="record-stats">
          <div className="record-stat single-stat">
            <div className="stat-label">{t.queryCount}</div>
            <div className="stat-value-box">
              <span className="stat-number">{scanInfo.scanCount}</span>
              <span className="stat-unit">{t.queryUnit}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 操作按钮 */}
      <section className="action-section">
        <button className="action-btn secondary" onClick={() => window.location.href = 'https://support.vivaia.com/hc/en-us'}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2C5.58172 2 2 5.58172 2 10C2 11.8 2.6 13.45 3.6 14.75L2.5 17.5L5.25 16.4C6.55 17.4 8.2 18 10 18Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M7 9.5C7 9.5 7.5 8.5 10 8.5C12.5 8.5 13 9.5 13 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <circle cx="7.5" cy="10.5" r="0.5" fill="currentColor"/>
            <circle cx="12.5" cy="10.5" r="0.5" fill="currentColor"/>
          </svg>
          <span>{t.contactService}</span>
        </button>
        <button className="action-btn primary" onClick={() => window.location.href = 'https://www.vivaia.com/'}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M6 2L3 6V16C3 16.5304 3.21071 17.0391 3.58579 17.4142C3.96086 17.7893 4.46957 18 5 18H15C15.5304 18 16.0391 17.7893 16.4142 17.4142C16.7893 17.0391 17 16.5304 17 16V6L14 2H6Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M3 6H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M13 10C13 10.7956 12.6839 11.5587 12.1213 12.1213C11.5587 12.6839 10.7956 13 10 13C9.20435 13 8.44129 12.6839 7.87868 12.1213C7.31607 11.5587 7 10.7956 7 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>{t.shopAgain}</span>
        </button>
      </section>

      {/* 底部 */}
      <footer className="footer">
        <div className="footer-icon">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 2L11.5 7.5L17 9L11.5 10.5L10 16L8.5 10.5L3 9L8.5 7.5L10 2Z" fill="currentColor" opacity="0.2"/>
          </svg>
        </div>
        <p className="footer-text">{t.footerText}</p>
        <p className="footer-subtext">{t.footerSubtext}: {scanInfo.code}</p>
      </footer>
    </div>
  )
}

export default App

