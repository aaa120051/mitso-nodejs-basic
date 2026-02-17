const parseArgs = () => {
  const args = process.argv.slice(2); // пропускаем node и имя файла

  const result = [];

  for (let i = 0; i < args.length; i += 2) {
    const prop = args[i].replace(/^--/, ""); // убираем префикс --
    const value = args[i + 1];
    result.push(`${prop} is ${value}`);
  }

  console.log(result.join(", "));

  //Что бы протестировать в терминале node args.js --name Alex --age 25 --city Minsk
};

parseArgs();
