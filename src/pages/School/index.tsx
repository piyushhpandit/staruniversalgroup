import React, { useRef, useState, useEffect } from 'react';
import { ArrowRight, BookOpen, GraduationCap, MapPin, Phone, Mail, Shield, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Footer from '../../components/footer';
import SchoolHeader from './schoolHeader';
import SeoContentBlock from '../../components/SeoContentBlock';
import { schoolSeoCopy } from '../../content/seoCopy';
import { schoolFAQs } from '../../content/faqs';
import ContactSchool from '../ContactUs/ContactSchool';
import { theme } from '../../utils/theme';
import { useIsMobile } from '../../hooks/useMediaQuery';
import campus from '../../assets/school/campus.jpg';
import admission from '../../assets/school/admission.jpg';
import schoolLogo from '../../assets/school/logo.jpg';

const School = () => {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredArea, setHoveredArea] = useState(null);
  const [contactInquiryType, setContactInquiryType] = useState('admission');
  const contactSectionRef = useRef(null);

  const scrollToContact = (nextInquiryType = 'admission') => {
    setContactInquiryType(nextInquiryType);
    window.setTimeout(() => {
      if (!contactSectionRef.current) return;
      contactSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const firstField = contactSectionRef.current.querySelector('input, select, textarea, button');
      if (firstField && typeof firstField.focus === 'function') firstField.focus();
    }, 0);
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const highlights = [
    { number: 'Nursery–10th', label: 'Classes Offered', icon: GraduationCap },
    { number: '2027–28', label: 'Opening Session', icon: BookOpen },
    { number: 'January 2027', label: 'Admission Starts', icon: Sparkles },
    { number: 'East Champaran', label: 'Campus Location', icon: MapPin },
  ];

  const pillars = [
    {
      title: 'Modern & Value Based Education',
      description: 'A curriculum that pairs contemporary learning with the heritage and values of Champaran.',
      icon: '📚',
    },
    {
      title: 'Experienced & Caring Teachers',
      description: 'Faculty focused on attention, discipline, and the confidence of every child.',
      icon: '👩‍🏫',
    },
    {
      title: 'Smart Class & Digital Learning',
      description: 'Digital classrooms that make concepts clearer without losing the human touch of teaching.',
      icon: '💻',
    },
    {
      title: 'Holistic Development',
      description: 'Academics, character, and extra-curricular growth so students are ready for life beyond exams.',
      icon: '🌱',
    },
    {
      title: 'Safe & Disciplined Environment',
      description: 'A campus designed for safety, routine, and respectful conduct from Nursery onwards.',
      icon: '🛡️',
    },
    {
      title: 'Rooted in Heritage',
      description: 'Inspired by Champaran’s history — growing children who know where they come from.',
      icon: '🏛️',
    },
  ];

  return (
    <div style={{
      margin: 0,
      padding: 0,
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #111827 0%, #000000 50%, #111827 100%)',
      color: 'white',
      overflow: 'hidden',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    }}>
      <SchoolHeader />

      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        opacity: 0.3,
        background: `
          radial-gradient(circle at ${mousePos.x}px ${mousePos.y}px, ${theme.services.school.bgParticle} 0%, transparent 50%),
          radial-gradient(circle at ${mousePos.x * 0.8}px ${mousePos.y * 1.2}px, ${theme.services.school.bgParticle} 0%, transparent 50%)
        `,
        pointerEvents: 'none'
      }} />

      <section
        style={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundImage: `url(${campus})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', inset: 0 }}>
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to right, rgba(0,0,0,0.78), rgba(0,0,0,0.45))',
            zIndex: 5,
          }} />
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(135deg, rgba(194,65,12,0.22), rgba(161,98,7,0.18))',
            zIndex: 6,
          }} />
        </div>

        <div style={{
          position: 'relative',
          zIndex: 10,
          maxWidth: '1100px',
          margin: '0 auto',
          textAlign: 'center',
          padding: isMobile ? '120px 20px 80px' : '0 24px',
        }}>
          <div style={{ marginBottom: '24px' }}>
            <span style={{
              display: 'inline-block',
              padding: '10px 22px',
              borderRadius: '40px',
              fontSize: '14px',
              fontWeight: '600',
              background: theme.services.school.gradient,
              color: theme.colors.dark.primary,
              boxShadow: '0px 4px 10px rgba(0,0,0,0.25)',
            }}>
              Run by Star Universal Foundation, Delhi
            </span>
          </div>

          <h1 style={{
            fontSize: isMobile ? '36px' : '64px',
            fontWeight: 800,
            marginBottom: '16px',
            lineHeight: 1.1,
            color: '#fff',
          }}>
            Champaran Heritage School
            <br />
            <span style={{
              background: theme.services.school.gradient,
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
            }}>
              Rooted in Heritage, Growing for the Future
            </span>
          </h1>

          <p style={{
            fontSize: isMobile ? '17px' : '22px',
            color: '#e5e7eb',
            marginBottom: '40px',
            maxWidth: '720px',
            margin: '0 auto 40px',
            lineHeight: 1.6,
          }}>
            A new school opening in Laukariya, East Champaran. Free admission for session 2027–2028,
            Nursery to 10th, starting January 2027.
          </p>

          <div style={{
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            gap: '16px',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            <button
              style={{
                padding: '16px 32px',
                borderRadius: '50px',
                fontWeight: '600',
                color: theme.colors.dark.primary,
                background: theme.services.school.gradient,
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                fontSize: '16px',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
              onClick={() => scrollToContact('admission')}
            >
              Enquire for Admission <ArrowRight size={20} />
            </button>
            <button
              style={{
                padding: '16px 32px',
                borderRadius: '50px',
                border: '2px solid rgba(255, 136, 0, 0.45)',
                color: 'white',
                background: 'transparent',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                fontSize: '16px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#ff8800';
                e.currentTarget.style.backgroundColor = 'rgba(255,136,0,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 136, 0, 0.45)';
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
              onClick={() => navigate('/schoolaboutus')}
            >
              About the School
            </button>
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 0', position: 'relative' }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)',
          gap: '32px',
          padding: '0 24px'
        }}>
          {highlights.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} style={{
                textAlign: 'center',
                padding: '24px',
                borderRadius: '16px',
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.08)'
              }}>
                <Icon size={40} style={{ color: theme.services.school.primary, margin: '0 auto 16px', display: 'block' }} />
                <div style={{ fontSize: isMobile ? '16px' : '22px', fontWeight: 'bold', marginBottom: '8px', color: theme.services.school.primary }}>
                  {stat.number}
                </div>
                <div style={{ color: '#d1d5db', fontSize: '14px' }}>{stat.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      <section style={{ padding: '40px 24px 80px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', textAlign: 'center' }}>
          <img
            src={schoolLogo}
            alt="Champaran Heritage School emblem"
            style={{
              width: isMobile ? '140px' : '180px',
              height: 'auto',
              marginBottom: '28px',
              filter: 'drop-shadow(0 12px 30px rgba(255,136,0,0.25))'
            }}
          />
          <h2 style={{ fontSize: isMobile ? '28px' : '40px', marginBottom: '16px' }}>
            Education with <span style={{ color: theme.services.school.primary }}>heritage and purpose</span>
          </h2>
          <p style={{
            color: 'rgba(255,255,255,0.75)',
            fontSize: isMobile ? '16px' : '18px',
            lineHeight: 1.7,
            maxWidth: '760px',
            margin: '0 auto'
          }}>
            Champaran Heritage School is being established by Star Universal Foundation to bring modern,
            value-based schooling to East Champaran. The campus at Hospital Road, Laukariya will serve
            families from Nursery through Class 10 in a safe, disciplined setting.
          </p>
        </div>
      </section>

      <section style={{ padding: '40px 24px 80px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            textAlign: 'center',
            fontSize: isMobile ? '28px' : '40px',
            marginBottom: '40px'
          }}>
            What families can <span style={{ color: theme.services.school.primary }}>expect</span>
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
            gap: '24px'
          }}>
            {pillars.map((area, index) => (
              <div
                key={area.title}
                onMouseEnter={() => setHoveredArea(index)}
                onMouseLeave={() => setHoveredArea(null)}
                style={{
                  padding: '28px',
                  borderRadius: '20px',
                  background: hoveredArea === index ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)',
                  border: hoveredArea === index
                    ? `2px solid ${theme.services.school.primary}50`
                    : '1px solid rgba(255,255,255,0.08)',
                  transform: hoveredArea === index ? 'translateY(-8px)' : 'none',
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{ fontSize: '32px', marginBottom: '16px' }}>{area.icon}</div>
                <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>{area.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '40px 24px 80px' }}>
        <div style={{
          maxWidth: '1100px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1.1fr 0.9fr',
          gap: '40px',
          alignItems: 'center'
        }}>
          <div>
            <h2 style={{ fontSize: isMobile ? '28px' : '36px', marginBottom: '16px' }}>
              Free admission open <span style={{ color: theme.services.school.primary }}>2027–2028</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.7, marginBottom: '24px' }}>
              Enrolment begins in January 2027 for Nursery to 10th. Share your child’s class preference
              and we will guide you through the next steps.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 28px', color: 'rgba(255,255,255,0.8)' }}>
              {['Modern & value based education', 'Smart class & digital learning', 'Safe & disciplined environment'].map((item) => (
                <li key={item} style={{ marginBottom: '10px', display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <Shield size={18} style={{ color: theme.services.school.primary, marginTop: '2px' }} />
                  {item}
                </li>
              ))}
            </ul>
            <button
              onClick={() => scrollToContact('admission')}
              style={{
                padding: '14px 28px',
                borderRadius: '50px',
                fontWeight: '600',
                color: theme.colors.dark.primary,
                background: theme.services.school.gradient,
                border: 'none',
                cursor: 'pointer',
                fontSize: '16px'
              }}
            >
              Start Admission Enquiry
            </button>
          </div>
          <img
            src={admission}
            alt="Champaran Heritage School admission announcement"
            style={{
              width: '100%',
              borderRadius: '20px',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 25px 50px rgba(0,0,0,0.35)'
            }}
          />
        </div>
      </section>

      <section style={{ padding: '40px 24px 20px' }}>
        <div style={{
          maxWidth: '900px',
          margin: '0 auto',
          padding: '32px',
          borderRadius: '20px',
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.08)'
        }}>
          <h2 style={{ fontSize: '24px', marginBottom: '20px', textAlign: 'center' }}>Campus & contact</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr 1fr',
            gap: '20px',
            textAlign: isMobile ? 'left' : 'center',
            color: 'rgba(255,255,255,0.8)'
          }}>
            <div>
              <MapPin size={22} style={{ color: theme.services.school.primary, marginBottom: '8px' }} />
              <p style={{ margin: 0, lineHeight: 1.6 }}>Hospital Road, Laukariya<br />East Champaran, Bihar 845440</p>
            </div>
            <div>
              <Phone size={22} style={{ color: theme.services.school.primary, marginBottom: '8px' }} />
              <p style={{ margin: 0 }}><a href="tel:+919801154761" style={{ color: 'inherit', textDecoration: 'none' }}>+91 98011 54761</a></p>
            </div>
            <div>
              <Mail size={22} style={{ color: theme.services.school.primary, marginBottom: '8px' }} />
              <p style={{ margin: 0 }}><a href="mailto:heritagechamparan@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>heritagechamparan@gmail.com</a></p>
            </div>
          </div>
        </div>
      </section>

      <section
        ref={contactSectionRef}
        id="school-contact"
        style={{
          padding: '80px 24px',
          background: 'rgba(255, 255, 255, 0.02)'
        }}
      >
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <ContactSchool embedded defaultInquiryType={contactInquiryType} />
        </div>
      </section>

      <SeoContentBlock
        copy={schoolSeoCopy}
        faqs={schoolFAQs}
        accentColor="rgba(255, 136, 0, 0.35)"
        h2Label="School in East Champaran (Champaran Heritage School)"
      />
      <Footer />
    </div>
  );
};

export default School;
