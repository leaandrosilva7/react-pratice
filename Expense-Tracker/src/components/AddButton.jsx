const AddButton = ({onClick}) => {
  return (
    <button onClick={onClick}
      className="fixed bottom-6 right-6 w-14 h-14 bg-purple-600 hover:bg-purple-500 rounded-full text-3xl flex items-center justify-center shadow-lg shadow-purple-500/40 transition-all"
    >
      +
    </button>
  );
};

export default AddButton