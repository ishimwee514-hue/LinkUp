(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const toast = $('#toast');
  let toastTimer;
  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  };

  const titles = {
    feed: ['YOUR COMMUNITY', 'Good morning, Eric', 'Here’s what’s happening in your world.'],
    moments: ['QUICK UPDATES', 'Moments', 'Little snapshots from the people in your circle.'],
    messages: ['STAY IN TOUCH', 'Your conversations', 'Catch up with your people.'],
    transport: ['GET THERE TOGETHER', 'Move & pay', 'Plan a journey and keep travel details in one place.'],
    saved: ['YOUR COLLECTION', 'Saved posts', 'Keep the ideas you want to revisit.'],
    profile: ['YOUR SPACE', 'Your profile', 'Your story, your connections.'],
    settings: ['MAKE IT YOURS', 'Settings', 'Manage your LinkUp experience.']
  };
  function navigate(view) {
    if (!titles[view]) return;
    $$('.view-panel').forEach(panel => panel.classList.add('hidden'));
    const panel = document.getElementById(view + '-view');
    if (panel) panel.classList.remove('hidden');
    $$('.nav-item[data-view]').forEach(item => item.classList.toggle('active', item.dataset.view === view));
    $('#page-eyebrow').textContent = titles[view][0];
    $('#page-title').textContent = titles[view][1];
    $('#page-subtitle').textContent = titles[view][2];
    if (view === 'feed') $('#page-title').innerHTML = 'Good morning, Eric <span>✦</span>';
    window.scrollTo({top: 0, behavior: 'smooth'});
  }
  $$('[data-view]').forEach(button => button.addEventListener('click', () => navigate(button.dataset.view)));

  const dialog = $('#post-dialog');
  const postText = $('#post-text');
  function openPostDialog(title = 'Create a post', preset = '') {
    $('#post-dialog-title').textContent = title;
    postText.value = preset;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else showToast('Post composer is not supported in this browser.');
    setTimeout(() => postText.focus(), 30);
  }
  ['#create-post-top', '#composer-prompt', '#composer-share'].forEach(selector => $(selector).addEventListener('click', () => openPostDialog()));
  $('#composer-photo').addEventListener('click', () => showToast('Photo uploads will be available after media storage is connected.'));
  $('#add-story').addEventListener('click', () => showToast('Moment creation is a preview. Media upload is not connected yet.'));
  $('#moment-create').addEventListener('click', () => showToast('Moment creation will be enabled when media uploads are connected.'));

  $('#post-form').addEventListener('submit', event => {
    event.preventDefault();
    const value = postText.value.trim();
    if (!value) return;
    const post = document.createElement('article');
    post.className = 'post card';
    post.dataset.search = value.toLowerCase();
    post.innerHTML = '<div class="post-header"><span class="avatar avatar-you">E</span><div class="post-author"><strong>Eric Ishimwe</strong><small>Just now · Rwanda · <span class="public-icon">◎</span></small></div><button class="more-button" aria-label="More post options">•••</button></div>';
    const copy = document.createElement('p');
    copy.className = 'post-copy';
    copy.textContent = value;
    post.append(copy);
    post.insertAdjacentHTML('beforeend', '<div class="post-stats"><span class="reaction-summary"><b>♥</b> <span class="like-count">0</span> reactions</span><span>0 comments</span></div><div class="post-actions"><button class="action-button like-button"><span>♡</span> Like</button><button class="action-button comment-button"><span>▢</span> Comment</button><button class="action-button share-button"><span>↗</span> Share</button></div><div class="comment-box hidden"><input placeholder="Write a thoughtful comment…" aria-label="Write a comment"><button class="text-button send-comment">Send</button></div>');
    $('#posts-list').prepend(post);
    dialog.close();
    postText.value = '';
    updatePostCount();
    navigate('feed');
    wirePost(post);
    showToast('Your post was added to this preview.');
  });

  function updatePostCount() { $('#profile-post-count').textContent = $$('#posts-list .post').length; }
  function wirePost(post) {
    $('.like-button', post)?.addEventListener('click', event => {
      const button = event.currentTarget;
      const liked = button.classList.toggle('liked');
      button.innerHTML = liked ? '<span>♥</span> Liked' : '<span>♡</span> Like';
      const count = $('.like-count', post);
      count.textContent = Math.max(0, Number(count.textContent) + (liked ? 1 : -1));
    });
    $('.comment-button', post)?.addEventListener('click', () => {
      const box = $('.comment-box', post);
      box.classList.toggle('hidden');
      if (!box.classList.contains('hidden')) $('input', box).focus();
    });
    $('.send-comment', post)?.addEventListener('click', () => {
      const input = $('.comment-box input', post);
      if (!input.value.trim()) return;
      showToast('Comment added to the local preview.');
      input.value = '';
      $('.comment-box', post).classList.add('hidden');
    });
    $('.share-button', post)?.addEventListener('click', async () => {
      try {
        if (navigator.share) await navigator.share({title: 'LinkUp post', text: $('.post-copy', post)?.textContent || 'A post on LinkUp'});
        else if (navigator.clipboard) { await navigator.clipboard.writeText($('.post-copy', post)?.textContent || 'A post on LinkUp'); showToast('Post text copied to clipboard.'); }
        else showToast('Sharing is available in the full app.');
      } catch (error) { if (error.name !== 'AbortError') showToast('Sharing is not available right now.'); }
    });
    $('.more-button', post)?.addEventListener('click', () => {
      const saved = post.dataset.saved === 'true';
      post.dataset.saved = String(!saved);
      showToast(saved ? 'Post removed from saved items.' : 'Post saved in this preview.');
      if (!saved) {
        const clone = post.cloneNode(true);
        clone.dataset.savedCopy = 'true';
        $('.saved-list-placeholder')?.remove();
        const empty = $('.empty-state', $('#saved-list'));
        if (empty) empty.remove();
        clone.querySelector('.more-button')?.remove();
        $('#saved-list').prepend(clone);
      } else {
        $$('[data-saved-copy="true"]', $('#saved-list')).forEach(item => {
          if (item.querySelector('.post-copy')?.textContent === post.querySelector('.post-copy')?.textContent) item.remove();
        });
      }
    });
  }
  $$('#posts-list .post').forEach(wirePost);
  updatePostCount();

  const search = $('#global-search');
  search.addEventListener('input', () => {
    const term = search.value.trim().toLowerCase();
    if (term) navigate('feed');
    let visible = 0;
    $$('#posts-list .post').forEach(post => {
      const match = !term || (post.dataset.search || post.textContent).toLowerCase().includes(term);
      post.classList.toggle('hidden', !match);
      if (match) visible++;
    });
    $('#empty-search').classList.toggle('hidden', visible !== 0);
  });
  document.addEventListener('keydown', event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); search.focus(); }
    if (event.key === 'Escape' && dialog.open) dialog.close();
  });

  $$('.follow-button').forEach(button => button.addEventListener('click', () => {
    const followed = button.classList.toggle('following');
    button.textContent = followed ? '✓' : '＋';
    showToast(followed ? 'Connection request added to this preview.' : 'Connection request removed.');
  }));
  $('#see-people').addEventListener('click', () => showToast('More people will appear when accounts and connections are connected.'));
  $('#feed-filter').addEventListener('click', () => showToast('Feed filters will be configurable in a future version.'));
  $$('.trend-item').forEach(button => button.addEventListener('click', () => { search.value = button.querySelector('strong').textContent; search.dispatchEvent(new Event('input')); }));
  $$('.more-button:not(.post .more-button)').forEach(button => { if (!button.closest('.post')) button.addEventListener('click', () => showToast('More options will be available in a future version.')); });

  const themeToggle = () => {
    document.body.classList.toggle('dark');
    const dark = document.body.classList.contains('dark');
    try { localStorage.setItem('linkup-theme', dark ? 'dark' : 'light'); } catch (_) {}
  };
  try { if (localStorage.getItem('linkup-theme') === 'dark') document.body.classList.add('dark'); } catch (_) {}
  $('#theme-toggle').addEventListener('click', themeToggle);
  $('#settings-theme').addEventListener('click', themeToggle);
  $('#edit-profile').addEventListener('click', () => showToast('Profile editing requires account storage, not yet connected.'));

  const contactMessages = {
    'Jean Mukamana': [['received','Hey Eric! How’s your week going?','9:38'],['sent','It’s going well, working on a new project.','9:40'],['received','Are we still meeting this week?','9:42']],
    'Anne Kayitesi': [['received','Hey Eric, hope you are doing well.','Yesterday'],['sent','Doing well, thanks for asking!','Yesterday'],['received','Thanks for sharing that!','Yesterday']],
    'David Niyonsenga': [['sent','Hi David, how is everything?','Mon'],['received','All good here. Sent you a photo from the weekend.','Mon']]
  };
  function selectContact(name) {
    $$('.conversation').forEach(item => item.classList.toggle('active', item.dataset.contact === name));
    $('#chat-contact-name').textContent = name;
    const initials = name.split(' ').map(word => word[0]).slice(0,2).join('').toUpperCase();
    const avatar = $('.chat-head .avatar');
    avatar.textContent = initials;
    avatar.className = 'avatar ' + (name.startsWith('Anne') ? 'avatar-anne' : name.startsWith('David') ? 'avatar-david' : 'avatar-jean');
    const messages = $('#chat-messages');
    messages.innerHTML = '<div class="chat-date">RECENT MESSAGES · PREVIEW</div>';
    (contactMessages[name] || []).forEach(([type, text, time]) => {
      const message = document.createElement('div');
      message.className = 'message ' + type;
      message.textContent = text;
      const stamp = document.createElement('small'); stamp.textContent = time; message.append(stamp); messages.append(message);
    });
    messages.scrollTop = messages.scrollHeight;
  }
  $$('.conversation').forEach(item => item.addEventListener('click', () => selectContact(item.dataset.contact)));
  $('#conversation-search').addEventListener('input', event => {
    const term = event.target.value.toLowerCase();
    $$('.conversation').forEach(item => item.classList.toggle('hidden', !item.textContent.toLowerCase().includes(term)));
  });
  $('#message-form').addEventListener('submit', event => {
    event.preventDefault();
    const input = $('#message-input');
    const value = input.value.trim();
    if (!value) return;
    const message = document.createElement('div');
    message.className = 'message sent';
    message.textContent = value;
    const stamp = document.createElement('small'); stamp.textContent = 'Just now'; message.append(stamp);
    $('#chat-messages').append(message);
    $('#chat-messages').scrollTop = $('#chat-messages').scrollHeight;
    input.value = '';
    showToast('Message added to the local preview. It has not been sent to another user.');
  });
  $('#new-message').addEventListener('click', () => showToast('New conversations require user accounts and messaging storage.'));
  $('#trip-date').value = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0,10);
  $('#swap-route').addEventListener('click', () => {
    const from = $('#trip-from'), to = $('#trip-to'), temp = from.value;
    from.value = to.value; to.value = temp;
  });
  $('#trip-form').addEventListener('submit', event => {
    event.preventDefault();
    const from = $('#trip-from').value.trim(), to = $('#trip-to').value.trim(), date = $('#trip-date').value;
    if (!from || !to || !date) return;
    const results = $('#trip-results');
    results.classList.remove('hidden');
    results.innerHTML = '';
    const item = document.createElement('div');
    item.className = 'trip-result';
    const info = document.createElement('div');
    const title = document.createElement('strong'); title.textContent = from + ' → ' + to;
    const detail = document.createElement('small'); detail.textContent = 'Requested date: ' + date + ' · Demo result only';
    info.append(title, detail);
    const action = document.createElement('b'); action.textContent = 'Preview';
    item.append(info, action); results.append(item);
    showToast('Search preview created. No live operators or schedules are connected.');
  });
  $$('.travel-tool').forEach(button => button.addEventListener('click', () => {
    const labels = {tickets:'Ticket records will appear after booking services are connected.',payments:'Payments are not connected; no money has been charged.',routes:'Saved routes will be available with account storage.'};
    showToast(labels[button.dataset.travelTool]);
  }));
})();