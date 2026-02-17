const parseEnv = () => {
  const prefix = "MITSO_";

  //Задаём переменные окружения в терминале $env:MITSO_TEST="123"

  // Получаем все переменные окружения, фильтруем по префиксу
  const entries = Object.entries(process.env)
    .filter(([key]) => key.startsWith(prefix))
    .map(([key, value]) => `${key}=${value}`);

  // Выводим в формате: MITSO_name1=value1; MITSO_name2=value2
  console.log(entries.join("; "));
};

parseEnv();
