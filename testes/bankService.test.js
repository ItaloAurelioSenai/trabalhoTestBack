describe('bankService.transfer', () => {
	let bankService
	beforeEach(() => {
		jest.resetModules()
		bankService = require('../src/bankService')
	})

	test('realiza transferencia e atualiza saldos corretamente', () => {
		const senderBefore = bankService.getBalance(1)
		const receiverBefore = bankService.getBalance(2)
		const amount = 200
		const result = bankService.transfer(1, 2, amount)
		expect(result.success).toBe(true)
		expect(result.message).toBe('Transferência realizada')
		expect(result.newSenderBalance).toBe(senderBefore - amount)
		expect(bankService.getBalance(1)).toBe(senderBefore - amount)
		expect(bankService.getBalance(2)).toBe(receiverBefore + amount)
	})

	test('lança erro quando usuario inexistente', () => {
		expect(() => bankService.transfer(999, 2, 50)).toThrow('Usuário não encontrado')
		expect(() => bankService.transfer(1, 999, 50)).toThrow('Usuário não encontrado')
	})
})
