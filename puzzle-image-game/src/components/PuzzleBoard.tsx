import React, { useState } from 'react';
import PuzzlePiece from './PuzzlePiece';
import SolutionModal from './SolutionModal';
import { usePuzzle } from '../hooks/usePuzzle';

interface PuzzleBoardProps {
  imagePieces: string[];
}

const PuzzleBoard: React.FC<PuzzleBoardProps> = ({ imagePieces }) => {
  const { pieces, moves, isSolved, movePiece, resetGame, getSolutionPieces } = usePuzzle(imagePieces);
  const [showSolution, setShowSolution] = useState(false);

  return (
    <>
      <div className="bg-base-100 p-6 rounded-xl shadow-2xl max-w-md mx-auto">
        <h1 className="text-3xl font-extrabold text-center mb-6 text-primary">🎮 Puzzle de Imagen</h1>

        <div className="grid grid-cols-3 gap-1 mb-6">
          {pieces.map(piece => (
            <PuzzlePiece
              key={piece.id}
              piece={piece}
              onClick={() => movePiece(piece)}
            />
          ))}
        </div>

        <div className="flex flex-wrap gap-3 justify-center mb-6">
          <span className="text-lg font-semibold">
            Movimientos: <span className="badge badge-primary">{moves}</span>
          </span>
          {isSolved && (
            <span className="badge badge-success badge-lg">🎉 ¡Resuelto!</span>
          )}
        </div>

        <div className="flex flex-wrap gap-3 justify-center">
          <button
            onClick={resetGame}
            className="btn btn-primary"
          >
            Reiniciar
          </button>
          <button
            onClick={() => setShowSolution(true)}
            className="btn btn-outline btn-secondary"
          >
            Ver Solución
          </button>
        </div>
      </div>
      <SolutionModal
        isOpen={showSolution}
        onClose={() => setShowSolution(false)}
        imagePieces={imagePieces}
      />
    </>
  );
};

export default PuzzleBoard;