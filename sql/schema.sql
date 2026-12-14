-- defense in depth (validação de dados na aplicação e no banco)

create table produtos (
    id
        integer generated always as identity primary key,
    nome
        varchar(100)
        not null
        check (nome = upper(nome))
        check (nome = trim(nome))
        check (nome <> ''),
    quantidade
        integer
        not null
        default 1
        check (quantidade>=0),
    preco_un
        numeric(10,2)
        not null
        check (preco_un > 0),
    criado_em
        timestamptz
        not null
        default now(),
    deletado_em
        timestamptz
);

create unique index uq_produtos_nome_ativo
    on produtos(nome)
    where deletado_em is null;

