const Training = {
  history() {
    try {
      const data = JSON.parse(localStorage.getItem("gymTracerWorkoutHistory") || "[]");
      return Array.isArray(data) ? data.filter(item => item && Number.isFinite(new Date(item.date || item.completedAt).getTime())).sort((a,b) => new Date(b.date || b.completedAt) - new Date(a.date || a.completedAt)) : [];
    } catch { return []; }
  },
  goal() {
    const value = Number(localStorage.getItem("weeklyGoal"));
    return Number.isInteger(value) && value >= 1 && value <= 7 ? value : 3;
  },
  monday(date) {
    const day = new Date(date);
    day.setHours(0,0,0,0);
    day.setDate(day.getDate() - (day.getDay()+6)%7);
    return day;
  },
  addDays(date, count) {
    const day = new Date(date);
    day.setDate(day.getDate()+count);
    return day;
  },
  dayKey(date) {
    const d = new Date(date);
    return [d.getFullYear(), d.getMonth()+1, d.getDate()].join("-");
  },
  dateLabel(date) { return new Date(date).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}); },
  week(history, start) {
    const end = this.addDays(start,7);
    return history.filter(item => { const date = new Date(item.date || item.completedAt); return date >= start && date < end; });
  },
  days(history) {
    return new Set(history.map(item => this.dayKey(item.date || item.completedAt)));
  },
  sets(history) {
    const rows = [];
    history.forEach(workout => (Array.isArray(workout.exercises) ? workout.exercises : []).forEach(exercise => {
      if (!exercise) return;
      (Array.isArray(exercise.sets) ? exercise.sets : []).forEach(set => {
        if (set && set.done === true) rows.push({id:exercise.id || exercise.name,name:exercise.name || "Exercise",muscle:exercise.muscle || "Other",date:workout.date || workout.completedAt,weight:Number(set.weight)||0,reps:Number(set.reps)||0});
      });
    }));
    return rows;
  }
};
