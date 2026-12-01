<?php
require 'config.php';

try {
    $conexao = new PDO("mysql:host=$host;dbname=$banco;charset=utf8mb4", $usuario, $senha);
} catch (PDOException $e) {
    die('Erro ao conectar: ' . $e->getMessage());
}
