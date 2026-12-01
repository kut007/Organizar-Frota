<?php
require '../config/db.php';

$email = $_POST['email'];
$senha = $_POST['senha'];
$confirmar = $_POST['confirmar'];

if ($senha != $confirmar) {
    echo json_encode(['sucesso' => false, 'mensagem' => 'As senhas não são iguais']);
    exit;
}

$sql = $conexao->prepare('INSERT INTO usuarios (email, senha) VALUES (?, ?)');
$sql->execute([$email, password_hash($senha, PASSWORD_DEFAULT)]);

echo json_encode(['sucesso' => true, 'mensagem' => 'Cadastro realizado!']);
