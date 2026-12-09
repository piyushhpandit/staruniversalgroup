import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { theme } from '../../utils/theme';
import { useIsMobile } from '../../hooks/useMediaQuery';
import SchoolHeader from './schoolHeader';
import Footer from '../../components/footer';
import schoolLogo from '../../assets/school/logo.jpg';
import campus from '../../assets/school/campus.jpg';

const SchoolAboutUs = () => {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const values = [
    {
      title: 'Heritage',
      description: 'Learning grounded in Champaran’s history, culture, and civic spirit.',
      icon: '🏛️'
    },
    {
      title: 'Character',
      description: 'Discipline, respect, and care as everyday habits — not slogans.',
      icon: '💛'
    },
    {
      title: 'Curiosity',
      description: 'Smart classrooms and attentive teaching that make ideas stick.',
      icon: '✨'
    },
    {
      title: 'Community',
      description: 'A school built for Laukariya families, run by Star Universal Foundation.',
      icon: '🤝'
    }
  ];

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0f0f0f 100%)',
        color: theme.colors.text.primary,
        fontFamily: theme.typography.fontFamily,
        overflow: 'hidden'
      }}
    >
      <SchoolHeader />

      <div style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        background: `
          radial-gradient(circle at ${mousePos.x}px ${mousePos.y}px, ${theme.services.school.bgParticle} 0%, transparent 50%)
        `
      }} />

      <section style={{
        position: 'relative',
        padding: isMobile ? '140px 20px 80px' : '160px 24px 100px',
        textAlign: 'center'
      }}>
        <img
          src={schoolLogo}
          alt="Champaran Heritage School emblem"
          style={{ width: isMobile ? '120px' : '160px', height: 'auto', marginBottom: '28px' }}
        />
        <h1 style={{
          fontSize: isMobile ? '32px' : '48px',
          fontWeight: 800,
          marginBottom: '16px'
        }}>
          About <span style={{
            background: theme.services.school.gradient,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>Champaran Heritage School</span>
        </h1>
        <p style={{
          maxWidth: '720px',
          margin: '0 auto',
          color: theme.colors.text.secondary,
          fontSize: isMobile ? '16px' : '18px',
          lineHeight: 1.7
        }}>
          Opening in Laukariya, East Champaran, the school is an education initiative of
          Star Universal Foundation, Delhi. Our purpose is simple: give children from Nursery
          to Class 10 a modern education with a strong moral and cultural foundation.
        </p>
      </section>

      <section style={{
        position: 'relative',
        maxWidth: '1100px',
        margin: '0 auto 80px',
        padding: '0 24px',
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
        gap: '32px',
        alignItems: 'center'
      }}>
        <img
          src={campus}
          alt="Champaran Heritage School campus"
          style={{
            width: '100%',
            borderRadius: '20px',
            border: `1px solid ${theme.colors.border.default}`
          }}
        />
        <div>
          <h2 style={{ fontSize: isMobile ? '24px' : '32px', marginBottom: '16px' }}>Our mission</h2>
          <p style={{ color: theme.colors.text.secondary, lineHeight: 1.7, marginBottom: '16px' }}>
            To prepare students who are academically capable, personally grounded, and proud of
            where they come from. We combine digital learning with care, safety, and discipline.
          </p>
          <p style={{ color: theme.colors.text.secondary, lineHeight: 1.7 }}>
            Admissions for session 2027–2028 begin in January 2027 at Hospital Road, Laukariya,
            East Champaran, Bihar 845440.
          </p>
        </div>
      </section>

      <section style={{ position: 'relative', maxWidth: '1100px', margin: '0 auto 80px', padding: '0 24px' }}>
        <h2 style={{ textAlign: 'center', fontSize: isMobile ? '24px' : '32px', marginBottom: '32px' }}>What we stand for</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr)',
          gap: '20px'
        }}>
          {values.map((value) => (
            <div
              key={value.title}
              style={{
                padding: '24px',
                borderRadius: '16px',
                background: theme.colors.dark.card,
                border: `1px solid ${theme.colors.border.default}`
              }}
            >
              <div style={{ fontSize: '28px', marginBottom: '12px' }}>{value.icon}</div>
              <h3 style={{ marginBottom: '8px' }}>{value.title}</h3>
              <p style={{ color: theme.colors.text.secondary, fontSize: '0.95rem', lineHeight: 1.6 }}>{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ textAlign: 'center', padding: '0 24px 80px' }}>
        <button
          onClick={() => navigate('/contact-school')}
          style={{
            background: theme.services.school.gradient,
            border: 'none',
            color: theme.colors.dark.primary,
            padding: '16px 32px',
            borderRadius: '50px',
            fontSize: '16px',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          Enquire About Admission
        </button>
      </section>

      <Footer />
    </div>
  );
};

export default SchoolAboutUs;
