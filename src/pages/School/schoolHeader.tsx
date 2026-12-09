import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { theme } from '../../utils/theme';
import logo from '../../assets/logo.png';
import { useIsMobile } from '../../hooks/useMediaQuery';

const SchoolHeader = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isMobile = useIsMobile();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'School', path: '/school' },
    { name: 'About Us', path: '/schoolaboutus' },
    { name: 'Contact', path: '/contact-school' }
  ];

  const isActivePath = (path: string) => location.pathname === path;

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: isScrolled ? 'rgba(10, 10, 10, 0.95)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(20px)' : 'none',
        borderBottom: isScrolled ? `1px solid ${theme.colors.border.default}` : 'none',
        transition: theme.transitions.medium,
        fontFamily: theme.typography.fontFamily
      }}
    >
      <nav
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: `${theme.spacing.md} ${theme.spacing.lg}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            cursor: 'pointer',
            transition: theme.transitions.medium
          }}
          onClick={() => navigate('/')}
        >
          <img
            src={logo}
            alt="Star Universal Logo"
            style={{
              width: '2.5rem',
              height: 'auto',
              marginRight: theme.spacing.sm,
              filter: `drop-shadow(0 0 10px ${theme.services.school.primary}30)`
            }}
          />
          <div>
            <h2
              style={{
                margin: 0,
                fontSize: '1.25rem',
                fontWeight: '700',
                color: theme.colors.text.primary,
                lineHeight: '1.2'
              }}
            >
              Champaran Heritage
            </h2>
            <p
              style={{
                margin: 0,
                fontSize: '1rem',
                color: theme.services.school.primary,
                fontWeight: '500',
                letterSpacing: '0.5px'
              }}
            >
              SCHOOL
            </p>
          </div>
        </div>

        <div
          style={{
            display: isMobile ? 'none' : 'flex',
            alignItems: 'center',
            gap: theme.spacing.lg,
          }}
        >
          {navItems.map((item, index) => (
            <button
              key={index}
              onClick={() => navigate(item.path)}
              style={{
                background: 'transparent',
                border: 'none',
                color: isActivePath(item.path) ? theme.services.school.primary : theme.colors.text.secondary,
                fontSize: '0.95rem',
                fontWeight: isActivePath(item.path) ? '600' : '400',
                cursor: 'pointer',
                padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
                borderRadius: theme.borderRadius.sm,
                transition: theme.transitions.medium,
                position: 'relative',
                fontFamily: theme.typography.fontFamily
              }}
              onMouseEnter={(e) => {
                if (!isActivePath(item.path)) {
                  e.currentTarget.style.color = theme.colors.text.primary;
                  e.currentTarget.style.background = theme.colors.dark.card;
                }
              }}
              onMouseLeave={(e) => {
                if (!isActivePath(item.path)) {
                  e.currentTarget.style.color = theme.colors.text.secondary;
                  e.currentTarget.style.background = 'transparent';
                }
              }}
            >
              {item.name}
              {isActivePath(item.path) && (
                <div
                  style={{
                    position: 'absolute',
                    bottom: '-2px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '20px',
                    height: '2px',
                    background: theme.services.school.gradient,
                    borderRadius: '1px'
                  }}
                />
              )}
            </button>
          ))}
        </div>

        {!isMobile && (
          <button
            onClick={() => navigate('/contact-school')}
            style={{
              background: theme.services.school.gradient,
              border: 'none',
              color: theme.colors.dark.primary,
              padding: `${theme.spacing.sm} ${theme.spacing.lg}`,
              borderRadius: theme.borderRadius.md,
              fontSize: '0.9rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: theme.transitions.medium,
              fontFamily: theme.typography.fontFamily,
              boxShadow: `0 4px 15px ${theme.services.school.primary}25`,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = `0 8px 25px ${theme.services.school.primary}35`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = `0 4px 15px ${theme.services.school.primary}25`;
            }}
          >
            Enquire Now
          </button>
        )}

        {isMobile && (
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{
              background: 'transparent',
              border: `1px solid ${theme.colors.border.default}`,
              color: theme.colors.text.primary,
              padding: theme.spacing.sm,
              borderRadius: theme.borderRadius.sm,
              cursor: 'pointer',
              transition: theme.transitions.medium,
            }}
          >
            <div
              style={{
                width: '20px',
                height: '2px',
                background: theme.colors.text.primary,
                margin: '3px 0',
                transition: theme.transitions.medium,
                transform: isMobileMenuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none'
              }}
            />
            <div
              style={{
                width: '20px',
                height: '2px',
                background: theme.colors.text.primary,
                margin: '3px 0',
                transition: theme.transitions.medium,
                opacity: isMobileMenuOpen ? 0 : 1
              }}
            />
            <div
              style={{
                width: '20px',
                height: '2px',
                background: theme.colors.text.primary,
                margin: '3px 0',
                transition: theme.transitions.medium,
                transform: isMobileMenuOpen ? 'rotate(-45deg) translate(7px, -6px)' : 'none'
              }}
            />
          </button>
        )}
      </nav>

      {isMobile && isMobileMenuOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: 'rgba(10, 10, 10, 0.98)',
            backdropFilter: 'blur(20px)',
            borderBottom: `1px solid ${theme.colors.border.default}`,
            padding: theme.spacing.lg,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: theme.spacing.md
            }}
          >
            {navItems.map((item, index) => (
              <button
                key={index}
                onClick={() => {
                  navigate(item.path);
                  setIsMobileMenuOpen(false);
                }}
                style={{
                  background: isActivePath(item.path) ? theme.colors.dark.card : 'transparent',
                  border: isActivePath(item.path) ? `1px solid ${theme.services.school.primary}40` : 'none',
                  color: isActivePath(item.path) ? theme.services.school.primary : theme.colors.text.secondary,
                  padding: theme.spacing.md,
                  borderRadius: theme.borderRadius.md,
                  fontSize: '1rem',
                  fontWeight: isActivePath(item.path) ? '600' : '400',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: theme.transitions.medium,
                  fontFamily: theme.typography.fontFamily
                }}
              >
                {item.name}
              </button>
            ))}
            <button
              onClick={() => {
                navigate('/contact-school');
                setIsMobileMenuOpen(false);
              }}
              style={{
                background: theme.services.school.gradient,
                border: 'none',
                color: theme.colors.dark.primary,
                padding: theme.spacing.md,
                borderRadius: theme.borderRadius.md,
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: theme.transitions.medium,
                fontFamily: theme.typography.fontFamily,
                marginTop: theme.spacing.md
              }}
            >
              Enquire Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default SchoolHeader;
