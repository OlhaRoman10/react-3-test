// src/components/App.tsx

import SearchForm from "./SearchForm";
import { useState } from "react";
import ArticleList from "./ArticleList";
import type { Article } from "../types/article";
import { Watch } from "react-loader-spinner";
// 1. Імпортуємо HTTP-функцію
import { fetchArticles } from "../services/articleService";
import Form from "./Form";
import FormSelect from "./formSelect";
import OrderForm from "./formSelect";



export default function App() {
  const [articles, setArticles] = useState<Article[]>([]);

  const [isLoading, setIsLoading] = useState(false);
    // 1. Оголошуємо стан
  const [isError, setIsError] = useState(false);


  const handleSearch = async (topic: string) => {
     // 2. Додаємо блок try...catch
    try {
      setIsLoading(true);
       // 3. Скидаємо стан помилки в false перед кожним запитом
      setIsError(false);
     // 2. Використовуємо HTTP-функцію
      const data = await fetchArticles(topic);
    setArticles(data);
  }catch {
      // 4. Встановлюємо стан isError в true
      setIsError(true);
    } finally {
      // 5. Встановлюємо стан isLoading в false
      // після будь якого результату запиту
      setIsLoading(false);
    }
  };;

  return (
    <>
      <SearchForm onSubmit={handleSearch} />
        {/* 4. Відображаєм повідомлення про завантаження даних в JSX */}
      {isLoading && (<Watch
visible={true}
height="80"
width="80"
radius="48"
color="#4fa94d"
ariaLabel="watch-loading"
wrapperStyle={{}}
wrapperClass=""
      />)}
      {/* 6. Використовуємо стан isError щоб показати помилку */}
      {isError && <p>Whoops, something went wrong! Please try again!</p>}
      {articles.length > 0 && <ArticleList items={articles} />}
      <Form />
      <FormSelect />
      <OrderForm />
    </>
   
    

  );
}