CREATE DATABASE navifrota;
USE navifrota;

CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(150),
    senha VARCHAR(255)
);

CREATE TABLE embarcacoes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100),
    imo VARCHAR(20),
    tipo VARCHAR(50),
    porto VARCHAR(100),
    comprimento VARCHAR(20),
    capacidade VARCHAR(50),
    status VARCHAR(20)
);

CREATE TABLE contatos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100),
    email VARCHAR(150),
    empresa VARCHAR(150),
    mensagem TEXT
);

INSERT INTO embarcacoes (nome, imo, tipo, porto, comprimento, capacidade, status) VALUES
('Atlântico Sul',    '9482310', 'Porta-contêiner', 'Santos',         '294 m', '8.500 TEU',    'EM ROTA'),
('Maré Alta',        '9482447', 'Rebocador',       'Paranaguá',      '32 m',  '70 t bollard', 'NO PORTO'),
('Estrela do Norte', '9482584', 'Graneleiro',      'Itaqui',         '229 m', '82.000 t',     'EM ROTA'),
('Brisa Azul',       '9482721', 'Supply offshore', 'Macaé',          '87 m',  '4.200 t',      'MANUTENÇÃO'),
('Ventania',         '9482858', 'Petroleiro',      'Suape',          '250 m', '115.000 t',    'EM ROTA'),
('Corais',           '9482995', 'Lancha de apoio', 'Rio de Janeiro', '18 m',  '24 pax',       'NO PORTO');
