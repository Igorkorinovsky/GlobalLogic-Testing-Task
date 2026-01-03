export function randomString(len: number): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  return Array.from({ length: len }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

export function emailSummary(subject: string, body: string): string {
  const { letters, numbers } = countLettersAndNumbers(body);
  return `Received mail on theme "${subject}" with message: "${body}". It contains ${letters} letters and ${numbers} numbers.`;
}



export function countLettersAndNumbers(text: string): { letters: number; numbers: number } { 
  let letters = 0, numbers = 0; 
  for (const ch of text) { 
  if (/[A-Za-z]/.test(ch)) letters++; 
  else if (/[0-9]/.test(ch)) numbers++; } return { letters, numbers }; 
}
