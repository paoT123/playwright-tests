import { test, expect } from '@playwright/test'
import { PageManager } from '@project/pages/PageManager';
import { request } from 'node:http';

test('login test', async ({ page }) => {

    const pm = new PageManager(page);



});



// test('GET users', async ({ request }) => {

//     const response = await request.get('/users');
//     const body = await response.json();

//     expect(response.status()).toBe(200);
//     expect(body.users).toHaveLength(3);
//     expect(body.users[0].name).toBe('John');
//     expect(body.users[body.users.length -1].active).toBe(false);

// });

test('GET non existing user', async ({ request }) => {

    const response = await request.get('/users/999');
    const body = await response.json();

    expect(response.status()).toBe(404);
    expect(body.error).toBe('User not found')



});

test('create user', async ({ request }) => {

    const response = await request.post('/users', {
        data: {

            'name': "Erika",
            'role': "QA"

        }
    })
    const body = await response.json();

    expect(response.status()).toBe(201);
    expect(body.name).toBe('Erika');
    expect(body.role).toBe('QA');
    expect(body.id).toBeDefined();
});

test('create list of users', async ({ request }) => {
    const response = await request.post('/users', {
        data: {
            users: [
                {
                    name: "Erika",
                    role: "QA"
                },
                {
                    name: "Maria",
                    role: "Developer"
                },
                {
                    name: "David",
                    role: "QA"
                }
            ]
        }
    })
    const body = await response.json();

    expect(response.status()).toBe(201);
    expect(body.users).toHaveLength(3);
    expect(body.users[0].name).toBe('Erika');
    expect(body.users[body.users.role.length - 1].role).toBe('QA');
    expect(body.users.every((user: { id?: unknown }) => user.id !== undefined)).toBe(true);

})

test('create user without role', async ({ request }) => {
    const response = await request.post('/users', {
        data: {
            name: "Erika",
            role: ""
        }
    })
    const body = await response.json();

    expect(response.status()).toBe(400);
    expect(body.error).toBe('Role is required');

});

test('create users with invalid user', async ({ request }) => {

    const response = await request.post('/users', {
        data: {
            users: [
                { name: "Erika", role: "QA" },
                { name: "", role: "Developer" }
            ]
        }
    })
    const body = await response.json();

    expect(response.status()).toBe(400);
    expect(body.error).toBe('User name is required');

});

test('deactivate user', async ({ request }) => {
    const response = await request.patch('/users/5', {
        data: {
            active: false
        }
    })

    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.name).toBe('Maria');
    expect(body.active).toBe(false);
})

test('delete user', async ({ request }) => {

    const response = await request.delete('/users/10');

    expect(response.status()).toBe(204);

});

test('update user role', async ({ request }) => {

    const response = await request.patch('/users/7', {
        data: {
            role: "Senior QA",
        }
    })
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.name).toBe('Carlos');
    expect(body.role).toBe('Senior QA');
    expect(body.active).toBe(true);

});


test('cannot update user with empty role', async ({ request }) => {

    const response = await request.patch('/users/12', {
        data:
        {
            role: ""
        }
    })
    const body = await response.json();

    expect(response.status()).toBe(400);
    expect(body.error).toBe('Role cannot be empty')

});

test('get user from button', async ({ page }) => {
    const responsePromise = page.waitForResponse('**/users/10');

    await page.getByLabel('Test').click();
    const response = await responsePromise;

    expect(response.status()).toBe(200);
});

test('get user data from button', async ({ page }) => {

    const responsePromise = page.waitForResponse('**/users/10');
    await page.getByRole('button', { name: 'Get User' }).click();
    const response = await responsePromise;
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.name).toBe('Erika');
    expect(body.role).toBe('QA');

});

test('get user with Promise.all', async ({ page }) => {
    const [response] = await Promise.all([
        page.waitForResponse('**/users/10'),
        page.getByRole('button', { name: 'Get User' }).click()
    ])
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.name).toBe('Carlos')
    expect(body.role).toBe('QA')


});

test('negative get user with Promise.all', async ({ page }) => {
    const [response] = await Promise.all([
        page.waitForResponse('**/users/10'),
        page.getByRole('button', { name: 'Get User' }).click()
    ]);

    const body = await response.json();

    expect(response.status()).toBe(404);
    expect(body.error).toBe('User not found');
});

test('user data matches API response', async ({ page }) => {

    const [response] = await Promise.all([
        page.waitForResponse('**/users/10'),
        page.getByRole('button', { name: 'Get User' }).click()
    ]);

    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.name).toBe('Carlos');
    await expect(page.getByText('Carlos')).toBeVisible();

    expect(body.role).toBe('QA');
    await expect(page.getByText('QA')).toBeVisible();

});


test('request user data', async ({ request }) => {
    const response = await request.get('/api/users/1');
    const responseBody = await response.json();

    expect(response.status()).toBe(200);
    expect(responseBody.users.id[0]).toBe(1);
    expect(responseBody.users.email).not.toBeUndefined()

})