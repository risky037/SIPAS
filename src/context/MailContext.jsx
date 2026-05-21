import { createContext, useContext, useEffect, useState } from "react";
import { initialData } from "../utils/initialData";
import { v4 as uuid } from "uuid";

const MailContext = createContext();

export const MailProvider = ({ children }) => {
  const [incoming, setIncoming] = useState([]);
  const [outgoing, setOutgoing] = useState([]);
  const [disposisi, setDisposisi] = useState([]);
  const [role, setRole] = useState("Admin");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("sipas"));

    if (data) {
      setIncoming(data.incoming);
      setOutgoing(data.outgoing);
      setDisposisi(data.disposisi);
    } else {
      setIncoming(initialData.incoming);
      setOutgoing(initialData.outgoing);
      setDisposisi(initialData.disposisi);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "sipas",
      JSON.stringify({
        incoming,
        outgoing,
        disposisi
      })
    );
  }, [incoming, outgoing, disposisi]);

  const addIncoming = (mail) => {
    setIncoming([...incoming, { id: uuid(), ...mail }]);
  };

  const addOutgoing = (mail) => {
    setOutgoing([...outgoing, { id: uuid(), ...mail }]);
  };

  const addDisposisi = (item) => {
    setDisposisi([...disposisi, { id: uuid(), ...item }]);
  };

  return (
    <MailContext.Provider
      value={{
        incoming,
        outgoing,
        disposisi,
        role,
        setRole,
        addIncoming,
        addOutgoing,
        addDisposisi
      }}
    >
      {children}
    </MailContext.Provider>
  );
};

export const useMail = () => useContext(MailContext);