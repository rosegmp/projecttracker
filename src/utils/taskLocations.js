export function taskLocationOptions(project, tasks) {
  if (!project?.id) return [];
  const options = new Map();
  function include(value) {
    const name = String(value || '').trim().replace(/\s+/g, ' ');
    const key = name.toLocaleLowerCase();
    if (name && !options.has(key)) options.set(key, name);
  }
  if (Array.isArray(project.locations)) project.locations.forEach(include);
  for (const task of tasks) {
    if (task.projectId === project.id) include(task.location);
  }
  return [...options.values()];
}
