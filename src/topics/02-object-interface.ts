const skills: string[] = ['Bash', 'Counter', 'Healing'];


interface Character {
  name: string;
  hp: number;
  skills: string[];
  hometown?: string; // Propiedad opcional
}


const strider: Character = {
  name: 'Strider',
  hp: 100,
  skills: skills,
};

strider.hometown = 'Rivendell';

console.table(strider);

export {}; 