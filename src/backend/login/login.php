<?php
session_start();
require '../config/db.php';

$email = $_POST['email'];
$senha = $_POST['senha'];

$sql = $conexao->prepare('SELECT * FROM usuarios WHERE email = ?');
$sql->execute([$email]);
$usuario = $sql->fetch();

if ($usuario && password_verify($senha, $usuario['senha'])) {
    $_SESSION['usuario_id'] = $usuario['id'];
    echo json_encode(['sucesso' => true]);
} else {
    echo json_encode(['sucesso' => false, 'mensagem' => 'Email ou senha incorretos']);
}
