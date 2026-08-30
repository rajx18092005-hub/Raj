/**
 * Audio pronunciation utility using standard Web SpeechSynthesis API
 */
export function speakMedicalTerm(term: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    console.warn('Speech synthesis is not supported in this browser.');
    return;
  }

  try {
    window.speechSynthesis.cancel(); // Stop any pending speech
    const utterance = new SpeechSynthesisUtterance(term);
    utterance.rate = 0.85; // Slightly slower for clear medical phonetics
    utterance.pitch = 1.0;
    utterance.lang = 'en-US';
    
    // Choose a clear voice if available
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Samantha') || v.name.includes('David')));
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    window.speechSynthesis.speak(utterance);
  } catch (err) {
    console.error('Failed to pronounce term:', err);
  }
}
