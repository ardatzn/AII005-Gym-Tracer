(function () {
  const $ = id => document.getElementById(id);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const empty = text => '<p class="gt-empty">' + esc(text) + ' <a href="active-workout.html">Start a workout</a>.</p>';
  const history = Training.history();
  const goal = Training.goal();
  const monday = Training.monday(new Date());
  const current = Training.week(history,monday);
  const days = Training.days(current);
  const range = start => Training.dateLabel(start) + " – " + Training.dateLabel(Training.addDays(start,6));
  const table = (head, rows) => '<div class="gt-table-wrap"><table class="gt-table"><thead><tr>' + head.map(s=>'<th scope="col">'+esc(s)+'</th>').join("") + '</tr></thead><tbody>' + rows.map(row=>'<tr>'+row.map(s=>'<td>'+esc(s)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';
  if ($("dashboard-title")) {
    try {
      const profile = JSON.parse(localStorage.getItem("gymTracerProfile") || "{}");
      if (profile.username) $("dashboard-title").textContent = "Welcome, " + profile.username;
    } catch {}
    $("week-label").textContent = range(monday);
    $("goal").textContent = goal;
    $("completed").textContent = days.size;
    $("remaining").textContent = Math.max(0,goal-days.size);
    const percent = Math.min(100,Math.round(days.size/goal*100));
    $("weekly-bar").style.width = percent+"%";
    $("weekly-percent").textContent = percent+"% of weekly goal completed";
    $("recent-workouts").innerHTML = history.length ? table(["Workout","Date","Sets"],history.slice(0,3).map(item=>[item.programName || "Workout",Training.dateLabel(item.date || item.completedAt),item.totalSets || 0])) : empty("No workouts recorded yet.");
  }
  if ($("muscle-summary")) {
    $("muscle-week").textContent = range(monday);
    const sets = Training.sets(current);
    const totals = {};
    sets.forEach(set => totals[set.muscle] = (totals[set.muscle] || 0)+1);
    const entries = Object.entries(totals).sort((a,b)=>b[1]-a[1]);
    $("muscle-summary").innerHTML = entries.length ? entries.map(([muscle,count])=>'<article class="gt-stat"><h3>'+esc(muscle)+'</h3><strong>'+count+'</strong><p class="note">Completed sets</p><div class="gt-track"><div style="width:'+Math.round(count/sets.length*100)+'%"></div></div></article>').join("") : empty("No completed sets this week.");
    const grouped = {};
    sets.forEach(set => {
      const key = JSON.stringify([set.muscle,set.name,Training.dayKey(set.date)]);
      if (!grouped[key]) grouped[key] = [set.muscle,set.name,Training.dateLabel(set.date),0];
      grouped[key][3]++;
    });
    $("muscle-log").innerHTML = sets.length ? table(["Muscle","Exercise","Date","Sets"],Object.values(grouped)) : empty("Your set log will appear here.");
  }
  if ($("exercise-select")) {
    const allSets = Training.sets(history);
    const exercises = new Map();
    allSets.forEach(set=>exercises.set(String(set.id),set.name));
    const select = $("exercise-select");
    exercises.forEach((name,id)=>select.add(new Option(name,id)));
    function render() {
      const sets = allSets.filter(set=>String(set.id)===select.value);
      if (!sets.length) {
        $("exercise-chart").innerHTML = empty("No exercise results yet.");
        $("exercise-log").innerHTML = "";
        return;
      }
      const best = {};
      sets.forEach(set=>{
        const key = Training.dayKey(set.date);
        if (!best[key] || best[key].weight < set.weight) best[key] = set;
      });
      const entries = Object.values(best).sort((a,b)=>new Date(a.date)-new Date(b.date)).slice(-10);
      const maximum = Math.max(1,...entries.map(set=>set.weight));
      $("exercise-chart").innerHTML = entries.map(set=>'<div class="gt-chart-row"><span>'+esc(Training.dateLabel(set.date))+'</span><div class="gt-track"><div style="width:'+Math.round(set.weight/maximum*100)+'%"></div></div><strong>'+set.weight+' kg</strong></div>').join("");
      $("exercise-log").innerHTML = table(["Date","Weight","Reps"],sets.slice(0,50).map(set=>[Training.dateLabel(set.date),set.weight+" kg",set.reps]));
    }
    select.addEventListener("change",render);
    render();
  }
  if ($("streak-value")) {
    let count = 0;
    let start = days.size >= goal ? monday : Training.addDays(monday,-7);
    const oldest = history.length ? Training.monday(new Date(history[history.length-1].date || history[history.length-1].completedAt)) : monday;
    while (start >= oldest && Training.days(Training.week(history,start)).size >= goal) {
      count++;
      start = Training.addDays(start,-7);
    }
    $("streak-value").textContent = count+" week"+(count===1?"":"s");
    $("streak-goal").textContent = days.size+" / "+goal+" days";
    $("streak-week").textContent = range(monday);
    $("week-days").innerHTML = Array.from({length:7},(_,i)=>{
      const day = Training.addDays(monday,i);
      const trained = days.has(Training.dayKey(day));
      return '<div class="gt-day'+(trained?' trained':'')+'" aria-label="'+esc(Training.dateLabel(day)+(trained?" trained":" no workout"))+'">'+day.toLocaleDateString("en-GB",{weekday:"short"})+'<br><strong>'+day.getDate()+'</strong></div>';
    }).join("");
    const rows = Array.from({length:5},(_,i)=>{
      const week = Training.addDays(monday,-7*i);
      const total = Training.days(Training.week(history,week)).size;
      return [range(week),total+" / "+goal,total>=goal?"Complete":i===0?"In progress":"Not reached"];
    });
    $("streak-history").innerHTML = table(["Week","Days","Status"],rows);
  }
})();
