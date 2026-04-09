import { useState, useMemo } from 'react';

const fmt = (n) =>
  n >= 1000000
    ? `$${(n / 1000000).toFixed(2)}M`
    : n >= 1000
    ? `$${(n / 1000).toFixed(1)}K`
    : `$${n.toFixed(2)}`;
const fmtF = (n) =>
  n >= 1000000
    ? `${(n / 1000000).toFixed(1)}M`
    : n >= 1000
    ? `${(n / 1000).toFixed(0)}K`
    : n;

const ZOOP_RATES = { ad: 8.5, sub: 14.2, goods: 4.8, shop: 6.3 };
const calcEarnings = (foll) => {
  const k = foll / 1000;
  return (
    (ZOOP_RATES.ad + ZOOP_RATES.sub + ZOOP_RATES.goods + ZOOP_RATES.shop) * k
  );
};

const SliderRow = ({
  label,
  value,
  min,
  max,
  onChange,
  color,
  display,
  step = 1,
}) => (
  <div style={{ marginBottom: 14 }}>
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: 13,
        color: '#94a3b8',
        marginBottom: 5,
      }}
    >
      <span>{label}</span>
      <strong style={{ color }}>{display}</strong>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(+e.target.value)}
      style={{ width: '100%', accentColor: color, cursor: 'pointer' }}
    />
  </div>
);

