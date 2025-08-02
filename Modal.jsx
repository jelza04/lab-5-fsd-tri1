export default function Modal({ show, onClose, children }) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-lg max-w-sm">
        {children}
        <button onClick={onClose} className="mt-4 bg-emerald-500 text-white px-4 py-2 rounded hover:bg-pink-600">
          Close
        </button>
      </div>
    </div>
  );
}
// This Modal component displays a modal dialog with a close button and allows passing children content.