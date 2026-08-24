import React from 'react';

function MCQGrid({ question, onPick, selectedAnswer, showResult }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
      {question.options.map(opt => {
        let bg = 'rgba(255,255,255,0.08)';
        let border = '2px solid rgba(255,255,255,0.18)';
        if (showResult) {
          if (opt === question.answer)    { bg = 'rgba(34,197,94,0.25)'; border = '2px solid #22c55e'; }
          else if (opt === selectedAnswer){ bg = 'rgba(239,68,68,0.25)'; border = '2px solid #ef4444'; }
        }
        return (
          <button key={opt} onClick={() => onPick(opt)} disabled={showResult}
            style={{
              padding: '18px 10px', borderRadius: 14, background: bg, border,
              fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1.45rem',
              color: '#fff', cursor: showResult ? 'default' : 'pointer',
              transition: 'all .15s', minHeight: 58,
              boxShadow: '0 3px 10px rgba(0,0,0,0.2)',
            }}>{opt}</button>
        );
      })}
    </div>
  );
}

function FillInput({ fillInput, onNumpad }) {
  return (
    <>
      <div style={{
        background: 'rgba(0,0,0,0.32)', border: '2px solid rgba(255,255,255,0.22)',
        borderRadius: 14, padding: '16px', textAlign: 'center',
        fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '2.1rem',
        color: '#fbbf24', marginBottom: 14, minHeight: 64, letterSpacing: 4,
      }}>{fillInput || '___'}</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, maxWidth: 280, margin: '0 auto' }}>
        {[1,2,3,4,5,6,7,8,9,'⌫',0,'✓'].map(k => (
          <button key={k} onClick={() => onNumpad(String(k))}
            style={{
              padding: '14px', borderRadius: 12,
              background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(168,130,255,0.25)',
              fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1.25rem',
              color: k === '⌫' ? '#ef4444' : '#fff', cursor: 'pointer', minHeight: 48,
            }}>{k}</button>
        ))}
      </div>
    </>
  );
}

function TFButtons({ onPick, showResult }) {
  return (
    <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
      {[{ label: '✅ Correct', val: true, bg: '#22c55e' }, { label: '❌ Wrong', val: false, bg: '#ef4444' }].map(b => (
        <button key={String(b.val)} onClick={() => onPick(b.val)} disabled={showResult}
          style={{
            padding: '18px 40px', borderRadius: 14, fontFamily: 'Nunito,sans-serif',
            fontWeight: 900, fontSize: '1.15rem', cursor: showResult ? 'default' : 'pointer',
            border: 'none', background: b.bg, color: '#fff', minHeight: 52,
            boxShadow: '0 4px 14px rgba(0,0,0,0.25)',
          }}>{b.label}</button>
      ))}
    </div>
  );
}

export default function QuestionCard({ question, fillInput, onPick, onNumpad, onTF, selectedAnswer, showResult }) {
  if (!question) return null;
  return (
    <div style={{
      background: 'rgba(36,26,90,0.92)', border: '1px solid rgba(168,130,255,0.25)',
      borderRadius: 22, padding: '24px 26px', flex: 1,
      display: 'flex', flexDirection: 'column', gap: 16,
      boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
    }}>
      <p style={{
        fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1.2rem',
        textAlign: 'center', lineHeight: 1.5, color: '#fff',
      }}>
        {question.question.split('\n').map((l, i) => <React.Fragment key={i}>{l}{i < question.question.split('\n').length - 1 && <br />}</React.Fragment>)}
      </p>
      {(question.type === 'mcq' || question.type === 'story' || question.type === 'missing') && (
        <MCQGrid question={question} onPick={onPick} selectedAnswer={selectedAnswer} showResult={showResult} />
      )}
      {question.type === 'fill' && <FillInput fillInput={fillInput} onNumpad={onNumpad} />}
      {question.type === 'tf'   && <TFButtons onPick={onTF} showResult={showResult} />}
    </div>
  );
}
