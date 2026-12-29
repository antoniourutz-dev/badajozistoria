-- Seguimiento editorial interno. La web consume una copia estática revisada.
create schema badajozistoria;
revoke all on schema badajozistoria from public, anon, authenticated;
create table badajozistoria.edificios (
 version text not null check(length(version)>0),
 interno integer not null check(interno>=0),
 partes integer not null check(partes>0),
 consultas integer not null check(consultas>=0),
 sondeos_aplicados integer not null check(sondeos_aplicados between 0 and partes),
 casos_singulares integer not null check(casos_singulares between 0 and partes),
 por_plantas integer not null check(por_plantas between 0 and partes),
 primary key(version,interno),
 check(sondeos_aplicados+casos_singulares+por_plantas=partes)
);
create table badajozistoria.fases (
 id text primary key,
 version text not null,
 edificio integer not null,
 cuerpo integer not null check(cuerpo>=0),
 lugar text not null,
 periodo text not null,
 evidencia text not null check(evidencia in ('documentado','probable','debatido','leyenda','tradición')),
 afirmacion text not null check(length(trim(afirmacion))>0),
 publicacion text not null check(length(trim(publicacion))>0),
 url text not null check(url like 'https://%'),
 discrepancia text,
 revision text not null default 'borrador' check(revision in ('borrador','en contraste','revisado')),
 foreign key(version,edificio) references badajozistoria.edificios(version,interno)
);
create index fases_edificio on badajozistoria.fases(version,edificio,cuerpo);
create table badajozistoria.muestras (
 version text not null, numero integer not null, clase text not null check(clase in ('edificio','muralla')),
 cuerpo integer, este numeric(9,1) not null, norte numeric(10,1) not null, lectura numeric(6,1),
 uso text not null, fuente text not null check(fuente like 'https://%'),
 primary key(version,clase,numero),
 check((clase='edificio')=(cuerpo is not null))
);
alter table badajozistoria.edificios enable row level security;
alter table badajozistoria.fases enable row level security;
alter table badajozistoria.muestras enable row level security;
revoke all on all tables in schema badajozistoria from public,anon,authenticated;
comment on schema badajozistoria is 'Fondo de trabajo de Badajozistoria. Acceso privado. Sin exposición al cliente web.';

