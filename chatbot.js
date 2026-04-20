document.addEventListener('DOMContentLoaded', function () {
  const send = document.getElementById('send');
  const input = document.getElementById('message');
  const messages = document.getElementById('messages');

  if (!send) return;

  send.addEventListener('click', function () {
    const text = input.value.trim();
    if (!text) return;
    const el = document.createElement('div');
    el.textContent = 'You: ' + text;
    messages.appendChild(el);
    const bot = document.createElement('div');
    bot.textContent = 'Bot: (placeholder response)';
    messages.appendChild(bot);
    input.value = '';
  });
});
