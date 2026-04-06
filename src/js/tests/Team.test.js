import Team from '../Team';

describe('Team', () => {
  let team;
  let character1;
  let character2;
  let character3;
  
  beforeEach(() => {
    team = new Team();
    character1 = { name: 'Лучник', type: 'Bowman' };
    character2 = { name: 'Мечник', type: 'Swordsman' };
    character3 = { name: 'Маг', type: 'Magician' };
  });
  
  describe('add', () => {
    test('should add character to team', () => {
      team.add(character1);
      expect(team.toArray()).toContain(character1);
      expect(team.members.size).toBe(1);
    });
    
    test('should throw error when adding duplicate character', () => {
      team.add(character1);
      expect(() => team.add(character1)).toThrow('Персонаж уже существует в команде');
    });
    
    test('should allow adding different characters', () => {
      team.add(character1);
      team.add(character2);
      expect(team.toArray()).toHaveLength(2);
      expect(team.toArray()).toContain(character1);
      expect(team.toArray()).toContain(character2);
    });
  });
  
  describe('addAll', () => {
    test('should add multiple characters', () => {
      team.addAll(character1, character2, character3);
      expect(team.toArray()).toHaveLength(3);
      expect(team.toArray()).toContain(character1);
      expect(team.toArray()).toContain(character2);
      expect(team.toArray()).toContain(character3);
    });
    
    test('should not throw error when adding duplicates', () => {
      team.addAll(character1, character1, character2);
      expect(team.toArray()).toHaveLength(2);
      expect(team.toArray()).toContain(character1);
      expect(team.toArray()).toContain(character2);
    });
    
    test('should handle empty arguments', () => {
      team.addAll();
      expect(team.toArray()).toHaveLength(0);
    });
    
    test('should work with spread operator', () => {
      const characters = [character1, character2, character3];
      team.addAll(...characters);
      expect(team.toArray()).toHaveLength(3);
    });
  });
  
  describe('toArray', () => {
    test('should convert Set to array', () => {
      team.add(character1);
      team.add(character2);
      const array = team.toArray();
      expect(Array.isArray(array)).toBe(true);
      expect(array).toEqual([character1, character2]);
    });
    
    test('should return empty array when team is empty', () => {
      expect(team.toArray()).toEqual([]);
    });
    
    test('should return new array each time', () => {
      team.add(character1);
      const array1 = team.toArray();
      const array2 = team.toArray();
      expect(array1).toEqual(array2);
      expect(array1).not.toBe(array2);
    });
  });
});