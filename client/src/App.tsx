import { useQuery } from "@tanstack/react-query";
import { fetchCards } from "./api/cards";
import { BoardHeader } from "./components/BoardHeader/BoardHeader";
import { BoardColumn } from "./components/BoardColumn/BoardColumn";
import { NewCardForm } from "./components/NewCardForm/NewCardForm";
import styles from "./App.module.css";

function App() {
  const { data: cards, isPending, isError } = useQuery({
    queryKey: ["cards"],
    queryFn: fetchCards,
  });

  return (
    <div className={styles.app}>
      <BoardHeader />
      <main className={styles.board}>
        <NewCardForm />
        <div className={styles.columns}>
          {isPending && <p role="status">Загрузка…</p>}
          {isError && <p role="alert">Не удалось загрузить карточки</p>}
          {cards && <BoardColumn cards={cards} />}
        </div>
      </main>
    </div>
  );
}

export default App;
