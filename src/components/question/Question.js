import React from "react";
import styles from "./question.module.scss";
import classNames from "classnames/bind";

const cx = classNames.bind(styles);

export default function Question({
  word,
  options,
  onSelect,
  selectedOption,
  correctAnswer,
}) {
  document.addEventListener("keypress", (e) => {
    // Lấy phím mà người dùng bấm
    const key = e.key;
    if (key) onSelect(options[key - 1]);
  });
  return (
    <div className={cx("question")}>
      <h3 className={cx("word")}>{word.english}</h3>
      <div>
        {options.map((opt, idx) => {
          const optionClass = cx("option", {
            correct: selectedOption && opt === correctAnswer,
            wrong:
              selectedOption && opt === selectedOption && opt !== correctAnswer,
          });

          return (
            <div key={idx}>
              <button
                className={optionClass}
                onClick={() => !selectedOption && onSelect(opt)}
              >
                <p>{idx + 1}</p>
                <p>{opt}</p>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
