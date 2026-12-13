import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { neverResponds } from '../mocks/scenarios';
import { ApiError } from './ApiError';
import { getJson } from './httpClient';

const resourcePath = '/api/resources';

function respondWith(status, body) {
  server.use(http.get(resourcePath, () => HttpResponse.json(body, { status })));
}

test('returns the parsed body of a successful response', async () => {
  respondWith(200, [{ id: 1 }]);

  await expect(getJson(resourcePath)).resolves.toEqual([{ id: 1 }]);
});

test('passes the abort signal to fetch', async () => {
  server.use(neverResponds(resourcePath));
  const controller = new AbortController();

  const pending = getJson(resourcePath, { signal: controller.signal });
  controller.abort();

  await expect(pending).rejects.toMatchObject({ name: 'AbortError' });
});

test('a failed response throws an ApiError with its status and message', async () => {
  respondWith(404, { message: 'El recurso no existe.' });

  await expect(getJson(resourcePath)).rejects.toMatchObject({
    name: 'ApiError',
    status: 404,
    message: 'El recurso no existe.',
  });
});

test('a failed response without a JSON body uses a fallback message', async () => {
  server.use(http.get(resourcePath, () => HttpResponse.text('no es json', { status: 500 })));

  const failure = await getJson(resourcePath).catch((error) => error);

  expect(failure).toBeInstanceOf(ApiError);
  expect(failure.status).toBe(500);
  expect(failure.message).toMatch(/servidor/i);
});

test('an invalid JSON body in a successful response is an error', async () => {
  server.use(http.get(resourcePath, () => HttpResponse.text('no es json')));

  await expect(getJson(resourcePath)).rejects.toBeInstanceOf(ApiError);
});

test('a network failure becomes an ApiError without status', async () => {
  server.use(http.get(resourcePath, () => HttpResponse.error()));

  const failure = await getJson(resourcePath).catch((error) => error);

  expect(failure).toBeInstanceOf(ApiError);
  expect(failure.status).toBeUndefined();
  expect(failure.message).toMatch(/conexión|red/i);
});

test('an abort error is passed through untouched', async () => {
  server.use(neverResponds(resourcePath));
  const controller = new AbortController();

  const pending = getJson(resourcePath, { signal: controller.signal });
  controller.abort();

  await expect(pending).rejects.toBe(controller.signal.reason);
});

test('a failed response with a JSON body but no message uses the fallback message', async () => {
  respondWith(500, { detail: 'sin mensaje' });

  const failure = await getJson(resourcePath).catch((error) => error);

  expect(failure.status).toBe(500);
  expect(failure.message).toMatch(/servidor/i);
});
