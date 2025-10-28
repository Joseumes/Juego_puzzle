import React from 'react';

interface SolutionModalProps {
  isOpen: boolean;
  onClose: () => void;
  imagePieces: string[];
}

const SolutionModal: React.FC<SolutionModalProps> = ({ isOpen, onClose, imagePieces }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-base-100 rounded-xl shadow-2xl max-w-md w-full p-6 relative">
        <button
          onClick={onClose}
          className="btn btn-sm btn-circle absolute right-4 top-4"
        >
          ✕
        </button>
        <h2 className="text-2xl font-bold text-center mb-4">🎯 Solución</h2>
        <p className="text-center mb-4">Así debe quedar tu puzzle:</p>
        <div className="grid grid-cols-3 gap-1 mx-auto w-fit">
          {imagePieces.slice(0, 8).map((img, index) => (
            <div
              key={index}
              className="w-16 h-16 border border-gray-300 overflow-hidden"
            >
              <img
                src={img}
                alt={`Solución ${index}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
          <div className="w-16 h-16 bg-white border-2 border-dashed border-gray-300"></div>
        </div>

        <div className="text-center mt-4">
          <button onClick={onClose} className="btn btn-primary">
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};

export default SolutionModal;