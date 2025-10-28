import PuzzleBoard from './components/PuzzleBoard';

import piece0 from './assets/images/img1.jpg';
import piece1 from './assets/images/img2.jpg';
import piece2 from './assets/images/img3.jpg';
import piece3 from './assets/images/img4.jpg';
import piece4 from './assets/images/img5.jpg';
import piece5 from './assets/images/img6.jpg';
import piece6 from './assets/images/img7.jpg';
import piece7 from './assets/images/img8.jpg';
import piece8 from './assets/images/img9.jpg'; 

function App() {
  const imagePieces = [
    piece0,
    piece1,
    piece2,
    piece3,
    piece4,
    piece5,
    piece6,
    piece7,
    piece8,
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-md mx-auto mt-8">
        <PuzzleBoard imagePieces={imagePieces} />
      </div>
    </div>
  );
}

export default App;