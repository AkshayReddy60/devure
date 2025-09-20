import singerImg from '../assets/singer.png';
import djImg from '../assets/dj.png';
import dancerImg from '../assets/dancer.png';
import speakerImg from '../assets/speaker.png';

export const artists = [
  {
    id: 'a1',
    name: 'Akshay',
    category: ['Singer'],
    languages: ['Hindi', 'English'],
    feeRange: '₹20k-50k',
    location: 'Mumbai',
    image: singerImg,
  },
  {
    id: 'a2',
    name: 'Sai',
    category: ['DJ'],
    languages: ['English'],
    feeRange: '₹10k-20k',
    location: 'Bengaluru',
    image: djImg,
  },
  {
    id: 'a3',
    name: 'Yash',
    category: ['Dancer'],
    languages: ['Hindi', 'Tamil'],
    feeRange: '₹50k-1L',
    location: 'Chennai',
    image: dancerImg,
  },
  {
    id: 'a4',
    name: 'Bhuvan',
    category: ['Speaker'],
    languages: ['English', 'Hindi'],
    feeRange: '₹5k-10k',
    location: 'Delhi',
    image: speakerImg,
  },
];
