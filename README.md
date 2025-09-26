### Лабораторная работа №1.
***
**Тема**: ведение в Express.js. Создание простого приложения "ToDo List"
**Выполнил**: Алексеев Сергей
**Группа**: IA2303
***
#### Цель работы
***
1. Понять базовую связку Express + MVC: контроллеры, роуты, представления.
2. Научиться обрабатывать формы (GET/POST), передавать данные в шаблоны и делать redirect после успешной отправки.
3. Реализовать минимальное приложение без БД с хранением данных в памяти процесса.
***

#### Шаги выполнения
#### Инициализация проекта
1. Создаем новую диреткорию
```
mkdir todo-app
cd todo-app
```
2. Инициализируем новый проект  Node.js:
```
npm init -y
```
3. Устанавливаем необходимые зависимости
```
npm install express
```
4. Создаем структуру проекта
![alt text](image.png)

5. Настраиваем окружение для разработки.
    1) Указываем следующие параметры в .env файле:
        **APP_NAME**=TodoApp - имя приложения.
        **PORT**=3000 - порт, на котором будет работать сервер.
        **NODE_ENV**=development - режим разработки.

##### Настройка Express

1. **Создаю файл `app.js` в корне проекта.**  
2. **Настраиваю Express, подключаю middleware для обработки форм и статических файлов.** 
```js
// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
```
3. **Настраиваю маршруты для обработки запросов:**
   - **GET /** — отображает список задач.  
   - **GET /new** — отображает форму создания задачи.  
   - **POST /new** — обрабатывает форму создания задачи.  
   - **POST /:id/toggle** — переключает статус задачи.  
   - **POST /:id/delete** — удаляет задачу.  
   - **GET /about** — отображает статическую страницу "О нас".  
   ```js
    const express = require('express');
    const TaskController = require('../controller/taskController');
    const AboutController = require('../controller/aboutController');
    const router = express.Router();

    router.get('/', TaskController.list);
    router.get('/new', TaskController.showForm);
    router.post('/new', TaskController.create);
    router.post('/:id/toggle', TaskController.toggle);
    router.post('/:id/delete', TaskController.delete);
    router.get('/about', AboutController.about);
    module.exports = router;
   ```
4. **Обрабатываю 404 ошибки.**  
```js
app.use((req, res) => {
  res.status(404).render('404');
});

```
5. **Запускаю сервер и убеждаюсь, что он работает.**
![alt text](image-1.png)


#### Реализация логики приложения
1. **Создаю контроллеры для обработки логики приложения:**
   - **todoController.js** — обрабатывает запросы на создание, обновление, 
   удаление и отображение задач.
        ```js
             class TaskController {
                        
              static list(req, res) {
                res.render('index', { tasks });
              }

              static showForm(req, res) {
                res.render('new');
              }

              static create(req, res) {
                const { title } = req.body;
                const newTask = {
                  id: tasks.length ? tasks[tasks.length - 1].id + 1 : 1,
                  title,
                  done: false
                };
                tasks.push(newTask);
                res.redirect('/');
              }

              static toggle(req, res) {
                const id = parseInt(req.params.id);
                const task = tasks.find(t => t.id === id);
                if (task) task.done = !task.done;
                res.redirect('/');
              }

              static delete(req, res) {
                const id = parseInt(req.params.id);
                tasks = tasks.filter(t => t.id !== id);
                res.redirect('/');
              }

              static about(req, res) {
                res.render('about');
              }
            }

        module.exports = TaskController;
        ```  
   - **aboutController.js** — обрабатывает статическую страницу "О нас".  
   - **errorController.js** — обрабатывает 404 ошибки.  

2. **Создаю модели для хранения задач в памяти:**
   - **inMemoryTaskRepository.js** — хранит задачи в массиве объектов.  

3. **Создаю соответствующие HTTP-маршруты:**
   - **GET /** — отображает список задач.  
   - **POST /new** — обрабатывает форму создания задачи.  
   - **POST /:id/toggle** — переключает статус задачи (выполнена/не выполнена).  
   - **POST /:id/delete** — удаляет задачу.  
   - **GET /about** — отображает статическую страницу "О нас".  
   - **404** — отображает страницу "Не найдено".  

4. **Создаю представления для отображения страниц (использую Pug или EJS):**
   - **index.pug** — отображает список задач.  
   ```html
    extends layout

    block content
      h1 Список задач
      ul
        each task in tasks
          li
            if task.done
              | ✅ #{task.title}
            else
              | ⬜ #{task.title}
            form(action=`/${task.id}/toggle` method="POST"  style="display:inline")
              button(type="submit") Toggle
            form(action=`/${task.id}/delete` method="POST"  style="display:inline")
              button(type="submit") Delete

      a(href="/new") Создать задачу
   ```
   - **new.pug** — отображает форму создания задачи.  
   - **about.pug** — отображает статическую страницу "О нас".  
   - **404.pug** — отображает страницу ошибки 404.  
   - **layout.pug** — макет для всех страниц.  

5. **Запускаю сервер и тестирую все функции приложения.**
    ![alt text](image-2.png)


#### Контрольные вопросы
### ❓ Чем отличаются HTML-маршруты от REST API?
- **HTML-маршруты** → возвращают готовую страницу (HTML).  
- **REST API** → возвращает данные (JSON и др.), UI рендерится на клиенте.  

---

### ❓ Что такое `res.render` и `res.json`?
- **`res.render(view, data)`** → рендерит HTML-страницу из шаблона.  
- **`res.json(data)`** → возвращает JSON-ответ.  

📌 Использовать:  
- `render` — для страниц.  
- `json` — для API.  

---

### ❓ Что такое middleware и для чего `express.urlencoded`?
- **Middleware** → промежуточная функция для обработки запроса (логирование, парсинг, ошибки и т.д.).  
- **`express.urlencoded`** → парсит данные форм и делает их доступными в `req.body`.  
