const request = require('supertest')

describe('POST /transfer', () => {
	let app
	beforeEach(() => {
		jest.resetModules()
		app = require('../src/api')
	})

	test('retorna 200 em transferencia bem sucedida', async () => {
		const response = await request(app).post('/transfer').send({ senderId: 1, receiverId: 2, amount: 100 })
		expect(response.status).toBe(200)
		expect(response.body.success).toBe(true)
		expect(response.body.message).toBe('Transferência realizada')
		expect(response.body.newSenderBalance).toBe(900)
	})

	test('retorna 400 quando falta campo amount', async () => {
		const response = await request(app).post('/transfer').send({ senderId: 1, receiverId: 2 })
		expect(response.status).toBe(400)
		expect(response.body.error).toBe('Dados incompletos')
	})

	test('retorna erro correto quando usuario nao existe', async () => {
		const response = await request(app).post('/transfer').send({ senderId: 999, receiverId: 2, amount: 50 })
		expect(response.status).toBe(500)
		expect(response.body.error).toBe('Usuário não encontrado')
	})
})
