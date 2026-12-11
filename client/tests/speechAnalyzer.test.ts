import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { analyzeSpeechCoherence, evaluateBoothSpeech } from '../src/utils/speechAnalyzer.ts';

describe('Speak Booth speech analysis', () => {
  it('classifies silence without assigning a score', () => {
    const result = analyzeSpeechCoherence('  ', 'stage fear');
    assert.equal(result.isCoherent, false);
    assert.equal(result.reason, 'SILENCE');
    assert.equal(result.score, 0);
  });

  it('detects topic relevant speech and reports pace and word count', () => {
    const result = evaluateBoothSpeech(
      'I felt nervous when I faced the audience, but breathing slowly helped my voice stay steady. With practice I built confidence, shared my ideas clearly, and learned to overcome anxiety on stage.',
      'stage fear',
      30
    );
    assert.ok(result.wordCount > 20);
    assert.ok(result.wpm > 0);
    assert.equal(result.relevanceTone, 'emerald');
  });

  it('marks a very short transcript as incomplete', () => {
    const result = evaluateBoothSpeech('hello there', 'stage fear', 4);
    assert.equal(result.relevanceLabel, 'Incomplete');
    assert.equal(result.wordCount, 2);
  });
});
