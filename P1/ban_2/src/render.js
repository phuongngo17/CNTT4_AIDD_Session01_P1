const { overdue } = require('./filters');
function renderTitle(tasks, now) {
  const n = overdue(tasks, now).length;
  const d = tasks.filter(t => t.done).length;
  return `Việc của nhóm · ${n} quá hạn · ${d} đã xong`;
}
module.exports = { renderTitle };
