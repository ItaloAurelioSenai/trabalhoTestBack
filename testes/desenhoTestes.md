# Desenho dos Testes

| ID | Camada | Cenário | Entrada (JSON ou parâmetros) | Resultado Esperado |
| - | - | - | - | - |
| U1 | Unitário | Transferência válida atualiza saldos | senderId=1, receiverId=2, amount=200 | Remetente: 800; Destinatário: 700; success=true; message=“Transferência realizada” |
| U2 | Unitário | Erro usuário remetente inexistente | senderId=999, receiverId=2, amount=50 | Exception: “Usuário não encontrado” |
| U3 | Unitário | Erro usuário destinatário inexistente | senderId=1, receiverId=999, amount=50 | Exception: “Usuário não encontrado” |
| I1 | Integração | HTTP 200 em transferência válida | body {1,2,100} | status=200; success=true; newSenderBalance=900; message=“Transferência realizada” |
| I2 | Integração | HTTP 400 faltando campo amount | body {1,2} | status=400; error=“Dados incompletos” |
| I3 | Integração | HTTP 500 usuário inexistente | body {999,2,50} | status=500; error=“Usuário não encontrado” |