import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState, type SubmitEvent } from "react";
import { createCard } from "../../api/cards";
import styles from "./NewCardForm.module.css";

export function NewCardForm() {
  const [inputText, setInputText] = useState("");
  const queryClient = useQueryClient();
  const { mutate, isPending, isError } = useMutation({
    mutationFn: createCard,
    onSuccess: () => {
      setInputText("");
      return queryClient.invalidateQueries({ queryKey: ["cards"] });
    },
  });
  const title = inputText.trim();

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (title && !isPending) mutate(title);
  }

  return (
    <>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          className={styles.input}
          aria-label="Название карточки"
          placeholder="Название карточки"
          value={inputText}
          disabled={isPending}
          onChange={(event) => setInputText(event.target.value)}
        />
        <button className={styles.button} type="submit" disabled={!title || isPending}>
          Добавить
        </button>
      </form>
      {isError && <p role="alert">Не удалось создать карточку</p>}
    </>
  );
}
