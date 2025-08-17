import React, { useContext } from "react";
import { VocabularyContext } from "../../VocabularyContext";

const Vocabulary = () => {
  const { words } = useContext(VocabularyContext);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Từ vựng tiếng Anh</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>English</th>
            <th>Vietnamese</th>
            <th>Type</th>
          </tr>
        </thead>
        <tbody>
          {words.map((w, i) => (
            <tr key={i}>
              <td>{w.english}</td>
              <td>{w.vietnamese}</td>
              <td>{w.type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Vocabulary;
