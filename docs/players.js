// The example only changes in-memory data. Reload to restore the initial list.
(() => {
  const byId = id => document.getElementById(id);
  const players = [
    [1, 'Hristo Stoichkov', 'Plovdiv, Bulgaria', '1966-02-08'],
    [2, 'Ronaldo Luís Nazário de Lima', 'Rio de Janeiro, Brazil', '1976-09-18'],
    [3, 'David Platt', 'Chadderton, Lancashire, England', '1966-06-10'],
    [4, 'Manuel Neuer', 'Gelsenkirchen, West Germany', '1986-03-27'],
    [5, 'James Rodrigues', 'Cúcuta, Colombia', '1991-07-12'],
    [6, 'Lionel Messi', 'Rosario, Argentina', '1987-06-24']
  ];
  let nextId = 7;
  let page = 1;
  let query = '';
  const editor = byId('player-editor');
  const form = byId('player-form');
  const fields = [...byId('player-fields').querySelectorAll('input')];

  function openEditor(record, remove = false) {
    byId('editor-title').textContent = remove ? 'Удалить игрока?' : record ? 'Изменить игрока' : 'Добавить игрока';
    byId('save-player').textContent = remove ? 'Удалить' : 'Сохранить';
    byId('confirmation').hidden = !remove;
    byId('confirmation').textContent = remove ? record[1] : '';
    byId('player-fields').hidden = remove;
    fields.forEach((input,i) => {
      input.disabled = remove;
      input.value = record ? record[i+1] : '';
    });
    form.onsubmit = event => {
      event.preventDefault();
      if (remove) players.splice(players.indexOf(record),1);
      else {
        const data = fields.map(input => input.value.trim());
        if (record) record.splice(1,3,...data);
        else {
          players.push([nextId++,...data]);
          byId('query').value = query = '';
          page = Math.ceil(players.length / Number(byId('limit').value));
        }
      }
      editor.close();
      render();
    };
    editor.showModal();
    (remove ? byId('cancel-edit') : fields[0]).focus();
  }

  function render() {
    const rows = players.filter(player => player.join(' ').toLowerCase().includes(query));
    const limit = Number(byId('limit').value);
    const total = Math.max(1,Math.ceil(rows.length/limit));
    page = Math.min(total,Math.max(1,Math.trunc(page) || 1));
    const start = (page-1)*limit;
    const end = Math.min(rows.length,start+limit);
    const body = byId('player-rows');
    body.replaceChildren();
    for (const record of rows.slice(start,end)) {
      const row = body.insertRow();
      for (const text of record) row.insertCell().textContent = text;
      const detail = document.createElement('span');
      detail.className = 'player-detail';
      detail.textContent = record[2] + ' · ' + record[3].replaceAll('-', '‑');
      row.cells[1].append(detail);
      const actions = byId('row-actions').content.cloneNode(true);
      actions.querySelectorAll('button').forEach((btn,i) => {
        btn.setAttribute('aria-label',btn.title+' — '+record[1]);
        btn.onclick = () => openEditor(record,i === 1);
      });
      row.append(actions);
    }
    if (!rows.length) {
      const cell = body.insertRow().insertCell();
      cell.colSpan = 6;
      cell.textContent = 'Нет записей';
    }
    byId('first').disabled = byId('prev').disabled = page === 1;
    byId('last').disabled = byId('next').disabled = page === total;
    byId('number').max = total;
    byId('number').value = page;
    byId('pages').textContent = 'из ' + total;
    byId('records').textContent = rows.length ? 'Записи ' + (start+1) + '–' + end + ' из ' + rows.length : 'Записей нет';
  }

  byId('search-form').onsubmit = event => {
    event.preventDefault();
    query = byId('query').value.trim().toLowerCase();
    page = 1;
    render();
  };
  byId('query').oninput = event => {
    if (!event.target.value) byId('search-form').requestSubmit();
  };
  byId('refresh').onclick = () => {
    byId('query').value = '';
    byId('search-form').requestSubmit();
  };
  byId('first').onclick = () => { page = 1; render(); };
  byId('prev').onclick = () => { page--; render(); };
  byId('next').onclick = () => { page++; render(); };
  byId('last').onclick = () => { page = players.length; render(); };
  byId('number').onchange = event => { page = Number(event.target.value); render(); };
  byId('limit').onchange = () => { page = 1; render(); };
  byId('add-player').onclick = () => openEditor();
  byId('cancel-edit').onclick = () => editor.close();
  render();
})();
