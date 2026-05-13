import Title from "./components/Title.jsx";
import ResumeCards from "./components/ResumeCards.jsx";
import TransactionList from "./components/TransactionList.jsx";
import AddButton from "./components/AddButton.jsx";
import Modal from "./components/Modal.jsx";
import { useEffect, useState } from "react";

export default function App() {
  // Transactions Section
  const [transactions, setTransactions] = useState(() => {
    const localData = localStorage.getItem("transactions");
    return localData ? JSON.parse(localData) : [];
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  // Capturando Dados
  const [name, setName] = useState("");
  const handleName = (e) => {
    setName(e.target.value);
  };

  const [value, setValue] = useState(0);
  const handleValue = (e) => {
    setValue(Number(e.target.value));
  };

  const [type, setType] = useState("income");
  const handleType = (e) => {
    setType(e.target.value);
  };

  const [date, setDate] = useState("");
  const handleDate = (e) => {
    setDate(e.target.value.split("-").join("/"));
  };
  //

  // Criando Transaction
  const handleTransaction = (e) => {
    e.preventDefault();

    if (name == "" || value == 0 || date == "") return;

    const transaction = {
      name,
      value,
      date,
      type,
    };

    // Salvando Transaction
    setTransactions([...transactions, transaction]);

    setName("");
    setDate("");
    setValue(0);
    setShowModal(false);
  };

  // Modal Config
  const [showModal, setShowModal] = useState(false);
  const handleModal = () => {
    setShowModal(!showModal);
  };

  return (
    <div className="w-full px-6 min-h-screen bg-gradient-to-br from-[#0d0d1a] to-[#1a1a2e] text-white p-6 relative">
      {/* Título */}
      <Title />

      {/* Cards de Resumo */}
      <ResumeCards transactions={transactions} />

      {/* Lista de Transações */}
      <TransactionList transactions={transactions} />

      {/* Botão de adicionar */}
      <AddButton onClick={handleModal} />

      {/* Modal */}
      {showModal && (
        <Modal
          handleName={handleName}
          handleValue={handleValue}
          handleType={handleType}
          handleDate={handleDate}
          handleTransaction={handleTransaction}
          onClick={handleModal}
        />
      )}
    </div>
  );
}
