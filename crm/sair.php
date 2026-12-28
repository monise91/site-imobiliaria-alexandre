<?php
session_name("crmimob");
session_start();
require __DIR__ . "/conexao.php";
$_SESSION = [];
session_destroy();
header("Location: " . crm_url_painel());
exit;
