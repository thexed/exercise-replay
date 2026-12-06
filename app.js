
'use strict';
const el=id=>document.getElementById(id);
const esc=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const show=html=>{el('result').innerHTML=html;};
const fail=error=>show('<p role="alert" class="error">'+esc(error.message)+'</p>');
function cards(items) {
  return '<div class="cards">'+items.map(([k,v])=>'<div><span>'+esc(k)+'</span><strong>'+esc(v)+'</strong></div>').join('')+'</div>';
}
function table(headers,rows,empty) {
  if(!rows.length) return '<p>'+esc(empty)+'</p>';
  return '<div class="scroll"><table><thead><tr>'+headers.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')+
    '</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}


const events = [
  { minute: 0, event: 'Test account sign-in', expected: 'Informational sign-in', sla: 3, delay: 1 },
  { minute: 4, event: 'Simulated credential alert', expected: 'Credential alert', sla: 5, delay: 3 },
  { minute: 9, event: 'Synthetic endpoint event', expected: 'Endpoint alert', sla: 5, delay: 9 },
  { minute: 16, event: 'Simulated access event', expected: 'Access alert', sla: 5, delay: null },
  { minute: 24, event: 'Analyst note added', expected: '', sla: 0, delay: null },
  { minute: 30, event: 'Exercise sign-off', expected: 'Completion notice', sla: 5, delay: 2 }
];
let count = 0, timer = null;
function outcome(event) {
  if (!event.expected) return 'Not expected';
  if (event.delay === null) return 'Missed';
  return event.delay <= event.sla ? 'On time' : 'Late';
}
function render() {
  const visible = events.slice(0, count);
  const summary = ['On time','Late','Missed'].map(label => [label, visible.filter(e => outcome(e) === label).length]);
  show(cards(summary) + table(['Minute','Exercise event','Expected alert','Time target','Observed delay','Outcome'],
    visible.map(e => [e.minute,e.event,e.expected || '—',e.expected ? e.sla + ' min' : '—',e.delay === null ? '—' : e.delay + ' min',outcome(e)]),
    'Play or advance to reveal the first event.'));
  el('next').disabled = count === events.length;
  el('play').disabled = count === events.length;
}
function advance() { count = Math.min(count + 1, events.length); if (count === events.length) stop(); render(); }
function stop() { clearInterval(timer); timer = null; el('play').textContent = 'Play'; }
el('play').onclick = () => { if (timer !== null) { stop(); return; } el('play').textContent = 'Pause'; timer = setInterval(advance, 650); };
el('next').onclick = advance;
el('reset').onclick = () => { stop(); count = 0; render(); };
render();
