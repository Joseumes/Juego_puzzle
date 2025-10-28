import { useState, useEffect } from 'react';

interface PuzzlePiece {
  id: number;
  imagePart: string; 
  row: number;
  col: number;
  isBlank: boolean;
}

export const usePuzzle = (imagePieces: string[]) => {
  const [pieces, setPieces] = useState<PuzzlePiece[]>([]);
  const [moves, setMoves] = useState(0);
  const [isSolved, setIsSolved] = useState(false);

  const createPieces = () => {
    const newPieces: PuzzlePiece[] = [];

    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        const id = row * 3 + col;
        const isBlank = id === 8; 

        newPieces.push({
          id,
          imagePart: isBlank ? '' : imagePieces[id],
          row,
          col,
          isBlank,
        });
      }
    }

    return newPieces;
  };

  const shufflePieces = (originalPieces: PuzzlePiece[]) => {
    const nonBlank = originalPieces.filter(p => !p.isBlank);
    const blank = originalPieces.find(p => p.isBlank)!;

    for (let i = nonBlank.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [nonBlank[i], nonBlank[j]] = [nonBlank[j], nonBlank[i]];
    }
    const shuffled = [...nonBlank, blank];
    shuffled.forEach((piece, index) => {
      piece.row = Math.floor(index / 3);
      piece.col = index % 3;
    });

    return shuffled;
  };

  const initializeGame = () => {
    const originalPieces = createPieces();
    const shuffledPieces = shufflePieces(originalPieces);
    setPieces(shuffledPieces);
    setMoves(0);
    setIsSolved(false);
  };


    const getSolutionPieces = () => {
        const solution: PuzzlePiece[] = [];
        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 3; col++) {
            const id = row * 3 + col;
            const isBlank = id === 8;
            solution.push({
                id,
                imagePart: isBlank ? '' : imagePieces[id],
                row,
                col,
                isBlank,
            });
            }
        }
        return solution;
        };

  const movePiece = (clickedPiece: PuzzlePiece) => {
    if (isSolved) return;

    const blankPiece = pieces.find(p => p.isBlank)!;
    const { row: clickedRow, col: clickedCol } = clickedPiece;
    const { row: blankRow, col: blankCol } = blankPiece;

    const isAdjacent =
      (Math.abs(clickedRow - blankRow) === 1 && clickedCol === blankCol) ||
      (Math.abs(clickedCol - blankCol) === 1 && clickedRow === blankRow);

    if (!isAdjacent) return;
    const newPieces = pieces.map(p => {
      if (p.id === clickedPiece.id) {
        return { ...p, row: blankRow, col: blankCol };
      }
      if (p.id === blankPiece.id) {
        return { ...p, row: clickedRow, col: clickedCol };
      }
      return p;
    });

    setPieces(newPieces);
    setMoves(prev => prev + 1);
    const isNowSolved = newPieces.every(piece => {
      const expectedRow = Math.floor(piece.id / 3);
      const expectedCol = piece.id % 3;
      return piece.row === expectedRow && piece.col === expectedCol;
    });

    setIsSolved(isNowSolved);
  };

  useEffect(() => {
    initializeGame();
  }, [imagePieces]);

  return {
    pieces,
    moves,
    isSolved,
    movePiece,
    resetGame: initializeGame,
    getSolutionPieces,
  };
};