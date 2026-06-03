import React from 'react';

function MCQGrid({ question, onPick, selectedAnswer, showResult }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
      {question.options.map(opt => {
        let bg = 'rgba(255,255,255,0.07)';
        let border = '2px solid rgba(255,255,255,0.13)';
        if (showResult) {
          if (opt === question.answer)    { bg = 'rgba(34,197,94,0.2)';  border = '2px solid #22c55e'; }
          else if (opt === selectedAnswer){ bg = 'rgba(239,68,68,0.2)';  border = '2px solid #ef4444'; }
        }
        return (
          <button key={opt} onClick={() => onPick(opt)} disabled={showResult}
            style={{
              padding: '16px 8px', borderRadius: 12, background: bg, border,
              fontFamily: 'Nunito,sans-serif', fontWeight: 800, fontSize: '1.3rem',
              color: '#fff', cursor: showResult ? 'default' : 'pointer',
              transition: 'all .15s', minHeight: 52,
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
        background: 'rgba(0,0,0,0.28)', border: '2px solid rgba(255,255,255,0.18)',
        borderRadius: 12, padding: '14px', textAlign: 'center',
        fontFamily: 'Nunito,sans-serif', fontWeight: 900, fontSize: '1.8rem',
        color: '#fbbf24', marginBottom: 12, minHeight: 60, letterSpacing: 3,
      }}>{fillInput || '___'}</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 7, maxWidth: 260, margin: '0 auto' }}>
        {[1,2,3,4,5,6,7,8,9,'⌫',0,'✓'].map(k => (
          <button key={k} onClick={() => onNumpad(String(k))}
            style={{
              padding: '12px', borderRadius: 10,
              background: 'rgba(255,255,255,0.09)', border: '1px solid rgba(255,255,255,0.15)',
              fontFamily: 'Nunito,sans-serif', fontWeight: 800, fontSize: '1.1rem',
              color: k === '⌫' ? '#ef4444' : '#fff', cursor: 'pointer', minHeight: 44,
            }}>{k}</button>
        ))}
      </div>
    </>
  );
}

function TFButtons({ onPick, showResult }) {
  return (
    <div style={{ display: 'flex', gap: 14, justifyContent: 'center' }}>
      {[{ label: '✅ Correct', val: true, bg: '#22c55e' }, { label: '❌ Wrong', val: false, bg: '#ef4444' }].map(b => (
        <button key={String(b.val)} onClick={() => onPick(b.val)} disabled={showResult}
          style={{
            padding: '16px 36px', borderRadius: 12, fontFamily: 'Nunito,sans-serif',
            fontWeight: 800, fontSize: '1rem', cursor: showResult ? 'default' : 'pointer',
            border: 'none', background: b.bg, color: '#fff', minHeight: 44,
          }}>{b.label}</button>
      ))}
    </div>
  );
}

export default function QuestionCard({ question, fillInput, onPick, onNumpad, onTF, selectedAnswer, showResult }) {
  if (!question) return null;
  return (
    <div style={{
      background: 'rgba(30,13,74,0.88)', border: '1px solid rgba(255,255,255,0.13)',
      borderRadius: 18, padding: '20px 22px', flex: 1,
      display: 'flex', flexDirection: 'column', gap: 14,
    }}>
      <p style={{
        fontFamily: 'Nunito,sans-serif', fontWeight: 800, fontSize: '1.05rem',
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
