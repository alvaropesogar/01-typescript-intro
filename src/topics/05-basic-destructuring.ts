interface AudioPlayer {
    audioVolume: number;
    songDuration: number;
    song: string;
    details: Details;
}

interface Details {
    author: string;
    year: number;
}

const audioPlayer: AudioPlayer = {
    audioVolume: 90,
    songDuration: 36,
    song: 'Mess',
    details: { 
        author: 'Ed Sheeran',
        year: 2015
    }
}

const { author: autor } = audioPlayer.details; // Renombramos la propiedad author a autor
const { song: title, songDuration: duration } = audioPlayer; // Renombramos las propiedades song y songDuration a title y duration respectivamente

// console.log('Song author', autor);
// console.log('Song info', title);
// console.log('Song duration', duration);

// Desestructuracion de arreglos

const [p1, p2, trunks]: string[] = ['Goku', 'Vegeta', 'Trunks'];

console.error('Personaje 1:', trunks || 'No hay personaje');

export {};