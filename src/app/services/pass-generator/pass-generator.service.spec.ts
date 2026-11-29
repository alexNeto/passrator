import {PassGeneratorService} from './pass-generator.service';
import {PassProperties} from './passProperties';

describe('PassGeneratorService', () => {
  const service = new PassGeneratorService();

  const allTypes: PassProperties = {
    quantity: 200,
    length: 12,
    hasLowerCase: true,
    hasUpperCase: true,
    hasNumbers: true,
    hasSpecialCharacters: true,
  };

  const only = (type: keyof PassProperties): PassProperties => ({
    ...allTypes,
    hasLowerCase: false,
    hasUpperCase: false,
    hasNumbers: false,
    hasSpecialCharacters: false,
    [type]: true,
  });

  it('generates the requested quantity and length', () => {
    const passwords = service.generate(allTypes);
    expect(passwords.length).toBe(200);
    passwords.forEach(p => expect(p.length).toBe(12));
  });

  it('includes every selected character type in each password', () => {
    service.generate(allTypes).forEach(p => {
      expect(p).toMatch(/[a-z]/);
      expect(p).toMatch(/[A-Z]/);
      expect(p).toMatch(/[0-9]/);
      expect(p).toMatch(/[^a-zA-Z0-9]/);
    });
  });

  it('uses only the selected character types', () => {
    service.generate(only('hasLowerCase')).forEach(p => expect(p).toMatch(/^[a-z]+$/));
    service.generate(only('hasUpperCase')).forEach(p => expect(p).toMatch(/^[A-Z]+$/));
    service.generate(only('hasNumbers')).forEach(p => expect(p).toMatch(/^[0-9]+$/));
    service.generate(only('hasSpecialCharacters')).forEach(p => expect(p).toMatch(/^[^a-zA-Z0-9]+$/));
  });

  it('returns nothing when no character type is selected', () => {
    expect(service.generate({...only('hasLowerCase'), hasLowerCase: false})).toEqual([]);
  });

  it('respects a length shorter than the number of selected types', () => {
    service.generate({...allTypes, length: 2}).forEach(p => expect(p.length).toBe(2));
  });

  it('uses crypto.getRandomValues, not Math.random', () => {
    const mathRandom = vi.spyOn(Math, 'random');
    const getRandomValues = vi.spyOn(crypto, 'getRandomValues');
    service.generate(allTypes);
    expect(mathRandom).not.toHaveBeenCalled();
    expect(getRandomValues).toHaveBeenCalled();
    vi.restoreAllMocks();
  });

  it('spreads characters evenly', () => {
    const counts: Record<string, number> = {};
    service.generate({...only('hasNumbers'), quantity: 1000, length: 20})
      .join('')
      .split('')
      .forEach(c => counts[c] = (counts[c] || 0) + 1);
    // 20,000 digits -> ~2,000 each
    expect(Object.keys(counts).length).toBe(10);
    Object.values(counts).forEach(n => {
      expect(n).toBeGreaterThan(1700);
      expect(n).toBeLessThan(2300);
    });
  });
});
