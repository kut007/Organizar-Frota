<?php
session_start();

echo json_encode(['logado' => isset($_SESSION['usuario_id'])]);
