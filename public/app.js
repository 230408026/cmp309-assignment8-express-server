const responseBox = document.getElementById('responseBox');
const routeButtons = Array.from(document.querySelectorAll('button[data-url]'));

function formatBody(rawText, contentType) {
  if (!contentType.includes('application/json')) {
    return rawText;
  }
  try {
    return JSON.stringify(JSON.parse(rawText), null, 2);
  } catch (error) {
    return rawText;
  }
}

async function callRoute(button) {
  const url = button.dataset.url;
  const method = button.dataset.method || 'GET';

  responseBox.textContent = `Calling ${method} ${url} ...`;
  routeButtons.forEach((item) => {
    item.disabled = true;
  });

  try {
    const response = await fetch(url, { method });
    const contentType = response.headers.get('content-type') || 'unknown';
    const raw = await response.text();
    const formatted = formatBody(raw, contentType);

    responseBox.textContent =
      `${method} ${url}\n` +
      `HTTP status: ${response.status} ${response.statusText}\n` +
      `Content-Type: ${contentType}\n\n` +
      formatted;
  } catch (error) {
    responseBox.textContent = `Request failed for ${method} ${url}: ${error.message}`;
  } finally {
    routeButtons.forEach((item) => {
      item.disabled = false;
    });
  }
}

routeButtons.forEach((button) => {
  button.addEventListener('click', () => callRoute(button));
});
