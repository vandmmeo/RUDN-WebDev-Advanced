import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRef } from "react";
import { deleteCard } from "../../api/cards";
import type { Card } from "../../types/card";
import styles from "./BoardCard.module.css";

type BoardCardProps = Pick<Card, "id" | "title" | "isDone">;

export function BoardCard({ id, title, isDone }: BoardCardProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const queryClient = useQueryClient();
  const { mutate, isPending, isError } = useMutation({
    mutationFn: deleteCard,
    onSuccess: () => {
      queryClient.setQueryData<Card[]>(["cards"], (cards) =>
        cards?.filter((card) => card.id !== id),
      );
      return queryClient.invalidateQueries({ queryKey: ["cards"] });
    },
  });

  function confirmDelete() {
    dialog.current?.close();
    mutate(id);
  }

  return (
    <div className={styles.card}>
      <div className={styles.row}>
        <span className={isDone ? styles.isDone : undefined}>{title}</span>
        <button
          type="button"
          className={styles.remove}
          disabled={isPending}
          aria-label={`Удалить карточку «${title}»`}
          onClick={() => dialog.current?.showModal()}
        >
          {isPending ? "Удаление…" : "Удалить"}
        </button>
      </div>
      {isError && (
        <p className={styles.error} role="alert">
          Не удалось удалить карточку. Попробуйте ещё раз.
        </p>
      )}

      <dialog ref={dialog} className={styles.dialog} aria-label="Удаление карточки">
        <h3>Удалить карточку?</h3>
        <p>«{title}»</p>
        <div className={styles.actions}>
          <button type="button" onClick={() => dialog.current?.close()}>
            Отмена
          </button>
          <button type="button" className={styles.confirm} onClick={confirmDelete}>
            Удалить
          </button>
        </div>
      </dialog>
    </div>
  );
}
