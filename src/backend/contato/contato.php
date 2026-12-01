<?php
require '../config/db.php';

$sql = $conexao->prepare('INSERT INTO contatos (nome, email, empresa, mensagem) VALUES (?, ?, ?, ?)');
$sql->execute([$_POST['nome'], $_POST['email'], $_POST['empresa'], $_POST['mensagem']]);

echo json_encode(['mensagem' => 'Mensagem enviada!']);
