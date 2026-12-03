# Conexão do assistente na Vercel

A chave cadastrada no ambiente de desenvolvimento não é copiada automaticamente para a Vercel. O assistente foi verificado na prévia com uma pergunta real, usando uma conta temporária com acesso comercial.

No projeto Bondmann da Vercel, abra **Settings → Environment Variables**:

| Nome | Valor | Ambientes |
| --- | --- | --- |
| `GEMINI_API_KEY` | Sua chave atual do Google AI Studio, de um projeto sem faturamento | Production; também Preview se quiser testar lá |
| `GEMINI_MODEL` | Opcional: `gemini-3.5-flash-lite`, modelo já utilizado pelo projeto | Os mesmos ambientes |

Não use prefixo `VITE_` para a chave: ela deve existir apenas no servidor. Não coloque a chave no GitHub, em capturas de tela ou no código.

Depois de salvar, faça um novo deploy na Vercel. Uma instalação já feita no celular usa a mesma hospedagem: mudar a chave sem um novo deploy não atualiza a aplicação que está publicada.

Entre no painel, abra **Assistente IA**, envie **Como cadastrar um novo cliente?**, confira a resposta e toque em **Abrir Empresas**. Depois envie **Qual minha próxima visita?**; a resposta deve refletir somente os registros acessíveis à conta, ou informar que não há visita cadastrada.

Não foi verificada a configuração privada da Vercel. A integração continua usando sua chave Gemini gratuita, sem provedor pago alternativo. Uma indisponibilidade ou cota esgotada preserva a pergunta e permite tentar novamente por ação do usuário.