import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  Flame,
  HeartPulse,
  Leaf,
  Search,
  Sparkles,
  Sun,
} from 'lucide-react';
import { FloatingAccent, PageTransition } from '../../components/MotionPrimitives';
import './LandingPage.css';

export function LandingPage() {
  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="landing-hero">
        <div className="container landing-hero__grid">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow eyebrow--coral">
              <Sparkles size={14} />
              Editorial Nutrition &amp; Daily Rhythm
            </span>

            <h1 className="landing-hero__title">
              Make Every <em>Bite</em> Count.
            </h1>

            <p className="landing-hero__lead">
              NUTRIFY transforms everyday food tracking into a vibrant wellness ritual.
              Explore rich whole-food nutrition profiles, balance your macros visually,
              and build lasting nourishment habits without spreadsheet fatigue.
            </p>

            <div className="landing-hero__ctas">
              <Link to="/register" className="btn btn--primary btn--lg">
                Start Your Wellness Journal
                <ArrowRight size={18} />
              </Link>
              <Link to="/login" className="btn btn--outline btn--lg">
                Member Sign In
              </Link>
            </div>

            <div className="landing-hero__stats">
              <div>
                <div
                  className="font-display"
                  style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--aubergine-950)' }}
                >
                  5 Macros
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Calories, Protein, Carbs, Fat &amp; Fiber
                </div>
              </div>
              <div>
                <div
                  className="font-display"
                  style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--botanical-700)' }}
                >
                  Date-Sync
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Instant daily tracking &amp; food journal
                </div>
              </div>
              <div>
                <div
                  className="font-display"
                  style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--coral-600)' }}
                >
                  Curated DB
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Verified food catalog with search
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="landing-hero__visual"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-frame">
              <img
                src="/images/hero-bowl.jpg"
                alt="Vibrant roasted sweet potato, fig, avocado and microgreen nourish bowl"
                className="hero-frame__img"
              />

              <FloatingAccent className="floating-pill-card floating-pill-card--top" duration={5.5}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 12,
                      background: 'var(--botanical-100)',
                      color: 'var(--botanical-700)',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <Leaf size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                      WHOLE FOOD CLARITY
                    </div>
                    <div style={{ fontWeight: 800, fontSize: '0.96rem', color: 'var(--aubergine-950)' }}>
                      Balanced Micros &amp; Fiber
                    </div>
                  </div>
                </div>
              </FloatingAccent>

              <FloatingAccent
                className="floating-pill-card floating-pill-card--bottom"
                duration={6.2}
                yOffset={12}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 12,
                      background: 'var(--grad-sunset)',
                      color: 'var(--aubergine-950)',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <Flame size={19} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--butter-300)', fontWeight: 700 }}>
                      DAILY RHYTHM
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                      Real-Time Macro Rings
                    </div>
                  </div>
                </div>
              </FloatingAccent>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Editorial Colour Ribbon */}
      <section className="editorial-ribbon">
        <div className="container editorial-ribbon__grid">
          <div className="ribbon-item">
            <Sun size={18} color="var(--butter-400)" />
            <span>Morning-to-Evening Meal Journaling</span>
          </div>
          <div className="ribbon-item">
            <HeartPulse size={18} color="var(--coral-400)" />
            <span>Personal Anthropometric Profile</span>
          </div>
          <div className="ribbon-item">
            <Leaf size={18} color="var(--botanical-200)" />
            <span>Macro &amp; Fiber Awareness</span>
          </div>
          <div className="ribbon-item">
            <CalendarDays size={18} color="var(--tangerine-400)" />
            <span>Date-Navigable Food History</span>
          </div>
        </div>
      </section>

      {/* Editorial Bento Features Section */}
      <section id="features" className="section-block">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            style={{ maxWidth: 680 }}
          >
            <span className="eyebrow eyebrow--botanical">Designed for Everyday Joy</span>
            <h2 style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.1rem)', marginTop: 14 }}>
              Nutrition tracking that feels like a modern wellness editorial.
            </h2>
            <p style={{ marginTop: 14, color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
              Every screen in NUTRIFY pairs warm, expressive typography with clear,
              honest nutritional breakdowns powered directly by your food database.
            </p>
          </motion.div>

          <div className="bento-grid">
            <motion.div
              className="bento-card bento-card--span7"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
            >
              <div>
                <span className="eyebrow eyebrow--aubergine">Visual Macro Studio</span>
                <h3 style={{ fontSize: '1.9rem', marginTop: 16, color: 'var(--ivory-50)' }}>
                  See your daily calories, protein, carbs, fat &amp; fiber come alive.
                </h3>
                <p style={{ marginTop: 12, color: 'rgba(253,251,247,0.78)', maxWidth: 460 }}>
                  Your Member Dashboard summarizes every food you log today with animated
                  macro rings, portion-scaled calculations, and instant quick-log controls.
                </p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <span className="badge badge--butter">Calories &amp; Energy</span>
                <span className="badge badge--botanical">Protein &amp; Fiber</span>
                <span className="badge badge--coral">Healthy Fats</span>
              </div>
            </motion.div>

            <motion.div
              className="bento-card bento-card--span5"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              style={{ padding: 0 }}
            >
              <img
                src="/images/editorial-plate.jpg"
                alt="Vibrant seasonal fruits, citrus, figs, and almonds arranged on travertine"
                style={{ width: '100%', height: 210, objectFit: 'cover' }}
              />
              <div style={{ padding: '22px 26px 26px' }}>
                <h3 style={{ fontSize: '1.45rem', color: 'var(--aubergine-950)' }}>
                  Curated Whole-Food Catalog
                </h3>
                <p style={{ marginTop: 8, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  Search verified foods instantaneously, inspect detailed nutritional profiles,
                  and track servings in two taps.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="bento-card bento-card--span4"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.12 }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 16,
                  background: 'var(--botanical-700)',
                  color: '#fff',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <BookOpen size={22} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.45rem', color: 'var(--aubergine-950)' }}>
                  Date-by-Date Food Journal
                </h3>
                <p style={{ marginTop: 8, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  Step effortlessly through yesterday, last week, or any chosen calendar date
                  to review every logged meal.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="bento-card bento-card--span8"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.16 }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.8fr)',
                  gap: 24,
                  alignItems: 'center',
                }}
                className="bento-split-inner"
              >
                <div>
                  <span className="badge badge--coral">Personal Metrics</span>
                  <h3 style={{ fontSize: '1.65rem', marginTop: 12, color: 'var(--aubergine-950)' }}>
                    Built around your age, height, and weight profile.
                  </h3>
                  <p style={{ marginTop: 10, color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
                    Register once with your personal wellness baseline and access a dedicated
                    profile view alongside your daily tracking streak.
                  </p>
                </div>
                <div
                  style={{
                    background: 'rgba(255,255,255,0.85)',
                    borderRadius: 'var(--radius-lg)',
                    padding: 18,
                    border: '1px solid rgba(45,22,43,0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                  }}
                >
                  {['Quick serving scaling', 'Direct API persistence', 'Role-isolated Admin Console'].map(
                    (point) => (
                      <div
                        key={point}
                        style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 600, fontSize: '0.9rem' }}
                      >
                        <span
                          style={{
                            width: 22,
                            height: 22,
                            borderRadius: '50%',
                            background: 'var(--botanical-600)',
                            color: '#fff',
                            display: 'grid',
                            placeItems: 'center',
                            flexShrink: 0,
                          }}
                        >
                          <Check size={13} />
                        </span>
                        {point}
                      </div>
                    )
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section
        id="how-it-works"
        className="section-block"
        style={{ background: 'var(--ivory-100)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 36,
              alignItems: 'center',
            }}
          >
            <div>
              <span className="eyebrow">How NUTRIFY Works</span>
              <h2 style={{ fontSize: 'clamp(2rem, 3.4vw, 2.9rem)', marginTop: 14 }}>
                Three mindful steps from plate to clarity.
              </h2>
              <p style={{ marginTop: 12, color: 'var(--text-secondary)' }}>
                No clutter, no guesswork. Create your profile, explore curated nutrition
                data, and watch your daily summary update immediately.
              </p>
            </div>

            <div
              style={{
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-md)',
                maxHeight: 280,
              }}
            >
              <img
                src="/images/wellness-table.jpg"
                alt="Sunlit sourdough fig ricotta toast and iced matcha latte on travertine"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div
                className="step-number"
                style={{ background: 'var(--coral-100)', color: 'var(--coral-600)' }}
              >
                01
              </div>
              <h3 style={{ fontSize: '1.35rem' }}>Create Your Wellness Profile</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                Sign up with your name, age, height, and weight to personalize your member
                workspace in seconds.
              </p>
            </div>

            <div className="step-card">
              <div
                className="step-number"
                style={{ background: 'var(--butter-100)', color: 'var(--aubergine-900)' }}
              >
                02
              </div>
              <h3 style={{ fontSize: '1.35rem' }}>Discover &amp; Inspect Foods</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                Browse the food library with live search (<Search size={13} style={{ display: 'inline' }} />),
                examine calories, protein, carbs, fats, and fiber per item.
              </p>
            </div>

            <div className="step-card">
              <div
                className="step-number"
                style={{ background: 'var(--botanical-100)', color: 'var(--botanical-700)' }}
              >
                03
              </div>
              <h3 style={{ fontSize: '1.35rem' }}>Track &amp; Revisit Anytime</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                Log servings to any date and explore your Food Journal to see how every bite
                adds up across days.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="section-block">
        <div className="container">
          <div
            className="card card--aubergine"
            style={{
              padding: '56px 42px',
              borderRadius: 'var(--radius-xl)',
              background: 'var(--grad-hero)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 28,
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            <div style={{ maxWidth: 580 }}>
              <span className="eyebrow eyebrow--aubergine">Ready to Nourish Better?</span>
              <h2 style={{ fontSize: 'clamp(2rem, 3.6vw, 2.9rem)', marginTop: 14, color: '#fff' }}>
                Start making every bite count today.
              </h2>
              <p style={{ marginTop: 12, color: 'rgba(253,251,247,0.82)', fontSize: '1.02rem' }}>
                Join NUTRIFY to track meals effortlessly, explore detailed nutrition facts,
                and keep your wellness story organized in one vibrant place.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link to="/register" className="btn btn--primary btn--lg">
                Create Free Account
                <ArrowRight size={18} />
              </Link>
              <Link to="/login" className="btn btn--outline-light btn--lg">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
