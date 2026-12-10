const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*'
    }
  });

const clean = (value, max = 1000) =>
  String(value ?? '')
    .replace(/\r/g, '')
    .trim()
    .slice(0, max);

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    }
  });
}

export async function onRequestPost({ request, env }) {
  try {
    const contentType = request.headers.get('content-type') || '';
    const data = contentType.includes('application/json')
      ? await request.json()
      : Object.fromEntries(await request.formData());

    if (clean(data.honeypot)) {
      return json({ ok: true });
    }

    const name = clean(data.name, 120);
    const schoolClass = clean(data.class, 40);
    const direction = clean(data.direction, 80);
    const contact = clean(data.contact, 120);
    const message = clean(data.message, 1200);

    if (!name || !schoolClass || !direction || !contact || !message) {
      return json({ ok: false, error: 'Заполни все поля' }, 400);
    }

    if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) {
      return json({ ok: false, error: 'Не заданы переменные Telegram' }, 500);
    }

    const text = [
      'Новая заявка в пресс-центр 212',
      '',
      `ФИО: ${name}`,
      `Класс: ${schoolClass}`,
      `Направление: ${direction}`,
      `Контакт: ${contact}`,
      `Комментарий: ${message}`
    ].join('\n');

    const tg = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text })
    });

    if (!tg.ok) {
      const errorText = await tg.text();
      return json({ ok: false, error: `Telegram error: ${errorText}` }, 500);
    }

    return json({ ok: true });
  } catch (error) {
    return json({ ok: false, error: error?.message || 'Unknown error' }, 500);
  }
}
