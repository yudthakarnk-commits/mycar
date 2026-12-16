(() => {
  const byId = id => document.getElementById(id);
  const shell = byId('mycar-app-shell');
  const launcher = byId('quick-entry-open');
  const sheet = byId('quick-entry-sheet');
  const form = byId('entry-form');
  const modal = byId('app-modal');
  const review = byId('quick-entry-review');
  const suggestions = byId('quick-entry-suggestions');
  const expand = byId('quick-entry-expand');
  const tripStatus = document.createElement('p');
  tripStatus.setAttribute('role','alert');
  tripStatus.className = 'text-xs font-semibold text-rose-700';
  tripStatus.style.gridColumn = '1 / -1';
  tripStatus.hidden = true;
  modal.querySelector('.mc-modal-footer').prepend(tripStatus);

  function showTripStatus(message = '') {
    tripStatus.textContent = message;
    tripStatus.hidden = !message;
  }
  const toll = 'Toll Pass / RFID / SmartTAG';
  const parking = 'Parking Fee';
  const otherExpense = 'Other Vehicle Expense';
  const actions = {
    fuel: {label:'Fuel', form:'fuel', collection:'fuel', amount:'fuel-cost', primary:'fuel-liters'},
    toll: {label:'Toll', form:'tax', collection:'tax', amount:'tax-cost', category:toll, primary:'tax-cost'},
    parking: {label:'Parking', form:'tax', collection:'tax', amount:'tax-cost', category:parking, primary:'tax-cost'},
    service: {label:'Service', form:'maintenance', collection:'maintenance', amount:'maint-cost', primary:'maint-cost'},
    expenses: {label:'Expenses', form:'tax', collection:'tax', amount:'tax-cost', category:otherExpense, primary:'tax-cost'},
    trip: {label:'Trip', form:'trip', collection:'trips', primary:'trip-purpose'},
    other: {label:'Expenses', form:'other', collection:'other', amount:'other-cost', primary:'other-desc'}
  };
  const formIcons = {
    fuel: 'M4 21V4h10v17M3 21h12M6 7h6v5H6zM14 14h2v3a2 2 0 0 0 4 0V9l-3-3',
    toll: 'M4 20V7h16v13M2 7h20M4 12h16M8 12v5m8-5v5',
    parking: 'M4 3h16v18H4zM9 17V7h4a3 3 0 0 1 0 6H9',
    service: 'M14 7l3 3 4-4a6 6 0 0 1-8 8l-6 6a2 2 0 0 1-3-3l6-6a6 6 0 0 1 8-8z',
    expenses: 'M5 3h14v18l-3-2-4 2-4-2-3 2zM8 8h8m-8 4h8m-8 4h4',
    trip: 'M6 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6 7v3a2 2 0 0 0 2 2h8a2 2 0 0 1 2 2v3'
  };
  let draft;
  let sheetContext;
  let sequence = 0;
  const enteredThisSession = new WeakMap();

  function context() {
    return STORAGE_KEY && AuthManager.currentUser && !shell.hidden
      ? {account:STORAGE_KEY, vehicle:getActiveVehicle().id} : null;
  }

  function matches(source) {
    const current = context();
    return current && current.account === source.account && current.vehicle === source.vehicle;
  }

  function actionFor(collection, record) {
    if (collection === 'tax') {
      if (isTollExpense(record.type)) return 'toll';
      if (isParkingExpense(record.type)) return 'parking';
      return 'expenses';
    }
    return {fuel:'fuel', maintenance:'service', trips:'trip', other:'other'}[collection];
  }

  function history(source) {
    return ['fuel','tax','maintenance','trips','other'].flatMap(collection =>
      dbData[collection].filter(record => record.vehicleId === source.vehicle).reverse()
        .map(record => ({record, key:actionFor(collection,record)})))
      .sort((a,b) => (enteredThisSession.get(b.record) || 0) - (enteredThisSession.get(a.record) || 0)
        || String(b.record.date || '').localeCompare(String(a.record.date || ''))
        || String(b.record.time || '').localeCompare(String(a.record.time || '')));
  }

  function makeButton(text, click) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = text;
    button.addEventListener('click', click);
    return button;
  }

  function clearDraft() {
    if (!draft) return;
    for (const input of draft.required) input.required = false;
    draft = null;
    showTripStatus();
    delete modal.dataset.quickEntry;
    byId('quick-entry-form-vehicle').textContent = '';
    expand.hidden = true;
    review.hidden = true;
    suggestions.replaceChildren();
  }

  function recentText(item) {
    const {record,key} = item;
    const detail = record.station || record.purpose || record.description || record.notes || record.type;
    return [actions[key].label, detail, actions[key].amount && money(record.cost), record.date]
      .filter(Boolean).join(' · ');
  }

  function showSheet() {
    const source = context();
    if (!source || sheet.open) return;
    sheetContext = source;
    const entries = history(source);
    byId('quick-entry-vehicle').textContent = getActiveVehicle().name;
    const recent = byId('quick-entry-recent');
    recent.replaceChildren();
    if (entries.length) {
      recent.append(makeButton('Repeat Last Entry', () => openEntry(entries[0].key, source, entries[0].record)));
      for (const item of entries.slice(0,5)) {
        recent.append(makeButton(recentText(item), () => openEntry(item.key, source, item.record)));
      }
    } else {
      recent.textContent = 'No entries for this vehicle yet.';
    }
    sheet.showModal();
  }

  function setField(id, value) {
    if (value === undefined || value === null || value === '') return;
    const input = byId(id);
    if (input.tagName === 'SELECT' && !Array.from(input.options).some(option => option.value === value)) return;
    input.value = value;
    input.dispatchEvent(new Event('input', {bubbles:true}));
    input.dispatchEvent(new Event('change', {bubbles:true}));
  }

  function addSuggestion(id, label, value, format = String) {
    if (!Number.isFinite(Number(value)) || Number(value) <= 0) return;
    suggestions.append(makeButton(label + ' ' + format(value), () => {
      if (!draft || !matches(draft)) return;
      setField(id,value);
      if (id === 'trip-start-odo') {
        byId(id).dataset.autoStart = '';
        byId('trip-start-hint').textContent = 'Suggested start confirmed. Edit if needed.';
        showTripStatus();
      }
    }));
  }

  function offerTripStart(value) {
    suggestions.replaceChildren();
    addSuggestion('trip-start-odo','Use suggested start',value,n => n + ' km');
  }

  function openEntry(key, source, repeat, scan = false) {
    if (!matches(source)) {
      if (sheet.open) sheet.close();
      return;
    }
    const action = actions[key];
    const previous = history(source).filter(item => item.key === key).map(item => item.record);
    const last = repeat || previous[0] || {};
    if (sheet.open) sheet.close();
    clearDraft();
    openModal(action.form);

    const vehicle = getActiveVehicle();
    draft = {...source, required:[], formType:action.form, title:action.label};
    modal.dataset.quickEntry = scan ? 'full' : 'compact';
    review.hidden = false;
    expand.hidden = scan;
    byId('quick-entry-review-label').textContent = repeat
      ? 'Review this new entry for ' + vehicle.name + '. Save to confirm.'
      : '';

    if (action.form === 'fuel') {
      setField('fuel-type-name',last.fuelType || vehicle.defaultFuel);
      setField('fuel-station',last.station);
      byId('fuel-odometer').value = '';
      addSuggestion('fuel-odometer','Use last odometer',vehicle.currentOdometer || last.odometer, n => n + ' km');
      if (repeat) addSuggestion('fuel-liters','Use previous litres',repeat.liters);
      estimateFuelForm();
    } else if (action.form === 'maintenance') {
      setField('maint-type',last.type || 'General Repair / Other');
      setField('maint-garage',last.garage);
      addSuggestion('maint-odometer','Use last odometer',vehicle.currentOdometer || last.odometer,n => n + ' km');
    } else if (action.form === 'tax') {
      const category = key === 'expenses' ? last.type || action.category : action.category;
      setField('tax-type',category);
      if (repeat) setField('tax-notes',repeat.notes);
    } else if (action.form === 'trip') {
      const start = byId('trip-start-odo');
      const priorStart = start.value || vehicle.currentOdometer;
      start.value = '';
      start.dataset.autoStart = '';
      setField('trip-purpose',last.purpose);
      byId('trip-start-hint').textContent = 'Enter the starting odometer or use the suggestion.';
      offerTripStart(priorStart);
    } else if (repeat) {
      setField('other-desc',repeat.description);
    }

    if (action.amount) {
      const counts = new Map();
      for (const record of previous) {
        const amount = Number(record.cost);
        if (amount > 0 && Number.isFinite(amount)) counts.set(amount,(counts.get(amount) || 0) + 1);
      }
      const amounts = [...counts].sort((a,b) => b[1] - a[1]).map(([amount]) => amount);
      const choices = [...new Set([Number(last.cost), ...amounts])].filter(value => value > 0).slice(0,3);
      for (const value of choices) addSuggestion(action.amount,'Use previous amount',value,money);
    }

    const required = {
      fuel:['fuel-odometer','fuel-liters','fuel-cost'],
      maintenance:['maint-odometer','maint-cost'],
      tax:['tax-cost'], trip:['trip-start-odo','trip-end-odo'], other:['other-desc','other-cost']
    };
    for (const id of required[action.form]) {
      const field = byId(id);
      if (!field.required) {
        field.required = true;
        draft.required.push(field);
      }
    }
    byId('modal-title').textContent = 'Quick ' + action.label;
    byId('quick-entry-form-vehicle').textContent = vehicle.name;
    byId('quick-entry-form-icon').firstElementChild.setAttribute('d',formIcons[key] || formIcons.expenses);
    if (scan) byId('receipt-file-input').click();
    else byId(action.primary).focus({preventScroll:true});
  }

  byId('tax-type').addEventListener('change', () => {
    if (draft?.formType === 'tax') byId('modal-title').textContent = 'Quick ' + draft.title;
  });

  launcher.addEventListener('click',showSheet);
  sheet.addEventListener('click',event => {
    if (event.target === sheet || event.target.closest('[data-quick-close]')) sheet.close();
    const button = event.target.closest('[data-quick-action]');
    if (!button) return;
    if (sheetContext) openEntry(button.dataset.quickAction,sheetContext,null,button.hasAttribute('data-quick-scan'));
  });
  sheet.addEventListener('close',() => {
    if (sheet.open) return;
    sheetContext = null;
    byId('quick-entry-recent').replaceChildren();
  });
  const closeStaleSheet = () => {
    if (sheet.open && sheetContext && !matches(sheetContext)) sheet.close();
  };
  byId('header-vehicle-select').addEventListener('change', closeStaleSheet);
  new MutationObserver(closeStaleSheet).observe(byId('account-email'),{childList:true,subtree:true});
  expand.addEventListener('click',() => {
    modal.dataset.quickEntry = 'full';
    expand.hidden = true;
    byId('field-date').focus({preventScroll:true});
  });

  byId('field-date').addEventListener('change', () => {
    queueMicrotask(() => {
      if (draft?.formType !== 'trip' || !matches(draft)) return;
      const start = byId('trip-start-odo');
      if (start.dataset.autoStart === 'yes') offerTripStart(start.value);
    });
  });
  form.addEventListener('input', () => {
    if (draft?.formType === 'trip') showTripStatus();
  });
  form.addEventListener('invalid',event => {
    if (draft?.formType !== 'trip' || !tripStatus.hidden) return;
    const label = {'field-date':'Date','trip-start-odo':'Start odometer','trip-end-odo':'End odometer'}[event.target.id];
    if (label) showTripStatus(label + ': ' + event.target.validationMessage);
  },true);

  form.addEventListener('submit',event => {
    // The established submit handler saves synchronously and closes the modal.
    // A queued second submission after that close must never create another record.
    if (modal.classList.contains('hidden') || (draft &&
        (!matches(draft) || byId('form-type').value !== draft.formType ||
        (draft.formType === 'trip' && byId('trip-start-odo').dataset.autoStart === 'yes')))) {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (!modal.classList.contains('hidden')) {
        const status = byId('quick-entry-review-label');
        const message = matches(draft)
          ? 'Confirm the starting odometer by entering it or choosing the suggestion.'
          : 'The active account or vehicle changed. Close this form and start again.';
        if (draft.formType === 'trip') showTripStatus(message);
        else status.textContent = message;
      }
      return;
    }
    if (!draft) return;
    if (draft.formType === 'trip') {
      const start = Number(byId('trip-start-odo').value) || 0;
      const end = Number(byId('trip-end-odo').value) || 0;
      if (!(end >= start && end > 0)) {
        event.preventDefault();
        event.stopImmediatePropagation();
        showTripStatus('Enter a positive end odometer that is at least the starting odometer.');
        byId('trip-end-odo').focus({preventScroll:true});
        return;
      }
      showTripStatus();
    }
    const collection = {fuel:'fuel', maintenance:'maintenance', tax:'tax', trip:'trips', other:'other'}[draft.formType];
    const records = dbData[collection];
    const before = records.length;
    queueMicrotask(() => {
      if (records.length === before + 1) enteredThisSession.set(records[before],++sequence);
    });
  },true);
  new MutationObserver(() => {
    if (modal.classList.contains('hidden')) clearDraft();
  }).observe(modal,{attributes:true,attributeFilter:['class']});
  new MutationObserver(() => {
    if (shell.hidden && sheet.open) sheet.close();
  }).observe(shell,{attributes:true,attributeFilter:['hidden']});
})();