export default function App() {
  const [l1Count, setL1Count] = useState(10);
  const [l1Followers, setL1Followers] = useState(50000);
  const [l2Count, setL2Count] = useState(20);
  const [l2Followers, setL2Followers] = useState(30000);

  const l1Earn = useMemo(() => calcEarnings(l1Followers), [l1Followers]);
  const l2Earn = useMemo(() => calcEarnings(l2Followers), [l2Followers]);
  const l1Monthly = l1Count * l1Earn * 0.05;
  const l2Monthly = l2Count * l2Earn * 0.025;
  const total = l1Monthly + l2Monthly;

  return (
    <div
      style={{
        background: '#020817',
        minHeight: '100vh',
        fontFamily: "'Segoe UI', sans-serif",
        color: '#e2e8f0',
        padding: '28px 18px',
      }}
    >
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <div
          style={{
            fontSize: 42,
            fontWeight: 900,
            letterSpacing: 6,
            background: 'linear-gradient(90deg, #f472b8, #a78bfa, #38bdf8)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: 4,
          }}
        >
          ZOOP
        </div>
        <div
          style={{
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: 4,
            color: '#475569',
            textTransform: 'uppercase',
            marginBottom: 6,
          }}
        >
          Referral Income Calculator
        </div>
        <div
          style={{
            width: 48,
            height: 3,
            background: 'linear-gradient(90deg, #f472b8, #a78bfa)',
            borderRadius: 999,
            margin: '0 auto 10px',
          }}
        />
        <p style={{ color: '#64748b', fontSize: 13, margin: 0 }}>
          Build a network. Earn passively. Forever.
        </p>
      </div>

      {/* Rate Badges */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 22 }}>
        <div
          style={{
            flex: 1,
            background: '#0f172a',
            border: '1px solid #f472b855',
            borderRadius: 16,
            padding: '16px 12px',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 4 }}>
            🔗 Direct Referrals
          </div>
          <div
            style={{
              fontSize: 36,
              fontWeight: 900,
              color: '#f472b8',
              lineHeight: 1,
            }}
          >
            5%
          </div>
          <div style={{ fontSize: 11, color: '#64748b', marginTop: 4 }}>
            of their ZOOP earnings
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 20,
            color: '#334155',
          }}
        >
          +
        </div>
        <div
          style={{
            flex: 1,
            background: '#0f172a',
            border: '1px solid #a78bfa55',
            borderRadius: 16,
            padding: '16px 12px',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 4 }}>
            🔗🔗 2nd-Order Referrals
          </div>
          <div
            style={{
              fontSize: 36,
              fontWeight: 900,
              color: '#a78bfa',
              lineHeight: 1,
            }}
          >
            2.5%
          </div>
          <div style={{ fontSize: 11, color: '#64748b', marginTop: 4 }}>
            of their referrals' earnings
          </div>
        </div>
      </div>

      {/* Level 1 */}
      <div
        style={{
          background: '#0f172a',
          borderRadius: 18,
          padding: 20,
          marginBottom: 12,
          border: '1px solid #f472b833',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16,
          }}
        >
          <span style={{ fontWeight: 700, color: '#f472b8', fontSize: 14 }}>
            🔗 Level 1 — Your Direct Referrals
          </span>
          <span
            style={{
              background: '#f472b822',
              color: '#f472b8',
              fontSize: 11,
              fontWeight: 800,
              padding: '3px 10px',
              borderRadius: 999,
            }}
          >
            5%
          </span>
        </div>
        <SliderRow
          label="Creators you refer"
          value={l1Count}
          min={1}
          max={200}
          onChange={setL1Count}
          color="#f472b8"
          display={l1Count}
        />
        <SliderRow
          label="Avg followers per creator"
          value={l1Followers}
          min={1000}
          max={1000000}
          step={1000}
          onChange={setL1Followers}
          color="#f472b8"
          display={fmtF(l1Followers)}
        />
        <div
          style={{
            background: '#020817',
            borderRadius: 12,
            padding: '14px 16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 4,
          }}
        >
          <div style={{ fontSize: 12, color: '#64748b', lineHeight: 1.8 }}>
            <div>
              Avg creator earns{' '}
              <span style={{ color: '#e2e8f0' }}>{fmt(l1Earn)}/mo</span>
            </div>
            <div>
              5% × {l1Count} creator{l1Count !== 1 ? 's' : ''}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 11, color: '#64748b' }}>Your cut/mo</div>
            <div style={{ fontSize: 26, fontWeight: 900, color: '#f472b8' }}>
              {fmt(l1Monthly)}
            </div>
          </div>
        </div>
      </div>

      {/* Level 2 */}
      <div
        style={{
          background: '#0f172a',
          borderRadius: 18,
          padding: 20,
          marginBottom: 18,
          border: '1px solid #a78bfa33',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16,
          }}
        >
          <span style={{ fontWeight: 700, color: '#a78bfa', fontSize: 14 }}>
            🔗🔗 Level 2 — Their Referrals
          </span>
          <span
            style={{
              background: '#a78bfa22',
              color: '#a78bfa',
              fontSize: 11,
              fontWeight: 800,
              padding: '3px 10px',
              borderRadius: 999,
            }}
          >
            2.5%
          </span>
        </div>
        <SliderRow
          label="Creators referred by your referrals"
          value={l2Count}
          min={1}
          max={500}
          onChange={setL2Count}
          color="#a78bfa"
          display={l2Count}
        />
        <SliderRow
          label="Avg followers per L2 creator"
          value={l2Followers}
          min={1000}
          max={1000000}
          step={1000}
          onChange={setL2Followers}
          color="#a78bfa"
          display={fmtF(l2Followers)}
        />
        <div
          style={{
            background: '#020817',
            borderRadius: 12,
            padding: '14px 16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 4,
          }}
        >
          <div style={{ fontSize: 12, color: '#64748b', lineHeight: 1.8 }}>
            <div>
              Avg creator earns{' '}
              <span style={{ color: '#e2e8f0' }}>{fmt(l2Earn)}/mo</span>
            </div>
            <div>
              2.5% × {l2Count} creator{l2Count !== 1 ? 's' : ''}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 11, color: '#64748b' }}>Your cut/mo</div>
            <div style={{ fontSize: 26, fontWeight: 900, color: '#a78bfa' }}>
              {fmt(l2Monthly)}
            </div>
          </div>
        </div>
      </div>

      {/* Total */}
      <div
        style={{
          background: 'linear-gradient(135deg, #f472b818, #a78bfa18)',
          border: '1px solid #f472b844',
          borderRadius: 20,
          padding: 24,
          textAlign: 'center',
          marginBottom: 18,
        }}
      >
        <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>
          💸 Total Referral Income
        </div>
        <div
          style={{
            fontSize: 52,
            fontWeight: 900,
            background: 'linear-gradient(90deg, #f472b8, #a78bfa)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            lineHeight: 1.1,
          }}
        >
          {fmt(total)}
        </div>
        <div style={{ fontSize: 13, color: '#64748b', marginBottom: 18 }}>
          /month
        </div>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
          {[
            ['L1 Income', fmt(l1Monthly), '#f472b8'],
            ['L2 Income', fmt(l2Monthly), '#a78bfa'],
            ['Per Year', fmt(total * 12), '#38bdf8'],
          ].map(([lbl, val, color]) => (
            <div
              key={lbl}
              style={{
                background: '#0f172a',
                borderRadius: 12,
                padding: '10px 14px',
                flex: 1,
              }}
            >
              <div style={{ fontSize: 10, color: '#64748b', marginBottom: 3 }}>
                {lbl}
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, color }}>{val}</div>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div
        style={{
          background: '#0f172a',
          borderRadius: 16,
          padding: 18,
          border: '1px solid #1e293b',
        }}
      >
        <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 12 }}>
          🔁 How It Works
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            flexWrap: 'wrap',
            fontSize: 12,
            color: '#64748b',
            marginBottom: 10,
          }}
        >
          <span
            style={{
              background: '#f472b822',
              color: '#f472b8',
              borderRadius: 999,
              padding: '3px 10px',
              fontWeight: 700,
            }}
          >
            You
          </span>
          <span>refer a creator →</span>
          <span
            style={{
              background: '#f472b822',
              color: '#f472b8',
              borderRadius: 999,
              padding: '3px 10px',
              fontWeight: 700,
            }}
          >
            earn 5%
          </span>
          <span>of their earnings, forever</span>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            flexWrap: 'wrap',
            fontSize: 12,
            color: '#64748b',
          }}
        >
          <span
            style={{
              background: '#a78bfa22',
              color: '#a78bfa',
              borderRadius: 999,
              padding: '3px 10px',
              fontWeight: 700,
            }}
          >
            They
          </span>
          <span>refer someone →</span>
          <span
            style={{
              background: '#a78bfa22',
              color: '#a78bfa',
              borderRadius: 999,
              padding: '3px 10px',
              fontWeight: 700,
            }}
          >
            you earn 2.5%
          </span>
          <span>of that creator's earnings too</span>
        </div>
      </div>

      <div
        style={{
          textAlign: 'center',
          marginTop: 20,
          fontSize: 11,
          color: '#334155',
        }}
      >
        Estimates based on projected ZOOP monetization rates. © ZOOP 2026
      </div>
    </div>
  );
}
