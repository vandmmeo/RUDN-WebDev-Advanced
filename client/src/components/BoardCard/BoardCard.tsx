import { useMutation, useQueryClient } from "@tanstack/react-query";
import { setCardDone } from "../../api/cards";
import styles from "./BoardCard.module.css";

type BoardCardProps = {
  id: string;
  title: string;
  isDone: boolean;
};

export function BoardCard({ id, title, isDone }: BoardCardProps) {
  const queryClient = useQueryClient();
  const { mutate, isPending, isError } = useMutation({
    mutationFn: (checked: boolean) => setCardDone(id, checked),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cards"] }),
  });

  return (
    <div>
      <div className={isDone ? styles.isDone : styles.card}>
        <label>
          <input
            type="checkbox"
            checked={isDone}
            disabled={isPending}
            onChange={(event) => mutate(event.currentTarget.checked)}
          />{" "}
          {title}
        </label>
      </div>
      {isError && <p role="alert">Не удалось сохранить отметку. Повтори попытку.</p>}
    </div>
  );
}
