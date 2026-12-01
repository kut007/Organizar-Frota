<?php
require '../config/db.php';

$sql = $conexao->query('SELECT * FROM embarcacoes');

echo json_encode($sql->fetchAll(PDO::FETCH_ASSOC));
