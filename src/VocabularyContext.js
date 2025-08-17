import React, { createContext, useEffect, useState } from "react";
import axios from "axios";

// Tạo context
export const VocabularyContext = createContext();

// Provider
export const VocabularyProvider = ({ children }) => {
  const [words, setWords] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const sheetUrl =
          "https://docs.google.com/spreadsheets/d/12KvLGkmgTzdA0qfSfixzOOoFvfqeEBMdW2-X9ESDh6I/gviz/tq?tqx=out:csv";

        const response = await axios.get(sheetUrl);
        const rows = response.data.split("\n").map((row) => row.split(","));

        // Bỏ hàng tiêu đề
        const data = rows.slice(1).map((r) => ({
          english: r[0],
          vietnamese: r[1],
          type: r[2],
        }));

        setWords(data);
      } catch (error) {
        console.error("Lỗi fetch sheet:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <VocabularyContext.Provider value={{ words }}>
      {children}
    </VocabularyContext.Provider>
  );
};
