/**
 * Landing Page Navbar
 * Sticky transparent navbar with premium branding
 * Logo increased by 10% with refined spacing
 */

import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { navigateToHomeSection } from '../../../utils/homeSectionNavigation'
import { useEnquiryModalOptional } from '../../../contexts/EnquiryModalContext'
import { MEMBERSHIPS_MARKETING_PATH } from '../../../seo/site'
import { Menu, X } from 'lucide-react'
import { AuthService } from '../../../api/api'
import vyonLogo from '../../../assets/images/logo/vyon-logo-nav.webp'

export const LandingNavbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const enquiryModal = useEnquiryModalOptional()
  const isAuthenticated = AuthService.isAuthenticated()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (target: string) => {
    setIsMobileMenuOpen(false)
    if (target.startsWith('/')) {
      navigate(target)
      return
    }
    navigateToHomeSection(navigate, location.pathname, target)
  }

  const handleEnquireNow = () => {
    setIsMobileMenuOpen(false)
    if (enquiryModal) {
      enquiryModal.openEnquiry({ intent: 'membership' })
      return
    }
    navigate('/register')
  }

  const getAuthenticatedHomePath = () => {
    const role = AuthService.getUserRole()
    if (role === 'SUPER_ADMIN') return '/admin/dashboard'
    return '/login'
  }

  const handleAccountClick = () => {
    setIsMobileMenuOpen(false)
    if (isAuthenticated) {
      navigate(getAuthenticatedHomePath())
      return
    }
    navigate('/login')
  }

  const handleLogoutClick = () => {
    setIsMobileMenuOpen(false)
    AuthService.logout()
    navigate('/')
  }

  const menuItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Memberships', href: MEMBERSHIPS_MARKETING_PATH },
    { label: 'Trainers', href: '#trainers' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <header>
    <nav
      aria-label="Primary"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-bg-secondary bg-opacity-95 backdrop-blur-lg border-b border-border-light shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Refined navbar height and padding */}
        <div className="flex items-center justify-between h-20">
          {/* Premium Logo - increased by 10% with refined spacing */}
          <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
            <img
              src={vyonLogo}
              alt="VYON FIT CLUB"
              width={96}
              height={96}
              className="h-11 w-11 object-contain rounded transition-transform duration-300 group-hover:scale-110"
            />
            <span className="text-text-primary font-bold text-lg hidden sm:inline group-hover:text-primary transition-colors duration-200 tracking-tight">
              VYON
            </span>
          </Link>

          {/* Desktop Menu - refined spacing */}
          <div className="hidden md:flex items-center gap-12 flex-1 ml-12">
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className="text-sm text-text-secondary hover:text-primary transition-colors duration-200 font-medium tracking-wide cursor-pointer bg-none border-none"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Desktop Buttons - premium styling */}
          <div className="hidden md:flex items-center gap-4 flex-shrink-0">
            {isAuthenticated ? (
              <>
                <button
                  onClick={handleAccountClick}
                  className="px-6 py-2 rounded transition-all duration-300 font-semibold text-sm uppercase tracking-wide bg-primary hover:bg-accent text-text-secondary shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                >
                  My Dashboard
                </button>
                <button
                  onClick={handleLogoutClick}
                  className="px-6 py-2 bg-primary hover:bg-accent text-text-secondary rounded transition-all duration-300 font-semibold text-sm uppercase tracking-wide shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleEnquireNow}
                  className="px-6 py-2 bg-primary hover:bg-accent text-text-secondary rounded transition-all duration-300 font-semibold text-sm uppercase tracking-wide shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                >
                  Enquire now
                </button>
                <button
                  onClick={handleAccountClick}
                  className="px-6 py-2 rounded transition-all duration-300 font-semibold text-sm uppercase tracking-wide border-2 border-text-secondary text-text-secondary hover:border-primary hover:text-primary"
                >
                  Login
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 hover:bg-bg-card rounded-lg transition-colors"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu - premium styling */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-bg-secondary border-t border-border-light animate-slide-up">
            <div className="px-4 py-6 space-y-4">
              {menuItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.href)}
                  className="block w-full text-left text-sm text-text-secondary hover:text-primary py-3 transition-colors font-medium tracking-wide bg-none border-none cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
              <div className="flex gap-3 pt-6 border-t border-border-light">
                {isAuthenticated ? (
                  <>
                    <button
                      onClick={handleAccountClick}
                      className="flex-1 px-4 py-3 rounded transition-all duration-300 font-semibold text-sm uppercase tracking-wide text-center bg-primary hover:bg-accent text-text-secondary"
                    >
                      My Dashboard
                    </button>
                    <button
                      onClick={handleLogoutClick}
                      className="flex-1 px-4 py-3 bg-primary hover:bg-accent text-text-secondary rounded transition-all duration-300 font-semibold text-sm uppercase tracking-wide"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={handleEnquireNow}
                      className="flex-1 px-4 py-3 bg-primary hover:bg-accent text-text-secondary rounded transition-all duration-300 font-semibold text-sm uppercase tracking-wide"
                    >
                      Enquire now
                    </button>
                    <button
                      onClick={handleAccountClick}
                      className="flex-1 px-4 py-3 rounded transition-all duration-300 font-semibold text-sm uppercase tracking-wide text-center border-2 border-text-secondary text-text-secondary hover:border-primary hover:text-primary"
                    >
                      Login
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
    </header>
  )
}

