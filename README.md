# clone-tabnews-ia

Implementação do https://tabnews.com.br para o https://curso.dev utilizando agentes de IA

## Conexão com o PostgreSQL

`DATABASE_URL` tem prioridade sobre as credenciais separadas. Para conexões SSL,
inclua `sslmode=verify-full` na URL para validar o certificado do servidor; a
URL fornecida pelo Neon também pode conter `sslmode=require`.
O parâmetro `channel_binding=require` ou `channel_binding=prefer` habilita
channel binding no driver `pg`, que o negocia quando o servidor oferece suporte,
mas não impede a conexão quando ele não está disponível.

Sem `DATABASE_URL`, configure `POSTGRES_USER`, `POSTGRES_PASSWORD` e
`POSTGRES_DB`. Opcionalmente, use `POSTGRES_HOST` e `POSTGRES_PORT` (padrões:
`localhost` e `5432`). As credenciais locais ficam em `.env.development`,
que não deve ser versionado.
