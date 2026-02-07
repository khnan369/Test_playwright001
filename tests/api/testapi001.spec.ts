import { test, expect } from '@playwright/test';

test.describe('GET user profile', () => {

  const API_KEY = 'reqres_10693235206e4a8ba6bc3722aa6dfde7';

  test('Get user profile success', async ({ request }) => {
    const response = await request.get(
      'https://reqres.in/api/users/12',
      {
        headers: {
          'x-api-key': API_KEY
        }
      }
    );

    expect(response.status()).toBe(200);

    const body = await response.json();
    const data = body.data;

    expect(data.id).toBe(12);
    expect(data.email).toBe('rachel.howell@reqres.in');
    expect(data.first_name).toBe('Rachel');
    expect(data.last_name).toBe('Howell');
    expect(data.avatar).toBe('https://reqres.in/img/faces/12-image.jpg');
  });

  test('Get user profile but user not found', async ({ request }) => {

    const response = await request.get(
      'https://reqres.in/api/users/1234',
      {
        headers: {
          'x-api-key': API_KEY
        }
      }
    );

    expect(response.status()).toBe(404);
    const body = await response.json();
    expect(body).toEqual({});

  });

});
