import React from 'react';

interface PuzzlePieceProps {
  piece: {
    id: number;
    imagePart: string;
    row: number;
    col: number;
    isBlank: boolean;
  };
  onClick: () => void;
}

const PuzzlePiece: React.FC<PuzzlePieceProps> = ({ piece, onClick }) => {
  if (piece.isBlank) {
    return (
      <div
        className="w-20 h-20 bg-white border-2 border-dashed border-gray-300 cursor-not-allowed flex items-center justify-center"
        style={{ gridRow: piece.row + 1, gridColumn: piece.col + 1 }}
      >
      </div>
    );
  }

  return (
    <div
      className="w-20 h-20 cursor-pointer hover:scale-105 transition-transform border-2 border-gray-200 flex items-center justify-center overflow-hidden"
      style={{
        gridRow: piece.row + 1,
        gridColumn: piece.col + 1,
      }}
      onClick={onClick}
    >
      <img
        src={piece.imagePart}
        alt={`Pieza ${piece.id}`}
        className="w-full h-full object-cover"
      />
    </div>
  );
};

export default PuzzlePiece;