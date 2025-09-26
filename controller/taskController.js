let tasks = [
  { id: 1, title: "Купить хлеб", done: false },
  { id: 2, title: "Выучить Express", done: true }
];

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

  